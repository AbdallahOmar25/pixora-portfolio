const MAX_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MB (KV max is 25 MiB)
const MAX_REVIEWS = 150;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extraHeaders }
  });
}

function checkAuth(request, env) {
  const expected = env.ADMIN_PASSWORD;
  if (!expected) return false;
  const auth = request.headers.get('Authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token || token.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < token.length; i++) diff |= token.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

function cleanText(val, maxLen) {
  return String(val || '')
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

async function getReviews(env) {
  const raw = await env.PORTFOLIO_KV.get('reviews_data');
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

async function getReviewsConfig(env) {
  const raw = await env.PORTFOLIO_KV.get('reviews_config');
  if (!raw) return { autoApprove: true };
  try {
    const cfg = JSON.parse(raw);
    return { autoApprove: cfg.autoApprove !== false };
  } catch {
    return { autoApprove: true };
  }
}

function calcStats(list) {
  const approved = list.filter(r => r.approved !== false);
  const count = approved.length;
  const avg = count ? +(approved.reduce((s, r) => s + (Number(r.rating) || 5), 0) / count).toFixed(1) : 0;
  return { count, average: avg };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    // 1. Auth check for admin login
    if (pathname === '/api/auth-check' && request.method === 'POST') {
      if (!env.ADMIN_PASSWORD) return json({ error: 'ADMIN_PASSWORD secret not configured' }, 503);
      return checkAuth(request, env) ? json({ ok: true }) : json({ error: 'كلمة المرور غير صحيحة' }, 401);
    }

    // 2. Public GET live portfolio data
    if (pathname === '/api/data' && request.method === 'GET') {
      const raw = await env.PORTFOLIO_KV.get('site_data');
      if (!raw) return json({ empty: true }, 404);
      return new Response(raw, {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
      });
    }

    // 3. Protected POST save & publish live portfolio data
    if (pathname === '/api/data' && request.method === 'POST') {
      if (!checkAuth(request, env)) return json({ error: 'Unauthorized' }, 401);
      let body;
      try { body = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
      if (!body || typeof body !== 'object' || !body.profile) return json({ error: 'Missing profile' }, 400);
      await env.PORTFOLIO_KV.put('site_data', JSON.stringify(body));
      return json({ ok: true, savedAt: Date.now() });
    }

    // 4. Protected POST upload image/video from phone or laptop
    if (pathname === '/api/upload' && request.method === 'POST') {
      if (!checkAuth(request, env)) return json({ error: 'Unauthorized' }, 401);
      let form;
      try { form = await request.formData(); } catch { return json({ error: 'Invalid form data' }, 400); }
      const file = form.get('file');
      if (!file || typeof file === 'string') return json({ error: 'No file provided' }, 400);
      const type = file.type || '';
      if (!/^(image|video)\//i.test(type)) return json({ error: 'يُسمح فقط بالصور والفيديوهات' }, 415);
      if (file.size > MAX_UPLOAD_BYTES) return json({ error: 'الحجم الأقصى للملف هو 20 ميجابايت' }, 413);

      const ext = (file.name || '').split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || (type.startsWith('video/') ? 'mp4' : 'png');
      const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
      const buf = await file.arrayBuffer();
      await env.PORTFOLIO_KV.put('media:' + id, buf, { metadata: { contentType: type, size: buf.byteLength } });
      return json({ ok: true, id, url: '/api/media/' + id, contentType: type });
    }

    // 5. Public GET uploaded media (images & videos)
    if (pathname.startsWith('/api/media/') && (request.method === 'GET' || request.method === 'HEAD')) {
      const id = pathname.slice('/api/media/'.length);
      if (!/^[\w.-]{4,80}$/.test(id)) return new Response('Bad id', { status: 400 });
      const { value, metadata } = await env.PORTFOLIO_KV.getWithMetadata('media:' + id, { type: 'arrayBuffer' });
      if (!value) return new Response('Not found', { status: 404 });
      return new Response(request.method === 'HEAD' ? null : value, {
        status: 200,
        headers: {
          'Content-Type': (metadata && metadata.contentType) || 'application/octet-stream',
          'Cache-Control': 'public, max-age=31536000, immutable',
          'Content-Length': String(value.byteLength)
        }
      });
    }

    // 6. Client Reviews & Star Ratings API
    if (pathname === '/api/reviews' && request.method === 'GET') {
      const isAdmin = checkAuth(request, env);
      const [all, cfg] = await Promise.all([getReviews(env), getReviewsConfig(env)]);
      const visible = isAdmin ? all : all.filter(r => r.approved !== false);
      return json({ reviews: visible, stats: calcStats(all), autoApprove: cfg.autoApprove });
    }

    if (pathname === '/api/reviews' && request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
      // Honeypot anti-bot check
      if (body && String(body.website || '').trim() !== '') {
        return json({ ok: true, autoPublished: true });
      }
      const name = cleanText(body?.name, 60);
      const project = cleanText(body?.project, 70);
      const comment = cleanText(body?.comment, 500);
      const rating = Math.min(5, Math.max(1, Math.round(Number(body?.rating) || 5)));

      if (name.length < 2) return json({ error: 'يرجى كتابة الاسم (حرفين على الأقل)' }, 400);
      if (comment.length < 4) return json({ error: 'يرجى كتابة تعليق أو ملاحظة واضحة' }, 400);

      // Rate-limit per IP (1 review every 90 seconds)
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      const rlKey = 'rl:review:' + ip.replace(/[^a-zA-Z0-9.:]/g, '').slice(0, 64);
      const hit = await env.PORTFOLIO_KV.get(rlKey);
      if (hit) {
        return json({ error: 'تم إرسال تقييم بالفعل قبل قليل، يرجى الانتظار دقيقة قبل إرسال تقييم جديد.' }, 429);
      }

      const [all, cfg] = await Promise.all([getReviews(env), getReviewsConfig(env)]);
      const review = {
        id: 'rv-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
        name,
        project,
        rating,
        comment,
        approved: cfg.autoApprove !== false,
        createdAt: new Date().toISOString()
      };

      const next = [review, ...all].slice(0, MAX_REVIEWS);
      await Promise.all([
        env.PORTFOLIO_KV.put('reviews_data', JSON.stringify(next)),
        env.PORTFOLIO_KV.put(rlKey, '1', { expirationTtl: 90 })
      ]);

      return json({ ok: true, review, autoPublished: review.approved, stats: calcStats(next) }, 201);
    }

    if (pathname.startsWith('/api/reviews/') && (request.method === 'DELETE' || request.method === 'PATCH')) {
      if (!checkAuth(request, env)) return json({ error: 'Unauthorized' }, 401);
      const id = pathname.slice('/api/reviews/'.length);
      if (!/^[\w-]{4,60}$/.test(id)) return json({ error: 'Bad review id' }, 400);
      const all = await getReviews(env);

      if (request.method === 'DELETE') {
        const next = all.filter(r => r.id !== id);
        await env.PORTFOLIO_KV.put('reviews_data', JSON.stringify(next));
        return json({ ok: true, stats: calcStats(next) });
      }

      let body = {};
      try { body = await request.json(); } catch {}
      const next = all.map(r => r.id === id ? { ...r, approved: Boolean(body.approved) } : r);
      await env.PORTFOLIO_KV.put('reviews_data', JSON.stringify(next));
      return json({ ok: true, stats: calcStats(next) });
    }

    if (pathname === '/api/reviews-config' && request.method === 'POST') {
      if (!checkAuth(request, env)) return json({ error: 'Unauthorized' }, 401);
      let body = {};
      try { body = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
      const cfg = { autoApprove: body.autoApprove !== false };
      await env.PORTFOLIO_KV.put('reviews_config', JSON.stringify(cfg));
      return json({ ok: true, ...cfg });
    }

    // 7. Serve static assets (index.html, admin.html, vendor/, assets/)
    return env.ASSETS.fetch(request);
  }
};