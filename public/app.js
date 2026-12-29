{
  const $ = id => document.getElementById(id);
  const R = document.documentElement;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = u => {
    const s = String(u || '').trim();
    if (/^https:\/\/[^\s"'<>]+$/i.test(s)) return s;
    if (/^(\/api\/media\/|assets\/|\.\/)[\w\-./]+$/i.test(s)) return s;
    return '';
  };
  const safeExternal = u => /^https:\/\/[^\s"'<>]+$/i.test(String(u || '').trim()) ? String(u).trim() : '';
  const clone = o => JSON.parse(JSON.stringify(o));
  const uid = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST) G.registerPlugin(ST);

  const PALS = {
    obsidian: {
      ar: 'أسود هادئ وذهبي', en: 'Obsidian Gold',
      sw: ['#08090B', '#EFEAE1', '#C9A45E', '#111318'],
      ac: '#C9A45E', hi: '#E7CD9A', pk: '#C9A45E',
      brk: 0xefeae1, brkEm: 0x1c1710, sl: 0xc9a45e,
      c1: 0xe7cd9a, c2: 0xc9a45e, c3: 0x8f7440,
      disc: ['#2c2418', '#15120d', '#08090b'], halo: '201,164,94', word1: '#EFEAE1', word2: '#C9A45E'
    },
    pixora: {
      ar: 'ألوان شعار بيكسورا', en: 'Pixora',
      sw: ['#0a0a1a', '#8b5cf6', '#5ee7ff', '#e879c9'],
      ac: '#8b5cf6', hi: '#5ee7ff', pk: '#e879c9',
      brk: 0xffffff, brkEm: 0x2a2440, sl: 0x8b5cf6,
      c1: 0x5ee7ff, c2: 0xe879c9, c3: 0xa78bfa,
      disc: ['#5a2ba0', '#2a1250', '#160a30'], halo: '139,92,246', word1: '#ffffff', word2: '#b9a8e6'
    },
    chrome: {
      ar: 'فضي معدني وأزرق', en: 'Chrome',
      sw: ['#e8e8ea', '#0c0c0f', '#2f5bff', '#c8c8ce'],
      ac: '#2f5bff', hi: '#2f5bff', pk: '#0c0c0f',
      brk: 0x1e2433, brkEm: 0x0c1020, sl: 0x2f5bff,
      c1: 0x2f5bff, c2: 0x4b5563, c3: 0x94a3b8,
      disc: ['#d2d8ea', '#e2e4ec', '#e8e8ea'], halo: '47,91,255', word1: '#0c0c0f', word2: '#4b5563'
    },
    crimson: {
      ar: 'أحمر غامق', en: 'Crimson',
      sw: ['#16070a', '#fff0ee', '#ff4636', '#4b1a21'],
      ac: '#ff4636', hi: '#ff8a7a', pk: '#ffb36b',
      brk: 0xfff0ee, brkEm: 0x3b1015, sl: 0xff4636,
      c1: 0xff8a7a, c2: 0xffb36b, c3: 0xff4636,
      disc: ['#6e151d', '#380a10', '#16070a'], halo: '255,70,54', word1: '#fff0ee', word2: '#e8a8a3'
    },
    ocean: {
      ar: 'تركواز وخوخي', en: 'Ocean',
      sw: ['#052a2f', '#eafcfb', '#ffb86b', '#1e5a61'],
      ac: '#ffb86b', hi: '#6fffe9', pk: '#ffb86b',
      brk: 0xeafcfb, brkEm: 0x0a3a40, sl: 0xffb86b,
      c1: 0x6fffe9, c2: 0xffb86b, c3: 0x38bdf8,
      disc: ['#0d5c63', '#083c42', '#052a2f'], halo: '111,255,233', word1: '#eafcfb', word2: '#9cc7c4'
    }
  };

  const EN = {
    skip: 'Skip ✕', nReel: 'Showreel', nServices: 'Services', nProjects: 'Projects',
    nProcess: 'Process', nAbout: 'About', nContact: 'Contact', edit: 'Edit site',
    sample: 'Sample content — add your real data & projects in the edit panel',
    seeWork: 'Explore Work', watchReel: '▶ Watch Reel', talk: 'Get in Touch', scroll: 'Scroll down',
    reelK: 'Quick Preview', reelT: 'My Work in One Minute',
    reelS: 'Highlights of 3D motion, user interfaces, and interactive web experiences.',
    reelPlay: 'Play Showreel', reelHint: 'Add your Showreel link (YouTube / Vimeo / MP4) in the edit panel',
    svcK: 'Services', svcT: 'From Concept to Motion',
    svcS: 'Focused disciplines combining visual craft with real-world performance.',
    prK: 'Selected Work', prT: 'Projects', prNote: 'Click any project to view details and case study.',
    procK: 'How We Work', procT: 'A Clear Process for Great Results', testK: 'Client Feedback',
    abK: 'About', abT: 'Design That Moves',
    ctK: 'Contact', ctT: "Let's Build Something Great",
    ctS: 'Share your idea and I will get back to you within 24 hours.',
    cfName: 'Your Name', cfEmail: 'Email Address', cfType: 'Project Type',
    cfMsg: 'Project Details', cfSend: 'Send Message', waBtn: 'WhatsApp', cardBtn: '🪪 Digital Card · QR', cardTitle: 'Digital Engineer Card', rvAddBtn: '⭐ Leave a Review', rvModalT: 'Share Your Review & Rating', rvRate: 'Star Rating', rvName: 'Your Name', rvProj: 'Project or Role (Optional)', rvComment: 'Your Review / Feedback', rvSubmit: 'Publish Review', made: 'Crafted with care'
  };
  const ZH = {
    skip: '跳过 ✕', nReel: '作品集视频', nServices: '服务', nProjects: '精选项目',
    nProcess: '工作流程', nAbout: '关于我', nContact: '联系合作', edit: '编辑网站',
    sample: '示例内容 — 可在编辑面板替换',
    seeWork: '浏览项目', watchReel: '▶ 观看视频', talk: '立即联系', scroll: '向下滚动',
    reelK: '快速预览', reelT: '一分钟看懂我的作品',
    reelS: '精选网站平台、安卓应用与交互界面展示。',
    reelPlay: '播放视频', reelHint: '在编辑面板添加视频链接',
    svcK: '核心服务', svcT: '从架构到落地',
    svcS: '专注工程质量、视觉质感与真实业务价值。',
    prK: '精选案例', prT: '项目作品', prNote: '点击任意项目查看完整截图与案例详情。',
    procK: '合作流程', procT: '清晰透明的工程交付流程', testK: '客户评价',
    abK: '关于我', abT: '工程与设计的结合',
    ctK: '联系我', ctT: '开启你的下一个项目',
    ctS: '告诉我你的想法，我将在 24 小时内回复。',
    cfName: '您的称呼', cfEmail: '电子邮箱', cfType: '项目类型',
    cfMsg: '项目需求描述', cfSend: '发送消息', waBtn: 'WhatsApp', cardBtn: '🪪 电子名片 · QR', cardTitle: '工程师电子名片', rvAddBtn: '⭐ 撰写评价', rvModalT: '分享您的合作评价', rvRate: '星级评分', rvName: '您的姓名', rvProj: '合作项目或职位（选填）', rvComment: '评价与反馈', rvSubmit: '立即发布评价', made: '精工打造'
  };
  const AR = {};
  document.querySelectorAll('[data-i]').forEach(e => { if (!AR[e.dataset.i]) AR[e.dataset.i] = e.textContent; });

  const DEF = clone(window.PORTFOLIO_DATA || {});
  const qs = new URLSearchParams(location.search);

  let lang = 'ar';
  try {
    const qLang = qs.get('lang');
    const savedLang = localStorage.getItem('pf-lang');
    if (qLang === 'en' || qLang === 'ar' || qLang === 'zh') lang = qLang;
    else if (savedLang === 'en' || savedLang === 'ar' || savedLang === 'zh') lang = savedLang;
    else if (navigator.language) {
      if (/^zh/i.test(navigator.language)) lang = 'zh';
      else if (!/^ar/i.test(navigator.language)) lang = 'en';
    }
  } catch (e) {}

  const STORAGE_KEY = 'pixora-portfolio-v14';
  const S = { data: clone(DEF), owner: false, filter: 'all' };
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.profile) S.data = Object.assign(clone(DEF), parsed);
    }
  } catch (e) {}

  if (qs.get('edit') === '1' || location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/i.test(location.hostname)) {
    S.owner = true;
    // Admin moved to dedicated /admin.html
  }

  let draft = null, tab = 'p', edOpen = false, lenis = null, pal = 'pixora';
  const rtl = () => lang === 'ar';
  const T = (ar, en, zh) => lang === 'ar' ? ar : (lang === 'zh' ? zh : en);
  const L = (o, k) => lang === 'ar' ? (o[k + 'Ar'] || o[k + 'En'] || '') : (lang === 'zh' ? (o[k + 'Zh'] || o[k + 'En'] || o[k + 'Ar'] || '') : (o[k + 'En'] || o[k + 'Ar'] || ''));

  function parseVideoEmbed(url) {
    const u = String(url || '').trim();
    if (!u) return null;
    const yt = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/);
    if (yt) return { type: 'iframe', src: 'https://www.youtube-nocookie.com/embed/' + yt[1] + '?autoplay=1&rel=0' };
    const vm = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return { type: 'iframe', src: 'https://player.vimeo.com/video/' + vm[1] + '?autoplay=1' };
    if (/\.(mp4|webm|mov)(\?|$)/i.test(u) && safeUrl(u)) return { type: 'video', src: safeUrl(u) };
    return null;
  }

  function svgBanner(p) {
    const h = Number.isFinite(+p.hue) ? (((+p.hue) % 360) + 360) % 360 : 260;
    const a = 'hsl(' + h + ' 85% 58%)', b = 'hsl(' + ((h + 40) % 360) + ' 75% 34%)', c = 'hsl(' + ((h + 190) % 360) + ' 70% 72%)';
    const g = 'g' + Math.random().toString(36).slice(2, 8);
    return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="' + g + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + b + '"/><stop offset="1" stop-color="' + a + '"/></linearGradient><radialGradient id="' + g + 's" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="' + c + '"/><stop offset="1" stop-color="' + b + '"/></radialGradient></defs><rect width="320" height="200" fill="url(#' + g + 'a)"/><ellipse cx="190" cy="176" rx="90" ry="12" fill="#000" opacity=".22"/><circle cx="96" cy="70" r="40" fill="#fff" opacity=".1"/><g transform="translate(150 30) rotate(-10)"><rect x="10" y="12" width="104" height="132" rx="16" fill="#000" opacity=".22"/><rect width="104" height="132" rx="16" fill="#fff" opacity=".96"/><rect x="12" y="14" width="50" height="9" rx="4.5" fill="' + b + '"/><rect x="12" y="32" width="80" height="46" rx="9" fill="' + a + '" opacity=".7"/><rect x="12" y="88" width="64" height="7" rx="3.5" fill="#0b0d2a" opacity=".22"/><rect x="12" y="101" width="44" height="7" rx="3.5" fill="#0b0d2a" opacity=".16"/><rect x="58" y="112" width="34" height="13" rx="6.5" fill="' + b + '"/></g><circle cx="118" cy="128" r="30" fill="url(#' + g + 's)"/></svg>';
  }

  function projBanner(p) {
    const vu = safeUrl(p.videoUrl);
    if (vu && /\.(mp4|webm)(\?|$)/i.test(vu)) {
      return '<video src="' + esc(vu) + '" muted loop playsinline autoplay preload="metadata"></video><span class="vbadge">▶ Video</span>';
    }
    const bu = safeUrl(p.bannerUrl);
    const vBadge = parseVideoEmbed(p.videoUrl) ? '<span class="vbadge">▶ Video</span>' : '';
    const pu = safeUrl(p.phoneUrl);
    const phoneOverlay = pu ? '<div class="ban-phone"><img src="' + esc(pu) + '" alt="" loading="lazy"></div>' : '';
    if (bu) return '<img src="' + esc(bu) + '" alt="' + esc(L(p, 'title')) + '" loading="lazy">' + phoneOverlay + vBadge;
    return svgBanner(p) + vBadge;
  }

  function words(el, text) {
    el.innerHTML = String(text).split(/\s+/).filter(Boolean).map(w => '<span class="w"><span>' + esc(w) + '</span></span>').join(' ');
  }

  let scenePal = '';
  function setPal(k) {
    pal = PALS[k] ? k : 'pixora';
    R.dataset.pal = pal;
    if (scene && scenePal !== pal) { scenePal = pal; scene.pal(pal); }
  }

  function render() {
    const d = S.data, p = d.profile;
    R.lang = lang === 'zh' ? 'zh-CN' : lang;
    R.dir = rtl() ? 'rtl' : 'ltr';
    setPal(edOpen && draft ? draft.profile.palette : p.palette);
    if (scene) scene.setWordmark(p.brandTop || (p.nameEn || 'PIX').slice(0, 8).toUpperCase(), p.brandSub || '');

    const dict = lang === 'ar' ? AR : (lang === 'zh' ? ZH : EN);
    document.querySelectorAll('[data-i]').forEach(e => { e.textContent = dict[e.dataset.i] || EN[e.dataset.i] || ''; });
    if ($('earthCode')) $('earthCode').textContent = lang === 'zh' ? '中文' : lang.toUpperCase();
    document.querySelectorAll('#earthMenu button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));

    const name = L(p, 'name');
    document.title = name ? name + T(' | أعمالي', ' | Portfolio', ' | 作品集') : 'Portfolio';
    $('navName').textContent = name;
    words($('heroName'), name);
    $('heroTag').textContent = L(p, 'tag');
    const ini = (name.trim()[0] || 'P').toUpperCase();
    $('mono').textContent = ini;

    $('availBadge').hidden = !p.available;
    $('availTxt').textContent = T(p.availAr || 'متاح لمشاريع جديدة', p.availEn || 'Available for new projects', p.availZh || '可承接新项目');

    const hasReel = !!parseVideoEmbed(p.showreelUrl);
    if ($('reel')) $('reel').hidden = !hasReel;
    if ($('heroReelBtn')) $('heroReelBtn').hidden = !hasReel;
    document.querySelectorAll('a[href="#reel"]').forEach(a => a.hidden = !hasReel);
    if ($('reelSub')) $('reelSub').textContent = hasReel
      ? (rtl() ? 'اضغط للتشغيل بملء الشاشة' : 'Click to play in full view')
      : (rtl() ? AR.reelHint : EN.reelHint);
    const rv = safeUrl(p.showreelUrl);
    if ($('reelBg')) $('reelBg').innerHTML = (rv && /\.(mp4|webm)(\?|$)/i.test(rv))
      ? '<video src="' + esc(rv) + '" muted loop playsinline autoplay preload="metadata"></video>'
      : '';

    const rl = (d.services || []).map(s => s.en || s.ar).filter(Boolean);
    $('roles').textContent = p.roleLine || 'AI Design Engineer & Creative Technologist';
    const mq = rl.map(r => '<span>' + esc(r) + '</span>').join('');
    $('m1').innerHTML = mq + mq + mq;

    $('svc').innerHTML = (d.services || []).map((s, i) =>
      '<article class="sv" style="--si:' + i + '">' +
        '<div class="sv-head"><div class="dot" aria-hidden="true"></div><span class="sv-num">0' + (i + 1) + '</span></div>' +
        (rtl() && s.en ? '<p class="en">' + esc(s.en) + '</p>' : '') +
        '<h3>' + esc(T(s.ar || s.en, s.en || s.ar, s.zh || s.en)) + '</h3>' +
        '<p>' + esc(T(s.dAr || s.dEn, s.dEn || s.dAr, s.dZh || s.dEn)) + '</p>' +
      '</article>'
    ).join('');

    const pr = d.projects || [];
    const allTags = [...new Set(pr.flatMap(x => String(x.tags || '').split(',').map(t => t.trim()).filter(Boolean)))];
    if (S.filter !== 'all' && !allTags.includes(S.filter)) S.filter = 'all';
    $('filters').innerHTML = allTags.length > 1
      ? ['all', ...allTags].map(t => '<button class="fbtn' + (S.filter === t ? ' on' : '') + '" type="button" data-f="' + esc(t) + '">' + (t === 'all' ? T('الكل', 'All', '全部') : esc(t)) + '</button>').join('')
      : '';

    const shown = S.filter === 'all' ? pr : pr.filter(x => String(x.tags || '').split(',').map(t => t.trim()).includes(S.filter));
    $('track').innerHTML = shown.length ? shown.map(x => {
      const u = safeExternal(x.url);
      return '<article class="proj" data-pid="' + esc(x.id) + '">' +
        '<div class="ban">' + projBanner(x) + '</div>' +
        '<div class="pb">' +
          '<div class="pmeta"><span>' + esc(x.client || 'PixOra') + '</span><span>' + esc(x.year || '2026') + '</span></div>' +
          '<h3>' + esc(L(x, 'title')) + '</h3>' +
          '<p>' + esc(L(x, 'desc')) + '</p>' +
          '<div class="tags">' + String(x.tags || '').split(',').map(s => s.trim()).filter(Boolean).map(s => '<span>' + esc(s) + '</span>').join('') + '</div>' +
          '<div class="pacts">' +
            '<button class="btn sm ghost" type="button" data-open-proj="' + esc(x.id) + '">' + T('التفاصيل', 'Case Study', '查看详情') + '</button>' +
            (u ? '<a class="btn sm solid" href="' + esc(u) + '" target="_blank" rel="noopener" onclick="event.stopPropagation()">' + T('معاينة', 'Live', '访问网站') + ' ↗</a>' : '') +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('') : '<div class="empty">' + (rtl() ? 'لا توجد مشاريع في هذا التصنيف.' : 'No projects in this category.') + '</div>';
    $('prNote').hidden = !pr.length;

    $('stats').innerHTML = (d.stats || []).map(st =>
      '<div class="stat rv"><strong>' + esc(st.val) + '</strong><span>' + esc(T(st.ar, st.en, st.zh || st.en)) + '</span></div>'
    ).join('');
    $('pgrid').innerHTML = (d.process || []).map(ps =>
      '<article class="pstep rv"><i>' + esc(ps.step) + '</i><h3>' + esc(T(ps.ar, ps.en, ps.zh || ps.en)) + '</h3><p>' + esc(T(ps.dAr, ps.dEn, ps.dZh || ps.dEn)) + '</p></article>'
    ).join('');
    renderReviews();

    if ($('bio')) $('bio').textContent = L(p, 'bio');
    const ph = safeUrl(p.photoUrl);
    if ($('photo')) $('photo').innerHTML = ph ? '<img src="' + esc(ph) + '" alt="' + esc(name) + '">' : esc(ini);
    if ($('chips')) $('chips').innerHTML = String(p.skills || '').split(',').map(s => s.trim()).filter(Boolean).slice(0, 14).map(s => '<span>' + esc(s) + '</span>').join('');
    const cv = safeExternal(p.cvUrl);
    if ($('aboutCta')) $('aboutCta').innerHTML = cv ? '<a class="btn solid sm" href="' + esc(cv) + '" target="_blank" rel="noopener">' + (rtl() ? 'تحميل السيرة الذاتية CV ↗' : 'Download CV ↗') + '</a>' : '';

    const C = [
      ['email', T('البريد الإلكتروني', 'Email', '电子邮箱'), v => 'mailto:' + v],
      ['phone', T('الهاتف', 'Phone', '电话'), v => 'tel:' + v.replace(/[^\d+]/g, '')],
      ['whatsapp', T('واتساب', 'WhatsApp', 'WhatsApp'), v => 'https://wa.me/' + v.replace(/\D/g, '')],
      ['facebook', 'Facebook'], ['linkedin', 'LinkedIn'], ['behance', 'Behance'], ['dribbble', 'Dribbble'],
      ['github', 'GitHub'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['tiktok', 'TikTok'],
      ['other', T('كل الروابط المجمّعة', 'All Links Hub', '全部社交链接')]
    ];
    const items = C.map(([k, lb, fn]) => {
      const v = String(p[k] || '').trim();
      if (!v) return '';
      if (fn) {
        const href = fn(v);
        const ext = href.startsWith('https://') ? ' target="_blank" rel="noopener"' : '';
        return '<a href="' + esc(href) + '"' + ext + '><small>' + esc(lb) + '</small><b>' + esc(v) + '</b></a>';
      }
      const u = safeExternal(v);
      return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener"><small>' + esc(lb) + '</small><b>' + esc(u.replace(/^https:\/\/(www\.)?/i, '')) + '</b></a>' : '';
    }).join('');
    $('clist').innerHTML = items || '<div><small>' + (rtl() ? 'تلميح' : 'Tip') + '</small><b style="direction:inherit">' + (rtl() ? 'أضف بيانات التواصل من لوحة التعديل أو ملف data.js' : 'Add your contacts in the edit panel or data.js') + '</b></div>';

    const waNum = String(p.whatsapp || '').replace(/\D/g, '');
    if (waNum) { $('waFloat').href = 'https://wa.me/' + waNum; $('waFloat').hidden = false; }
    else { $('waFloat').hidden = true; }

    $('foot').textContent = '© ' + new Date().getFullYear() + ' ' + name;
    tilt();
    motion();
  }
  $('filters').addEventListener('click', e => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    S.filter = b.dataset.f;
    render();
  });

  function openModal(id) {
    const m = $(id);
    if (!m) return;
    m.classList.add('on');
    lenis && lenis.stop();
    document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    const m = $(id);
    if (!m) return;
    m.classList.remove('on');
    if (id === 'reelModal') $('reelPlayer').innerHTML = '';
    if (id === 'projModal') $('projModalBody').innerHTML = '';
    if (!edOpen) { document.body.style.overflow = ''; lenis && lenis.start(); }
  }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-close]');
    if (c) closeModal(c.dataset.close);
    if (e.target.classList.contains('modal')) closeModal(e.target.id);
  });

  function openShowreel() {
    const emb = parseVideoEmbed(S.data.profile.showreelUrl);
    if (emb) {
      $('reelPlayer').innerHTML = emb.type === 'iframe'
        ? '<iframe src="' + esc(emb.src) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>'
        : '<video src="' + esc(emb.src) + '" controls autoplay playsinline></video>';
    } else {
      $('reelPlayer').innerHTML = '<div style="display:grid;place-items:center;height:100%;padding:28px;text-align:center;color:var(--mute)"><div><p style="font-size:18px;color:var(--ink);margin:0 0 8px">' + (rtl() ? 'لم تتم إضافة رابط Showreel بعد' : 'No Showreel URL added yet') + '</p><p style="margin:0;font-size:14px">' + (rtl() ? 'أرسل رابط YouTube أو Vimeo أو ملف MP4 وسأربطه هنا فوراً.' : 'Add a YouTube, Vimeo, or MP4 link in data.js or the edit panel.') + '</p></div></div>';
    }
    openModal('reelModal');
  }
  if ($('reelCard')) $('reelCard').onclick = openShowreel;
  if ($('reelCard')) $('reelCard').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openShowreel(); } };
  if ($('heroReelBtn')) $('heroReelBtn').onclick = openShowreel;

  function openProject(pid) {
    const x = (S.data.projects || []).find(p => p.id === pid);
    if (!x) return;
    $('projModalT').textContent = L(x, 'title');
    const emb = parseVideoEmbed(x.videoUrl);
    const media = emb
      ? (emb.type === 'iframe' ? '<iframe src="' + esc(emb.src) + '" allow="autoplay; fullscreen" allowfullscreen></iframe>' : '<video src="' + esc(emb.src) + '" controls autoplay playsinline></video>')
      : (safeUrl(x.bannerUrl) ? '<img src="' + esc(safeUrl(x.bannerUrl)) + '" alt="">' : svgBanner(x));
    const u = safeExternal(x.url);
    const ch = L(x, 'challenge'), res = L(x, 'result');
    $('projModalBody').innerHTML =
      '<div class="mmedia">' + media + '</div>' +
      '<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">' +
        '<div class="tags">' + String(x.tags || '').split(',').map(s => s.trim()).filter(Boolean).map(s => '<span>' + esc(s) + '</span>').join('') + '</div>' +
        (x.client || x.year ? '<small style="color:var(--mute)">' + esc([x.client, x.year].filter(Boolean).join(' · ')) + '</small>' : '') +
      '</div>' +
      '<p style="margin:0;font-size:17px">' + esc(L(x, 'desc')) + '</p>' +
      (ch || res ? '<div class="cs-grid">' +
        (ch ? '<div class="cs-box"><small>' + T('التحدي', 'Challenge', '项目挑战') + '</small><p>' + esc(ch) + '</p></div>' : '') +
        (res ? '<div class="cs-box"><small>' + T('الحل والنتيجة', 'Solution & Result', '解决方案与成果') + '</small><p>' + esc(res) + '</p></div>' : '') +
      '</div>' : '') +
      (Array.isArray(x.gallery) && x.gallery.length > 1 ? '<div class="mgallery">' + x.gallery.map(g => safeUrl(g) ? '<img src="' + esc(safeUrl(g)) + '" alt="" loading="lazy">' : '').join('') + '</div>' : '') +
      (u ? '<div><a class="btn solid" href="' + esc(u) + '" target="_blank" rel="noopener">' + T('افتح المشروع المباشر', 'Open Live Project', '访问在线项目') + ' ↗</a></div>' : '');
    openModal('projModal');
  }
  $('track').addEventListener('click', e => {
    const card = e.target.closest('[data-pid]');
    if (!card || e.target.closest('a')) return;
    openProject(card.dataset.pid);
  });

  const menuBtn = $('menuBtn'), mobileMenu = $('mobileMenu');
  function closeMenu() {
    mobileMenu.classList.remove('on');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  }
  menuBtn.onclick = () => {
    const open = !mobileMenu.classList.contains('on');
    mobileMenu.classList.toggle('on', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? '✕' : '☰';
  };
  mobileMenu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });

  $('contactForm').addEventListener('submit', async e => {
    e.preventDefault();
    const status = $('cfStatus'), btn = $('cfSend');
    const payload = {
      name: $('cf-name').value.trim(),
      email: $('cf-email').value.trim(),
      type: $('cf-type').value,
      message: $('cf-msg').value.trim()
    };
    btn.disabled = true;
    status.textContent = rtl() ? 'جاري الإرسال...' : 'Sending...';
    const ep = S.data.profile.contactEndpoint;
    if (ep && location.protocol.startsWith('http')) {
      try {
        const res = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (res.ok) {
          status.textContent = rtl() ? 'تم إرسال رسالتك بنجاح ✓' : 'Message sent successfully ✓';
          e.target.reset(); btn.disabled = false; return;
        }
      } catch (err) {}
    }
    const to = String(S.data.profile.email || '').trim();
    const wa = String(S.data.profile.whatsapp || '').replace(/\D/g, '');
    const txt = `Name: ${payload.name}\nEmail: ${payload.email}\nProject: ${payload.type}\n\n${payload.message}`;
    if (to) {
      location.href = 'mailto:' + encodeURIComponent(to) + '?subject=' + encodeURIComponent('New Project: ' + payload.type) + '&body=' + encodeURIComponent(txt);
      status.textContent = rtl() ? 'تم فتح تطبيق البريد لإرسال الرسالة.' : 'Opened your email client to send.';
    } else if (wa) {
      window.open('https://wa.me/' + wa + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
      status.textContent = rtl() ? 'تم فتح واتساب برسالتك.' : 'Opened WhatsApp with your message.';
    } else {
      status.textContent = rtl() ? 'أضف بريدك الإلكتروني أو واتساب أولاً لتفعيل الاستقبال.' : 'Add your email or WhatsApp in data.js to receive messages.';
    }
    btn.disabled = false;
  });

  function tilt() {
    if (reduce) return;
    const cards = document.querySelectorAll('.proj,.sv,.pstep,.stat');
    const apply3D = (c, clientX, clientY, boost) => {
      const r = c.getBoundingClientRect();
      const px = Math.max(0, Math.min(r.width, clientX - r.left));
      const py = Math.max(0, Math.min(r.height, clientY - r.top));
      const nx = px / r.width - .5, ny = py / r.height - .5;
      c.style.setProperty('--mx', px + 'px');
      c.style.setProperty('--my', py + 'px');
      c.classList.add('is-3d');
      const deg = boost ? 9 : 7.5;
      c.style.transform = 'perspective(950px) translateY(-8px) scale(1.024) rotateY(' + (nx * deg).toFixed(2) + 'deg) rotateX(' + (-ny * deg).toFixed(2) + 'deg)';
    };
    const reset3D = c => {
      c.classList.remove('is-3d');
      c.style.transform = '';
    };
    cards.forEach(c => {
      c.onpointermove = e => {
        if (e.pointerType === 'touch') return;
        apply3D(c, e.clientX, e.clientY, false);
      };
      c.onpointerleave = () => reset3D(c);
      c.ontouchstart = e => {
        if (!e.touches || !e.touches[0]) return;
        apply3D(c, e.touches[0].clientX, e.touches[0].clientY, true);
      };
      c.ontouchmove = e => {
        if (!e.touches || !e.touches[0]) return;
        apply3D(c, e.touches[0].clientX, e.touches[0].clientY, true);
      };
      c.ontouchend = () => setTimeout(() => reset3D(c), 240);
      c.ontouchcancel = () => reset3D(c);
    });
  }

  function syncStickyPages() {
    const isDesktop = innerWidth > 760;
    document.querySelectorAll('#services,#projects,#process,#contact').forEach(pg => {
      if (!isDesktop) {
        pg.style.top = '';
        pg.style.transformOrigin = '';
        return;
      }
      const overflow = pg.offsetHeight - innerHeight;
      if (overflow > 4) {
        pg.style.top = (-overflow) + 'px';
        pg.style.transformOrigin = 'center bottom';
      } else {
        pg.style.top = '0px';
        pg.style.transformOrigin = 'center top';
      }
    });
  }
  if (!window.__pxStickyObs) {
    window.__pxStickyObs = true;
    addEventListener('resize', () => { syncStickyPages(); ST && ST.refresh(); }, { passive: true });
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => { syncStickyPages(); });
      document.querySelectorAll('#services,#projects,#process,#contact').forEach(el => ro.observe(el));
    }
  }

  let motionCtx = null;
  function motion() {
    syncStickyPages();
    setTimeout(syncStickyPages, 350);
    if (!G || !ST || reduce) return;
    if (motionCtx) motionCtx.revert();
    motionCtx = G.context(() => {
      // Marquee now uses sleek continuous CSS glide
      const pages = ['#coverSlide', '#top', '#services', '#projects', '#process', '#contact'].map(s => document.querySelector(s)).filter(Boolean);
      const syncStickyOffsets = () => {
        const isDesktop = innerWidth > 760;
        pages.forEach(pg => {
          if (!isDesktop || pg.id === 'coverSlide' || pg.id === 'top') {
            pg.style.top = '';
            pg.style.transformOrigin = '';
            return;
          }
          const overflow = pg.offsetHeight - innerHeight;
          if (overflow > 4) {
            pg.style.top = (-overflow) + 'px';
            pg.style.transformOrigin = 'center bottom';
          } else {
            pg.style.top = '0px';
            pg.style.transformOrigin = 'center top';
          }
        });
      };
      syncStickyOffsets();
      setTimeout(syncStickyOffsets, 350);
      if (!window.__pxStickyResize) {
        window.__pxStickyResize = true;
        addEventListener('resize', () => {
          document.querySelectorAll('#services,#projects,#process,#contact').forEach(pg => {
            if (innerWidth <= 760) { pg.style.top = ''; pg.style.transformOrigin = ''; return; }
            const overflow = pg.offsetHeight - innerHeight;
            pg.style.top = overflow > 4 ? (-overflow) + 'px' : '0px';
            pg.style.transformOrigin = overflow > 4 ? 'center bottom' : 'center top';
          });
          ST && ST.refresh();
        }, { passive: true });
      }
      pages.forEach((pg, i) => {
        const next = pages[i + 1];
        if (!next) return;
        G.fromTo(pg,
          { scale: 1, filter: 'brightness(1)' },
          {
            scale: 0.92,
            filter: 'brightness(0.55)',
            ease: 'none',
            scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true }
          }
        );
      });
      G.utils.toArray('.rv,.proj').forEach(el => G.from(el, { y: 26, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 94%', once: true } }));
    });
    requestAnimationFrame(() => ST.refresh());
  }

  function initLenis() {
    if (reduce || !window.Lenis) return;
    try {
      lenis = new Lenis({ lerp: .09, smoothWheel: true });
      lenis.on('scroll', () => ST && ST.update());
      if (G) { G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
      else { const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
    } catch (e) { lenis = null; }
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href') === '#') return;
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { offset: a.getAttribute('href') === '#top' ? 0 : -10 });
    else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- 3D Rotating Planet Earth Language Switcher ---------- */
  const earth = (() => {
    const T = window.THREE, cv = $('earthCanvas'), btn = $('earthBtn'), menu = $('earthMenu');
    let spinBoost = 0;
    function closeEarthMenu() {
      if (!menu) return;
      menu.classList.remove('on');
      menu.setAttribute('aria-hidden', 'true');
      btn && btn.setAttribute('aria-expanded', 'false');
    }
    if (btn && menu) {
      btn.onclick = e => {
        e.stopPropagation();
        spinBoost = 0.16;
        const open = !menu.classList.contains('on');
        menu.classList.toggle('on', open);
        menu.setAttribute('aria-hidden', String(!open));
        btn.setAttribute('aria-expanded', String(open));
      };
      menu.addEventListener('click', e => {
        const b = e.target.closest('[data-lang]');
        if (!b) return;
        lang = b.dataset.lang;
        try { localStorage.setItem('pf-lang', lang); } catch (err) {}
        spinBoost = 0.34;
        closeEarthMenu();
        render();
      });
      document.addEventListener('click', e => {
        if (!e.target.closest('#earthWrap')) closeEarthMenu();
      });
    }

    if (!T || !cv) return { close: closeEarthMenu };
    let renderer;
    try { renderer = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'low-power' }); } catch (e) { return { close: closeEarthMenu }; }
    renderer.setSize(96, 96, false);
    const sc = new T.Scene();
    const cam = new T.PerspectiveCamera(32, 1, 0.1, 20);
    cam.position.set(0, 0, 3.7);

    // Procedural Planet Earth Texture (Oceans + Continents + Polar Ice)
    const ec = document.createElement('canvas'); ec.width = 512; ec.height = 256;
    const x = ec.getContext('2d');
    const og = x.createLinearGradient(0, 0, 0, 256);
    og.addColorStop(0, '#0c356a'); og.addColorStop(0.5, '#0b5ed7'); og.addColorStop(1, '#08254f');
    x.fillStyle = og; x.fillRect(0, 0, 512, 256);

    const drawBlob = (pts, fill) => {
      x.fillStyle = fill; x.beginPath();
      pts.forEach(([px, py], i) => i ? x.lineTo(px, py) : x.moveTo(px, py));
      x.closePath(); x.fill();
    };
    // Americas
    drawBlob([[70,42],[125,38],[145,70],[118,105],[92,98],[76,72]], '#2e8b57');
    drawBlob([[112,112],[146,125],[162,165],[138,215],[120,205],[116,155]], '#34995c');
    // Africa + Middle East
    drawBlob([[245,95],[298,92],[316,132],[292,196],[262,192],[242,142]], '#d4a359');
    drawBlob([[252,126],[296,130],[288,184],[264,178]], '#2d8659');
    // Europe & Asia
    drawBlob([[242,42],[302,38],[318,78],[270,88],[242,74]], '#3a9d63');
    drawBlob([[302,42],[422,46],[452,92],[416,128],[352,126],[312,92]], '#358f58');
    drawBlob([[326,84],[375,86],[365,112],[320,108]], '#c99b52');
    // Australia
    drawBlob([[405,165],[452,162],[462,196],[420,202],[402,184]], '#c78b4b');
    // Polar caps
    x.fillStyle = 'rgba(240,248,255,0.88)';
    x.fillRect(0, 0, 512, 16);
    x.fillRect(0, 238, 512, 18);

    const earthTex = new T.CanvasTexture(ec);
    const globe = new T.Mesh(
      new T.SphereGeometry(1, 32, 24),
      new T.MeshPhongMaterial({ map: earthTex, shininess: 28, specular: new T.Color(0x38bdf8) })
    );

    // Procedural translucent cloud layer
    const cc = document.createElement('canvas'); cc.width = 256; cc.height = 128;
    const cx = cc.getContext('2d');
    cx.fillStyle = 'rgba(255,255,255,0.42)';
    for (let i = 0; i < 38; i++) {
      cx.beginPath();
      cx.ellipse(Math.random() * 256, 16 + Math.random() * 96, 10 + Math.random() * 24, 3 + Math.random() * 6, 0, 0, Math.PI * 2);
      cx.fill();
    }
    const clouds = new T.Mesh(
      new T.SphereGeometry(1.03, 28, 20),
      new T.MeshLambertMaterial({ map: new T.CanvasTexture(cc), transparent: true, opacity: 0.72, depthWrite: false })
    );

    // Subtle atmosphere rim
    const atmo = new T.Mesh(
      new T.SphereGeometry(1.09, 28, 20),
      new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, side: T.BackSide })
    );

    const grp = new T.Group();
    grp.rotation.z = 0.41; // 23.5 deg Earth axial tilt
    grp.add(globe, clouds, atmo);
    sc.add(grp);

    sc.add(new T.AmbientLight(0xffffff, 0.7));
    const sun = new T.DirectionalLight(0xfff6e5, 1.35);
    sun.position.set(3, 2, 4);
    sc.add(sun);

    let vis = true;
    document.addEventListener('visibilitychange', () => { vis = !document.hidden; });
    function animEarth() {
      if (vis) {
        const speed = (reduce ? 0 : 0.0075) + spinBoost;
        globe.rotation.y += speed;
        clouds.rotation.y += speed * 1.25;
        spinBoost *= 0.92;
        if (spinBoost < 0.001) spinBoost = 0;
        renderer.render(sc, cam);
      }
      requestAnimationFrame(animEarth);
    }
    requestAnimationFrame(animEarth);
    return { close: closeEarthMenu };
  })();
  const scene = (() => {
    const T = window.THREE, cv = $('gl');
    if (!T) return null;
    let r;
    try { r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
    r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.ACESFilmicToneMapping;
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, .1, 100);
    cam.position.set(0, 0, 10);

    const ec = document.createElement('canvas'); ec.width = 512; ec.height = 256;
    const ex = ec.getContext('2d');
    const gr = ex.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(.5, '#8a7fb0'); gr.addColorStop(1, '#120a24');
    ex.fillStyle = gr; ex.fillRect(0, 0, 512, 256);
    ex.fillStyle = '#fff'; ex.fillRect(60, 40, 110, 50);
    const pm = new T.PMREMGenerator(r), et = new T.CanvasTexture(ec);
    et.mapping = T.EquirectangularReflectionMapping; et.encoding = T.sRGBEncoding;
    sc.environment = pm.fromEquirectangular(et).texture; et.dispose();

    sc.add(new T.AmbientLight(0xffffff, .45));
    const dl = new T.DirectionalLight(0xffffff, .9); dl.position.set(-3, 4, 6); sc.add(dl);

    const P = (x, y, z) => new T.Vector3((x - 400) / 100, -(y - 340) / 100, z || 0);
    const world = new T.Group(); sc.add(world);
    const mark = new T.Group(); world.add(mark);
    const deep = new T.Group(); world.add(deep);

    function poly(pts) { const cp = new T.CurvePath(); for (let i = 0; i < pts.length - 1; i++) cp.add(new T.LineCurve3(pts[i], pts[i + 1])); return cp; }
    const sph = (rad, mat, pos) => { const m = new T.Mesh(new T.SphereGeometry(rad, 20, 14), mat); m.position.copy(pos); return m; };

    const mats = {
      c1: new T.MeshBasicMaterial({ color: 0x5ee7ff, toneMapped: false }),
      c2: new T.MeshBasicMaterial({ color: 0xe879c9, toneMapped: false }),
      c3: new T.MeshBasicMaterial({ color: 0xa78bfa, toneMapped: false }),
      g1: new T.MeshBasicMaterial({ color: 0x5ee7ff, transparent: true, opacity: .22, blending: T.AdditiveBlending, depthWrite: false }),
      g2: new T.MeshBasicMaterial({ color: 0xe879c9, transparent: true, opacity: .22, blending: T.AdditiveBlending, depthWrite: false }),
      wm: new T.MeshStandardMaterial({ color: 0xffffff, roughness: .22, metalness: .15, emissive: 0x2a2440, emissiveIntensity: .4 }),
      sm: new T.MeshStandardMaterial({ color: 0x8b5cf6, roughness: .3, metalness: .3, emissive: 0x8b5cf6, emissiveIntensity: .35 }),
      dmat: new T.LineBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: .32 })
    };

    const traces = [];
    function trace(pts, key, rad, grp, glow) {
      const cp = poly(pts), seg = Math.max(20, pts.length * 20);
      const m = new T.Mesh(new T.TubeGeometry(cp, seg, rad, 8, false), mats[key]); grp.add(m);
      if (glow) grp.add(new T.Mesh(new T.TubeGeometry(cp, seg, rad * 3.2, 8, false), key === 'c1' ? mats.g1 : mats.g2));
      pts.slice(1, -1).forEach(p => grp.add(sph(rad, mats[key], p)));
      traces.push({ cp, key, grp, len: cp.getLength() });
    }

    const dc = document.createElement('canvas'); dc.width = dc.height = 512;
    const dx = dc.getContext('2d'), dt = new T.CanvasTexture(dc); dt.encoding = T.sRGBEncoding;
    const disc = new T.Mesh(new T.PlaneGeometry(6.2, 6.2), new T.MeshBasicMaterial({ map: dt, transparent: true, depthWrite: false, toneMapped: false }));
    disc.position.set(0, -.1, -.9); mark.add(disc);

    const hc = document.createElement('canvas'); hc.width = hc.height = 256;
    const hx = hc.getContext('2d'), ht = new T.CanvasTexture(hc);
    const halo = new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshBasicMaterial({ map: ht, transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
    halo.position.z = -1.2; mark.add(halo);

    const brk = new T.Group(); mark.add(brk);
    [[P(348, 272), P(288, 340), P(348, 408)], [P(452, 272), P(512, 340), P(452, 408)]].forEach(pts => {
      brk.add(new T.Mesh(new T.TubeGeometry(poly(pts), 40, .16, 14, false), mats.wm));
      pts.forEach(p => brk.add(sph(.16, mats.wm, p)));
    });
    const sl = new T.Group(); mark.add(sl);
    const s1 = P(430, 262, .18), s2 = P(380, 448, .18);
    sl.add(new T.Mesh(new T.TubeGeometry(poly([s1, s2]), 14, .11, 10, false), mats.sm), sph(.11, mats.sm, s1), sph(.11, mats.sm, s2));
    const t1 = P(380, 452, .18), t2 = P(432, 452, .18);
    sl.add(new T.Mesh(new T.TubeGeometry(poly([t1, t2]), 8, .05, 8, false), mats.sm), sph(.05, mats.sm, t2));

    const ring = (pos, mat) => { const m = new T.Mesh(new T.TorusGeometry(.12, .035, 10, 32), mat); m.position.copy(pos); return m; };
    const z1 = -.2, z2 = -.6, z3 = -1.4;
    trace([P(270, 228, z1), P(270, 430, z1), P(280, 452, z1), P(302, 462, z1), P(430, 462, z1)], 'c1', .03, mark, true);
    trace([P(530, 262, z1), P(530, 352, z1), P(522, 376, z1), P(502, 384, z1)], 'c2', .03, mark, true);
    mark.add(ring(P(270, 215, z1), mats.c2), ring(P(530, 249, z1), mats.c1));
    [[434, 388, 'c1'], [378, 462, 'c3'], [502, 384, 'c2']].forEach(([x, y, k]) => mark.add(sph(.1, mats[k], P(x, y, .05))));
    trace([P(258, 215, z2), P(60, 215, z2), P(20, 255, z2), P(-260, 255, z2)], 'c1', .025, mark, true);
    trace([P(430, 462, z1), P(640, 462, z1), P(680, 500, z1), P(980, 500, z1)], 'c1', .025, mark, true);
    trace([P(542, 249, z2), P(740, 249, z2), P(780, 209, z2), P(1060, 209, z2)], 'c2', .025, mark, true);
    trace([P(270, 300, z3), P(120, 300, z3), P(80, 340, z3), P(80, 520, z3), P(-200, 520, z3)], 'c3', .02, mark, false);
    trace([P(530, 300, z3), P(700, 300, z3), P(740, 340, z3), P(1100, 340, z3)], 'c3', .02, mark, false);

    const wc = document.createElement('canvas'); wc.width = 1024; wc.height = 420;
    const wx = wc.getContext('2d'), wt = new T.CanvasTexture(wc);
    wt.encoding = T.sRGBEncoding; wt.anisotropy = 4;
    const word = new T.Mesh(new T.PlaneGeometry(2.6, 1.066), new T.MeshBasicMaterial({ map: wt, transparent: true, toneMapped: false }));
    word.position.set(0, -2.05, .1); mark.add(word);

    let wmTop = 'PIX', wmSub = '_ORA', curPalKey = 'pixora';
    function drawWordmark() {
      const Pp = PALS[curPalKey] || PALS.pixora;
      wx.clearRect(0, 0, 1024, 420); wx.textAlign = 'center';
      const sp = (t, x, y, gap) => {
        if (!t) return;
        let w = 0; const ws = [...t].map(c => { const m = wx.measureText(c).width; w += m + gap; return m; });
        w -= gap; let cx = x - w / 2;
        [...t].forEach((c, i) => { wx.fillText(c, cx + ws[i] / 2, y); cx += ws[i] + gap; });
      };
      const fs1 = wmTop.length > 5 ? 120 : 180;
      wx.fillStyle = Pp.word1; wx.font = '700 ' + fs1 + 'px "Readex Pro",system-ui,sans-serif';
      sp(wmTop, 512, 200, wmTop.length > 5 ? 16 : 36);
      if (wmSub) { wx.font = '500 80px "Readex Pro",system-ui,sans-serif'; wx.fillStyle = Pp.word2; sp(wmSub, 512, 320, 36); }
      wx.fillStyle = Pp.ac; wx.fillRect(352, 370, 320, 14);
      wt.needsUpdate = true;
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawWordmark);
    function setWordmark(top, sub) { if (top === wmTop && sub === wmSub) return; wmTop = top || 'PIX'; wmSub = sub || ''; drawWordmark(); }

    function applyPal(k) {
      curPalKey = PALS[k] ? k : 'pixora';
      const Pp = PALS[curPalKey];
      mats.c1.color.set(Pp.c1); mats.c2.color.set(Pp.c2); mats.c3.color.set(Pp.c3);
      mats.g1.color.set(Pp.c1); mats.g2.color.set(Pp.c2);
      mats.wm.color.set(Pp.brk); mats.wm.emissive.set(Pp.brkEm);
      mats.sm.color.set(Pp.sl); mats.sm.emissive.set(Pp.sl);
      mats.dmat.color.set(Pp.ac);

      dx.clearRect(0, 0, 512, 512);
      const rg = dx.createRadialGradient(256, 230, 10, 256, 256, 256);
      rg.addColorStop(0, Pp.disc[0]); rg.addColorStop(.55, Pp.disc[1]); rg.addColorStop(.92, Pp.disc[2]); rg.addColorStop(1, 'rgba(0,0,0,0)');
      dx.fillStyle = rg; dx.fillRect(0, 0, 512, 512); dt.needsUpdate = true;

      hx.clearRect(0, 0, 256, 256);
      const hg = hx.createRadialGradient(128, 128, 0, 128, 128, 128);
      hg.addColorStop(0, 'rgba(' + Pp.halo + ',.65)'); hg.addColorStop(1, 'rgba(' + Pp.halo + ',0)');
      hx.fillStyle = hg; hx.fillRect(0, 0, 256, 256); ht.needsUpdate = true;
      drawWordmark();
    }
    applyPal('pixora');

    for (let i = 0; i < 22; i++) {
      let x = (Math.random() - .5) * 22, y = (Math.random() - .5) * 12;
      const z = -4 - Math.random() * 6, pts = [new T.Vector3(x, y, z)];
      for (let k = 0; k < 3; k++) { if (k % 2) y += (Math.random() - .5) * 3; else x += (Math.random() - .5) * 6; pts.push(new T.Vector3(x, y, z)); }
      deep.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), mats.dmat));
    }

    const pulses = [];
    for (let i = 0; i < 12; i++) {
      const tr = traces[i % traces.length];
      const m = sph(.055, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }), new T.Vector3());
      const g = sph(.15, tr.key === 'c1' ? mats.g1 : mats.g2, new T.Vector3());
      tr.grp.add(m, g);
      pulses.push({ tr, m, g, o: Math.random(), sp: .12 + Math.random() * .18 });
    }

    const K = {
      coverSlide: { x: 0, y: .12, s: 1.12, ry: 0, rx: 0, cz: 9.2, op: 1 },
      top: { x: 2.3, y: .5, s: .82, ry: -.22, rx: .05, cz: 10.8, op: .42 },
      services: { x: 0, y: 0, s: 1, ry: -.5, rx: .15, cz: 11, op: .14 },
      projects: { x: 0, y: .4, s: 1.05, ry: .35, rx: .45, cz: 13, op: .08 },
      process: { x: 0, y: 0, s: .95, ry: .45, rx: -.05, cz: 12, op: .12 },
      contact: { x: 2.2, y: .2, s: .85, ry: -.2, rx: 0, cz: 10, op: .28 }
    };
    const ids = Object.keys(K), cur = Object.assign({}, K.coverSlide || K.top);
    let mx = 0, my = 0, smx = 0, smy = 0, vis = true, mobile = false;
    addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    document.addEventListener('visibilitychange', () => { vis = !document.hidden; });

    function size() {
      const w = innerWidth, h = innerHeight;
      mobile = w < 760;
      r.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.75));
      r.setSize(w, h, false);
      cam.aspect = w / h; cam.fov = mobile ? 55 : 35; cam.updateProjectionMatrix();
    }
    addEventListener('resize', size); size();

    function target() {
      const c = innerHeight / 2;
      const pts = ids.map(id => { const el = $(id); if (!el) return null; const b = el.getBoundingClientRect(); return b.top + b.height / 2; }).filter(v => v !== null);
      let i = 0; while (i < pts.length - 1 && pts[i + 1] < c) i++;
      const a = K[ids[i]], b = K[ids[Math.min(i + 1, ids.length - 1)]];
      let t = pts[i + 1] !== undefined && pts[i + 1] !== pts[i] ? (c - pts[i]) / (pts[i + 1] - pts[i]) : 0;
      t = Math.min(1, Math.max(0, t)); t = t * t * (3 - 2 * t);
      const o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * t;
      return o;
    }

    function frame(ms) {
      const s = ms / 1000, tg = target();
      for (const k in cur) cur[k] += (tg[k] - cur[k]) * (reduce ? 1 : .07);
      cv.style.opacity = cur.op.toFixed(3);
      if (cur.op < 0.02) return;
      smx += (mx - smx) * .05; smy += (my - smy) * .05;
      const side = rtl() ? -1 : 1, sc2 = mobile ? .6 : 1;
      world.position.set(mobile ? 0 : cur.x * side, mobile ? cur.y + 1.3 : cur.y, 0);
      world.scale.setScalar(cur.s * sc2);
      world.rotation.y = cur.ry * side + smx * .35 + (reduce ? 0 : Math.sin(s * .35) * .06);
      world.rotation.x = cur.rx + smy * .25 + (reduce ? 0 : Math.sin(s * .27) * .03);
      brk.position.z = .05 + Math.sin(s * .8) * .05;
      sl.position.z = Math.sin(s * .8 + 1) * .08;
      word.position.z = .1 + Math.sin(s * .6) * .04;
      halo.scale.setScalar(1 + Math.sin(s * 1.2) * .05);
      if (!reduce) pulses.forEach(p => {
        const t = (p.o + s * p.sp * (2.5 / p.tr.len)) % 1;
        const v = p.tr.cp.getPointAt(t);
        p.m.position.copy(v); p.g.position.copy(v);
        p.m.material.opacity = Math.sin(t * Math.PI);
      });
      deep.position.set(-smx * .8, smy * .5, 0);
      cam.position.set(smx * .5, -smy * .35, cur.cz); cam.lookAt(0, 0, 0);
      r.render(sc, cam);
    }

    function loop(ms) { if (vis) frame(ms); requestAnimationFrame(loop); }
    if (reduce) { frame(0); addEventListener('scroll', () => frame(0), { passive: true }); }
    else requestAnimationFrame(loop);
    return { pal: applyPal, setWordmark };
  })();
  function defLogo(txt) {
    const u = Math.random().toString(36).slice(2, 7), fs = txt.length > 2 ? 46 : txt.length > 1 ? 62 : 80;
    return '<svg viewBox="0 0 200 200" role="img" aria-label="logo"><defs><linearGradient id="lgM' + u + '" gradientUnits="userSpaceOnUse" x1="20" y1="8" x2="180" y2="192"><stop offset="0" stop-color="#f6f7fa"/><stop offset=".35" stop-color="#9aa0ad"/><stop offset=".55" stop-color="#e9ebf0"/><stop offset=".8" stop-color="#5d6270"/><stop offset="1" stop-color="#c9ccd4"/></linearGradient></defs>' +
      '<g class="dr"><path d="M100 8 L180 54 L180 146 L100 192 L20 146 L20 54 Z" fill="url(#lgM' + u + ')"/><path d="M100 24 L166 62 L166 138 L100 176 L34 138 L34 62 Z" fill="var(--bg)"/>' +
      '<text x="100" y="' + (104 + fs * .35) + '" text-anchor="middle" font-family="Readex Pro,system-ui,sans-serif" font-weight="700" font-size="' + fs + '" fill="url(#lgM' + u + ')" style="direction:ltr">' + esc(txt) + '</text>' +
      '<path d="M66 148 H134" fill="none" stroke="var(--ac)" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="8" r="7" fill="var(--ac)"/></g></svg>';
  }

  function pixoraLogo(mini) {
    const u = Math.random().toString(36).slice(2, 7);
    const Lc = x => '<text class="pl" x="' + x[0] + '" y="' + x[1] + '" text-anchor="middle" font-family="Readex Pro,system-ui,sans-serif" font-weight="' + x[3] + '" font-size="' + x[4] + '" fill="' + x[5] + '">' + x[2] + '</text>';
    const vb = mini ? '130 90 540 500' : '80 40 640 640';
    return '<svg viewBox="' + vb + '" role="img" aria-label="Pixora logo"><defs>' +
      '<radialGradient id="pxB' + u + '" cx=".5" cy=".42" r=".55"><stop offset="0" stop-color="#4a2387"/><stop offset=".55" stop-color="#2a1250"/><stop offset="1" stop-color="#150a2e"/></radialGradient>' +
      '<radialGradient id="pxH' + u + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".6"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="pxL' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ee7ff"/><stop offset="1" stop-color="#4fa8ff"/></linearGradient>' +
      '<linearGradient id="pxR' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ee7ff"/><stop offset="1" stop-color="#e879c9"/></linearGradient>' +
      '<linearGradient id="pxS' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>' +
      '<circle class="px-halo" cx="400" cy="350" r="330" fill="url(#pxH' + u + ')"/>' +
      '<circle class="px-bg" cx="400" cy="350" r="295" fill="url(#pxB' + u + ')"/>' +
      '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path class="px-ln px-gl" d="M270 228 V430 Q270 462 302 462 H430" stroke="#5ee7ff" stroke-width="18" opacity=".25"/>' +
      '<path class="px-ln" d="M270 228 V430 Q270 462 302 462 H430" stroke="url(#pxL' + u + ')" stroke-width="8"/>' +
      '<path class="px-ln px-gl" d="M530 262 V352 Q530 384 502 384" stroke="#e879c9" stroke-width="18" opacity=".25"/>' +
      '<path class="px-ln" d="M530 262 V352 Q530 384 502 384" stroke="url(#pxR' + u + ')" stroke-width="8"/>' +
      '<circle class="px-ring" cx="270" cy="215" r="14" stroke="#f0abfc" stroke-width="7" fill="#150a2e"/>' +
      '<circle class="px-ring" cx="530" cy="249" r="14" stroke="#5ee7ff" stroke-width="7" fill="#150a2e"/>' +
      '<path class="px-br" d="M348 272 L288 340 L348 408" stroke="#ffffff" stroke-width="34"/>' +
      '<path class="px-br" d="M452 272 L512 340 L452 408" stroke="#ffffff" stroke-width="34"/>' +
      '</g>' +
      '<circle class="px-flash" cx="404" cy="352" r="95" fill="#fff" opacity="0"/>' +
      '<g class="px-sl"><path d="M430 262 L380 448" stroke="url(#pxS' + u + ')" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M380 452 H432" stroke="#8b5cf6" stroke-width="11" stroke-linecap="round"/></g>' +
      '<circle class="px-dot" cx="434" cy="388" r="12" fill="#7dd3fc"/><circle class="px-dot" cx="378" cy="462" r="12" fill="#c084fc"/><circle class="px-dot" cx="502" cy="384" r="10" fill="#f0abfc"/>' +
      (mini ? '' :
        '<g class="px-t1">' + [[352, 566, 'P', 700, 58, '#fff'], [400, 566, 'I', 700, 58, '#fff'], [448, 566, 'X', 700, 58, '#fff']].map(Lc).join('') + '</g>' +
        '<g class="px-t2">' + [[346, 610, '_', 500, 26, '#b9a8e6'], [382, 610, 'O', 500, 26, '#b9a8e6'], [418, 610, 'R', 500, 26, '#b9a8e6'], [454, 610, 'A', 500, 26, '#b9a8e6']].map(Lc).join('') + '</g>' +
        '<rect class="px-cur" x="0" y="520" width="4" height="56" rx="2" fill="#5ee7ff" opacity="0"/>' +
        '<path class="px-ul" d="M332 636 H468" stroke="#8b5cf6" stroke-width="6" stroke-linecap="round"/>') +
      '</svg>';
  }

  let introTl = null;
  function drawLogo(box, p, onDone) {
    const txt = String(p.logoText || '').trim();
    box.innerHTML = txt ? defLogo(txt.slice(0, 4)) : pixoraLogo(false);
    if (!G || reduce) { onDone && onDone(); return null; }
    const tl = G.timeline({ onComplete: onDone });
    if (!txt) {
      const q = c => [...box.querySelectorAll(c)];
      const lns = q('.px-ln'), brs = q('.px-br'), cur = box.querySelector('.px-cur');
      const l1 = q('.px-t1 .pl'), l2 = q('.px-t2 .pl');
      [...lns, ...brs].forEach(e => { const len = e.getTotalLength(); e.style.strokeDasharray = len; e.style.strokeDashoffset = len; });
      G.set([...l1, ...l2], { opacity: 0 });
      tl.fromTo(q('.px-bg'), { scale: .5, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: .65, ease: 'back.out(1.6)' })
        .fromTo(q('.px-halo'), { scale: .35, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1.08, opacity: 1, duration: .85, ease: 'power2.out' }, '<.1')
        .fromTo(q('.px-ring'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: .4, ease: 'back.out(3)', stagger: .1 }, .4)
        .to(lns, { strokeDashoffset: 0, duration: .85, ease: 'power2.inOut', stagger: .06 }, .6)
        .to(brs, { strokeDashoffset: 0, duration: .65, ease: 'power3.inOut', stagger: .12 }, .85)
        .fromTo(q('.px-sl'), { y: -70, opacity: 0 }, { y: 0, opacity: 1, duration: .35, ease: 'power4.in' }, 1.45)
        .fromTo(q('.px-flash'), { opacity: .9, scale: .3, transformOrigin: '50% 50%' }, { opacity: 0, scale: 1.7, duration: .5, ease: 'power2.out' }, 1.8)
        .fromTo(q('.px-dot'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: .35, ease: 'back.out(3)', stagger: .08 }, 1.85);
      const type = (arr, at, h, y) => {
        arr.forEach((t, i) => {
          let b = { x: 350, width: 32 }; try { b = t.getBBox(); } catch (e) {}
          if (cur) tl.set(cur, { attr: { x: b.x + b.width + 4, y: y, height: h }, opacity: 1 }, at + i * .1);
          tl.set(t, { opacity: 1 }, at + i * .1);
        });
      };
      type(l1, 2.05, 56, 520);
      type(l2, 2.4, 28, 588);
      if (cur) tl.to(cur, { opacity: 0, duration: .08, repeat: 3, yoyo: true }, 2.85).set(cur, { opacity: 0 });
      tl.fromTo(q('.px-ul'), { scaleX: 0, transformOrigin: '50% 50%' }, { scaleX: 1, duration: .45, ease: 'power3.out' }, 2.85)
        .to({}, { duration: .35 });
    } else {
      tl.fromTo(box.querySelector('svg'), { scale: .75, opacity: 0 }, { scale: 1, opacity: 1, duration: .7, ease: 'power3.out' });
    }
    return tl;
  }

  function initCornerLogo() {
    const box = $('cornerLogo');
    if (!box) return;
    box.innerHTML = pixoraLogo(true);
    if (!G || reduce) return;
    const q = c => [...box.querySelectorAll(c)];
    const lns = q('.px-ln'), brs = q('.px-br'), rings = q('.px-ring'), dots = q('.px-dot'), sl = q('.px-sl'), flash = q('.px-flash');
    const prep = () => {
      [...lns, ...brs].forEach(e => { const len = e.getTotalLength(); e.style.strokeDasharray = len; e.style.strokeDashoffset = len; });
    };
    prep();
    const loop = G.timeline({ repeat: -1, repeatDelay: 3.8, onRepeat: prep });
    loop.set([...rings, ...dots], { scale: 0, transformOrigin: '50% 50%' })
      .set(sl, { y: -45, opacity: 0 })
      .to(rings, { scale: 1, duration: .35, ease: 'back.out(2.8)', stagger: .08 }, .1)
      .to(lns, { strokeDashoffset: 0, duration: .85, ease: 'power2.inOut', stagger: .06 }, .25)
      .to(brs, { strokeDashoffset: 0, duration: .65, ease: 'power3.inOut', stagger: .1 }, .5)
      .to(sl, { y: 0, opacity: 1, duration: .35, ease: 'power3.out' }, 1.05)
      .fromTo(flash, { opacity: .8, scale: .3, transformOrigin: '50% 50%' }, { opacity: 0, scale: 1.5, duration: .45, ease: 'power2.out' }, 1.35)
      .to(dots, { scale: 1, duration: .3, ease: 'back.out(2.8)', stagger: .06 }, 1.4);
    // Secret 7-tap shortcut on small top-right PixOra logo -> /admin
    let tapCount = 0, tapTimer = null;
    box.addEventListener('click', e => {
      tapCount++;
      clearTimeout(tapTimer);
      if (tapCount >= 2) e.preventDefault();
      if (tapCount >= 7) {
        tapCount = 0;
        location.href = '/admin';
        return;
      }
      tapTimer = setTimeout(() => { tapCount = 0; }, 2200);
    });
  }

  function heroIn() {
    if (!G || reduce) return;
    G.from('#heroName .w>span', { yPercent: 110, duration: .9, ease: 'power4.out', stagger: .06 });
    G.from('.avail,.hrow,.roles,.hint', { y: 24, opacity: 0, duration: .8, ease: 'power3.out', delay: .15, stagger: .07 });
  }

  function finishIntro() {
    const ov = $('intro');
    if (ov.classList.contains('off')) return;
    ov.classList.add('off');
    lenis && lenis.start();
    heroIn();
    ST && ST.refresh();
  }

  function runIntro() {
    const ov = $('intro');
    if (reduce || !G) { ov.classList.add('off'); heroIn(); return; }
    lenis && lenis.stop();
    const nm = $('introName'); words(nm, L(S.data.profile, 'name'));
    introTl = drawLogo($('introLogo'), S.data.profile, () => {
      G.timeline({ onComplete: finishIntro })
        .from(nm.querySelectorAll('.w>span'), { yPercent: 110, duration: .5, ease: 'power3.out', stagger: .05 })
        .to(ov, { clipPath: 'inset(0 0 100% 0)', duration: .8, ease: 'power4.inOut', delay: .25 });
    });
    setTimeout(finishIntro, 6500);
  }
  const PF = ['logoText', 'nameAr', 'nameEn', 'brandTop', 'brandSub', 'tagAr', 'tagEn', 'bioAr', 'bioEn', 'skills', 'cvUrl', 'photoUrl', 'showreelUrl', 'email', 'phone', 'whatsapp', 'facebook', 'linkedin', 'behance', 'dribbble', 'github', 'instagram', 'youtube', 'tiktok', 'other'];

  function openEd() {
    draft = clone(S.data); edOpen = true;
    $('ed').classList.add('on');
    lenis && lenis.stop(); document.body.style.overflow = 'hidden';
    fillEd(); setTab(tab);
  }
  function closeEd() {
    edOpen = false; $('ed').classList.remove('on');
    document.body.style.overflow = ''; lenis && lenis.start();
    setPal(S.data.profile.palette);
  }
  function setTab(t) {
    tab = t;
    document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
    document.querySelectorAll('.es').forEach(s => s.classList.toggle('on', s.id === 'es-' + t));
  }
  document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { setTab(b.dataset.t); if (b.dataset.t === 'g') drawLogo($('logoPrev'), draft.profile); });

  function fillEd() {
    const p = draft.profile;
    PF.forEach(k => { if ($('f-' + k)) $('f-' + k).value = p[k] || ''; });
    palEd(); drawLogo($('logoPrev'), draft.profile); svcEd(); prjEd(); msg('');
  }
  function palEd() {
    const cur = PALS[draft.profile.palette] ? draft.profile.palette : 'pixora';
    $('pals').innerHTML = Object.keys(PALS).map(k => '<label class="pal"><input type="radio" name="pal" value="' + k + '"' + (k === cur ? ' checked' : '') + '><div class="sw">' + PALS[k].sw.map(c => '<i style="background:' + c + '"></i>').join('') + '</div><b>' + PALS[k].ar + '</b></label>').join('');
  }
  $('pals').addEventListener('change', e => { if (e.target.name === 'pal') { draft.profile.palette = e.target.value; setPal(e.target.value); } });
  $('logoPlay').onclick = () => drawLogo($('logoPrev'), draft.profile);
  PF.forEach(k => { const el = $('f-' + k); if (el) el.addEventListener('input', e => { draft.profile[k] = e.target.value; }); });

  function svcEd() {
    $('svcEd').innerHTML = draft.services.map((s, i) => '<div class="item" data-n="' + i + '"><div class="ihead"><b>خدمة ' + (i + 1) + '</b><button class="ib" data-a="up" type="button">↑</button><button class="ib" data-a="down" type="button">↓</button><button class="ib del" data-a="del" type="button">حذف</button></div><div class="row"><label>بالعربي<input data-k="ar" value="' + esc(s.ar) + '"></label><label>بالإنجليزي<input data-k="en" dir="ltr" value="' + esc(s.en) + '"></label></div><div class="row"><label>الوصف عربي<textarea data-k="dAr">' + esc(s.dAr) + '</textarea></label><label>الوصف إنجليزي<textarea data-k="dEn" dir="ltr">' + esc(s.dEn) + '</textarea></label></div></div>').join('');
  }
  function prjEd() {
    $('prjEd').innerHTML = draft.projects.map((x, i) => '<div class="item" data-n="' + i + '"><div class="ihead"><b>' + esc(x.titleAr || x.titleEn || ('مشروع ' + (i + 1))) + '</b><button class="ib" data-a="up" type="button">↑</button><button class="ib" data-a="down" type="button">↓</button><button class="ib del" data-a="del" type="button">حذف</button></div>' +
      '<div class="row"><label>الاسم عربي<input data-k="titleAr" value="' + esc(x.titleAr) + '"></label><label>الاسم إنجليزي<input data-k="titleEn" dir="ltr" value="' + esc(x.titleEn) + '"></label></div>' +
      '<div class="row"><label>الوصف عربي<textarea data-k="descAr">' + esc(x.descAr) + '</textarea></label><label>الوصف إنجليزي<textarea data-k="descEn" dir="ltr">' + esc(x.descEn) + '</textarea></label></div>' +
      '<div class="row"><label>رابط المشروع (https://)<input data-k="url" dir="ltr" type="url" value="' + esc(x.url) + '"></label><label>الوسوم (افصل بفاصلة)<input data-k="tags" dir="ltr" value="' + esc(x.tags) + '"></label></div>' +
      '<div class="row"><label>رابط الصورة / البانر<input data-k="bannerUrl" dir="ltr" value="' + esc(x.bannerUrl || '') + '"></label><label>رابط الفيديو (YouTube/Vimeo/MP4)<input data-k="videoUrl" dir="ltr" value="' + esc(x.videoUrl || '') + '"></label></div></div>').join('');
  }
  function onList(box, arr, re) {
    box.addEventListener('input', e => { const it = e.target.closest('.item'), k = e.target.dataset.k; if (!it || !k) return; draft[arr][+it.dataset.n][k] = e.target.value; });
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const i = +b.closest('.item').dataset.n, a = draft[arr];
      if (b.dataset.a === 'up' && i > 0) [a[i - 1], a[i]] = [a[i], a[i - 1]];
      else if (b.dataset.a === 'down' && i < a.length - 1) [a[i + 1], a[i]] = [a[i], a[i + 1]];
      else if (b.dataset.a === 'del') a.splice(i, 1);
      re();
    });
  }
  onList($('svcEd'), 'services', svcEd);
  onList($('prjEd'), 'projects', prjEd);
  $('addSvc').onclick = () => { draft.services.push({ en: '', ar: '', dAr: '', dEn: '' }); svcEd(); };
  $('addPrj').onclick = () => { draft.projects.push({ id: uid(), titleAr: '', titleEn: '', descAr: '', descEn: '', url: '', bannerUrl: '', videoUrl: '', tags: '', hue: Math.floor(Math.random() * 360) }); prjEd(); };

  function msg(t) { $('edMsg').textContent = t; }
  $('edUndo').onclick = () => { draft = clone(S.data); fillEd(); setPal(draft.profile.palette); msg('تم التراجع.'); };
  $('edClose').onclick = closeEd;
  $('ed').addEventListener('click', e => { if (e.target.id === 'ed') closeEd(); });
  $('editBtn').onclick = openEd;
  $('edSave').onclick = () => {
    S.data = clone(draft);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S.data)); } catch (e) {}
    render();
    msg('تم الحفظ محلياً ✓ (اضغط تصدير data.js لرفعه على Cloudflare)');
  };
  $('edExport').onclick = () => {
    const content = 'window.PORTFOLIO_DATA = ' + JSON.stringify(draft || S.data, null, 2) + ';\n';
    const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'data.js'; a.click();
    msg('تم تنزيل data.js ✓');
  };

  addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeMenu(); earth && earth.close(); closeModal('reelModal'); closeModal('projModal'); closeModal('cardModal'); closeModal('reviewModal'); if (edOpen) closeEd(); }
  });

  /* ---------- Magic Touches: Progress Bar, Spotlight (Desktop + Mobile Scroll), Counters, QR Card ---------- */
  function initMagicTouches() {
    // 1. Top Scroll Progress Bar + Mobile Scroll-Driven Card Glow
    
    const isCoarse = matchMedia('(pointer:coarse)').matches;
    let scrollTick = false;
    function onScrollMagic() {
      scrollTick = false;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollY / max) * 100));
      
      if (isCoarse && !reduce) {
        const cards = document.querySelectorAll('.proj,.sv,.pstep,.stat');
        const vh = innerHeight || 800;
        cards.forEach(c => {
          const r = c.getBoundingClientRect();
          if (r.bottom > 0 && r.top < vh) {
            const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
            c.style.setProperty('--mx', (15 + p * 70).toFixed(1) + '%');
            c.style.setProperty('--my', (20 + Math.sin(p * Math.PI) * 60).toFixed(1) + '%');
          }
        });
      }
    }
    addEventListener('scroll', () => { if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScrollMagic); } }, { passive: true });
    onScrollMagic();

    // 2. Desktop Cursor Spotlight Glow
    if (!isCoarse && !reduce) {
      document.addEventListener('pointermove', e => {
        const c = e.target.closest && e.target.closest('.proj,.sv,.pstep,.stat');
        if (!c) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });
    }

    // 3. Animated Numeric Stat Counters (runs once when visible)
    if ('IntersectionObserver' in window && !reduce) {
      const seen = new WeakSet();
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (!en.isIntersecting || seen.has(en.target)) return;
          seen.add(en.target);
          const el = en.target, raw = el.textContent.trim();
          const m = raw.match(/^([+]?)(\d+)(%?)$/);
          if (!m) return;
          const pre = m[1], target = parseInt(m[2], 10), suf = m[3];
          const t0 = performance.now(), dur = 950;
          const step = now => {
            const k = Math.min(1, (now - t0) / dur);
            const eased = 1 - Math.pow(1 - k, 3);
            el.textContent = pre + Math.round(target * eased) + suf;
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      }, { threshold: 0.4 });
      const observeStats = () => document.querySelectorAll('.stat strong').forEach(el => io.observe(el));
      observeStats();
      setTimeout(observeStats, 800);
    }

    // 4. Digital Engineer Business Card Modal + QR + 1-Click Copy
    const openBtn = $('openCardBtn');
    if (openBtn) {
      openBtn.onclick = () => {
        const p = S.data.profile;
        const liveUrl = location.origin.startsWith('http') ? location.origin : 'https://pixora-portfolio.fragrance-saas.workers.dev';
        const qrSrc = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=6&data=' + encodeURIComponent(liveUrl);
        const ph = String(p.phone || '').trim();
        const wa = String(p.whatsapp || '').replace(/\D/g, '');
        $('cardModalBody').innerHTML =
          '<div class="ecard">' +
            '<span class="ecard-badge">PIX_ORA · AI DESIGN ENGINEER &amp; CREATIVE TECHNOLOGIST</span>' +
            '<h4>' + esc(L(p, 'name')) + '</h4>' +
            '<p>' + esc(T('مهندس تصميم وتقنيات ذكاء اصطناعي — مواقع ويب · أندرويد · لوحات تحكم', 'Full-Stack Web · Android Apps · Admin Dashboards · Interactive 3D &amp; UI/UX', 'AI 设计工程师与创意技术专家 — 网站 · 安卓 · 管理后台与交互体验')) + '</p>' +
            '<div class="qr-wrap"><img src="' + esc(qrSrc) + '" alt="Portfolio QR Code"></div>' +
            '<small style="color:var(--mute);direction:ltr">' + esc(liveUrl.replace(/^https?:\/\//, '')) + '</small>' +
            '<div class="ecard-acts">' +
              (ph ? '<button class="btn ghost" type="button" id="cpPhone">📋 ' + T('نسخ الرقم', 'Copy Phone', '复制电话') + '</button>' : '') +
              '<button class="btn ghost" type="button" id="cpLink">🔗 ' + T('نسخ الرابط', 'Copy Link', '复制链接') + '</button>' +
            '</div>' +
            (wa ? '<a class="btn solid" style="width:100%" href="https://wa.me/' + esc(wa) + '" target="_blank" rel="noopener">💬 ' + T('تواصل واتساب مباشر', 'Direct WhatsApp', 'WhatsApp 联系') + '</a>' : '') +
          '</div>';
        openModal('cardModal');
        const cp = (btnId, val) => {
          const b = $(btnId);
          if (!b) return;
          b.onclick = async () => {
            try { await navigator.clipboard.writeText(val); } catch {}
            const old = b.textContent;
            b.textContent = T('تم النسخ ✓', 'Copied ✓', '已复制 ✓');
            setTimeout(() => { b.textContent = old; }, 1800);
          };
        };
        cp('cpPhone', ph);
        cp('cpLink', liveUrl);
      };
    }
  }
  /* ---------- Live Client Reviews & Star Ratings (Cloudflare KV) ---------- */
  let liveReviews = [];
  let reviewStats = { count: 0, average: 0 };
  let pickedRating = 5;

  function formatReviewDate(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      const loc = lang === 'ar' ? 'ar-EG' : (lang === 'zh' ? 'zh-CN' : 'en-US');
      return d.toLocaleDateString(loc, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch { return ''; }
  }

  function renderStarsHtml(n) {
    const k = Math.min(5, Math.max(1, Math.round(Number(n) || 5)));
    return '★'.repeat(k) + '<span class="dim">' + '★'.repeat(5 - k) + '</span>';
  }

  function renderReviews() {
    const wrap = $('testWrap'), grid = $('tgrid'), sum = $('rvSummary');
    if (!wrap || !grid) return;
    wrap.hidden = false;

    const cnt = reviewStats.count || liveReviews.length;
    const avg = reviewStats.average || (cnt ? +(liveReviews.reduce((s, r) => s + (Number(r.rating) || 5), 0) / cnt).toFixed(1) : 0);

    if (sum) {
      if (cnt > 0) {
        sum.innerHTML =
          '<span class="rv-avg">★ ' + esc(avg.toFixed(1)) + ' / 5</span>' +
          '<span class="rv-cnt">· ' + esc(cnt) + ' ' + esc(T(cnt === 1 ? 'تقييم عميل' : 'تقييمات عملاء', cnt === 1 ? 'Client Review' : 'Client Reviews', '条客户评价')) + '</span>';
      } else {
        sum.innerHTML = '<span class="rv-avg">★★★★★</span><span class="rv-cnt">' + esc(T('كن أول عميل يترك تقييمه', 'Be the first client to leave a review', '成为第一位留下评价的客户')) + '</span>';
      }
    }

    if (!liveReviews.length) {
      grid.innerHTML =
        '<div class="rv-empty">' +
          '<div style="font-size:28px;color:#fbbf24">★★★★★</div>' +
          '<p style="margin:0;font-size:15px">' + esc(T('هل أنجزنا مشروعاً معاً؟ شارك رأيك وتقييمك ليظهر مباشرة هنا.', 'Worked together on a project? Share your feedback and rating to appear live here.', '曾一起合作过项目？欢迎分享您的评价，提交后将实时展示。')) + '</p>' +
          '<button class="btn sm ghost" type="button" id="rvEmptyCta">' + esc(T('⭐ اكتب أول تقييم', '⭐ Write the First Review', '⭐ 撰写首条评价')) + '</button>' +
        '</div>';
      const cta = $('rvEmptyCta');
      if (cta) cta.onclick = () => openModal('reviewModal');
    } else {
      grid.innerHTML = liveReviews.map(r => {
        const ini = (String(r.name || 'C').trim()[0] || 'C').toUpperCase();
        return '<article class="rcard">' +
          '<div class="rcard-top">' +
            '<div class="rcard-av" aria-hidden="true">' + esc(ini) + '</div>' +
            '<div class="rcard-meta"><b>' + esc(r.name) + '</b>' + (r.project ? '<small>' + esc(r.project) + '</small>' : '') + '</div>' +
            '<div class="rcard-stars" aria-label="' + esc(r.rating) + ' / 5">' + renderStarsHtml(r.rating) + '</div>' +
          '</div>' +
          '<p class="rcard-body">“' + esc(r.comment) + '”</p>' +
          '<div class="rcard-date">' + esc(formatReviewDate(r.createdAt)) + '</div>' +
        '</article>';
      }).join('');
    }
    if (typeof syncStickyPages === 'function') setTimeout(syncStickyPages, 60);
  }

  function initReviews() {
    const openBtn = $('openReviewBtn');
    const starsBox = $('rvStarsPick');
    const hint = $('rvStarHint');
    const form = $('reviewForm');

    const paintStars = n => {
      pickedRating = n;
      if (starsBox) {
        starsBox.querySelectorAll('button[data-star]').forEach(b => {
          b.classList.toggle('on', Number(b.dataset.star) <= n);
        });
      }
      if (hint) hint.textContent = n + ' / 5';
    };
    paintStars(5);

    if (starsBox) {
      starsBox.addEventListener('click', e => {
        const b = e.target.closest('button[data-star]');
        if (b) paintStars(Number(b.dataset.star));
      });
    }

    if (openBtn) {
      openBtn.onclick = () => {
        if ($('rvStatus')) $('rvStatus').textContent = '';
        paintStars(5);
        openModal('reviewModal');
      };
    }

    if (form) {
      form.onsubmit = async e => {
        e.preventDefault();
        const btn = $('rvSendBtn'), st = $('rvStatus');
        const payload = {
          name: $('rv-name').value.trim(),
          project: $('rv-proj').value.trim(),
          rating: pickedRating,
          comment: $('rv-comment').value.trim(),
          website: $('rv-web') ? $('rv-web').value : ''
        };
        if (payload.name.length < 2 || payload.comment.length < 4) {
          st.textContent = T('يرجى كتابة الاسم وتعليق واضح', 'Please enter your name and review', '请填写姓名与评价内容');
          return;
        }
        btn.disabled = true;
        st.textContent = T('جاري النشر...', 'Publishing...', '正在发布...');
        try {
          const r = await fetch('/api/reviews', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          const j = await r.json().catch(() => ({}));
          if (!r.ok) {
            st.textContent = j.error || T('تعذر الإرسال، حاول مرة أخرى', 'Could not submit, please retry', '提交失败，请重试');
          } else {
            if (j.review && j.autoPublished !== false) {
              liveReviews = [j.review, ...liveReviews];
              if (j.stats) reviewStats = j.stats;
              renderReviews();
            }
            form.reset();
            paintStars(5);
            st.textContent = j.autoPublished === false
              ? T('شكراً لك! تم استلام تقييمك وسيظهر بعد المراجعة ✓', 'Thank you! Review received for approval ✓', '感谢评价！审核后将展示 ✓')
              : T('شكراً لك! تم نشر تقييمك على البورتفوليو فوراً ✓', 'Thank you! Your review is now live ✓', '感谢！您的评价已实时发布 ✓');
            setTimeout(() => closeModal('reviewModal'), 1100);
          }
        } catch {
          st.textContent = T('خطأ في الاتصال بالإنترنت', 'Network error', '网络错误');
        }
        btn.disabled = false;
      };
    }

    if (location.protocol.startsWith('http')) {
      fetch('/api/reviews', { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .then(j => {
          if (j && Array.isArray(j.reviews)) {
            liveReviews = j.reviews;
            if (j.stats) reviewStats = j.stats;
            renderReviews();
          }
        }).catch(() => {});
    }
  }

  initReviews();
  initLenis();
  initMagicTouches();
  initCornerLogo();
  render();
  runIntro();
  if (location.protocol.startsWith('http')) {
    fetch('/api/data', { cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then(live => {
        if (live && live.profile) {
          S.data = Object.assign(clone(DEF), live);
          render();
        }
      }).catch(() => {});
  }
}
