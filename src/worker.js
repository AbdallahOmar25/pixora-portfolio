const MAX_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MB (KV max is 25 MiB)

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

    // 6. Serve static assets (index.html, admin.html, vendor/, assets/)
    return env.ASSETS.fetch(request);
  }
};