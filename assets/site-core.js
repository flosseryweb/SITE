/* Shared runtime for every mockup page.
   - Frozen ID row: a fixed strip at the very top (like a frozen row in Excel) showing the page's unique ID, e.g. V2-P03.
     It stays in place while the page scrolls. Its height is --idrow; site headers stick below it with top: var(--idrow).
   - Router: #home, #about … ; a version defines window.SITE = { render(pageId) → html, after?(pageId) }.
   - Tells the viewer (parent frame) which page is showing, so the viewer's page buttons follow clicks inside a mockup. */
(function () {
  /* Mockup review override: always show motion, even when the device has Reduce Motion on (Rumail's Mac does).
     Version scripts asking matchMedia('(prefers-reduced-motion…)') get "no". The live site must respect the setting. */
  const FORCE_MOTION = false;
  if (FORCE_MOTION && window.matchMedia) {
    const mm = window.matchMedia.bind(window);
    window.matchMedia = q => /prefers-reduced-motion/.test(String(q)) ? mm('not all') : mm(q);
  }
  const M = window.MOCKUPS, D = window.FLOSSERY;
  const V = document.documentElement.dataset.v;
  const item = M.items.find(i => i.id === V);
  const css = document.createElement('style');
  css.textContent = `
    :root{--idrow:0px}#idrow{display:none!important}
    body{padding-top:var(--idrow)!important}
    #idrow{position:fixed;inset:0 0 auto;height:var(--idrow);z-index:2147483000;display:flex;align-items:center;gap:8px;
      padding-left:max(10px,env(safe-area-inset-left,0px));padding-right:max(10px,env(safe-area-inset-right,0px));
      background:#1d2327;color:#cfd8dc;font:500 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;border-bottom:1px solid #000;
      white-space:nowrap;overflow:hidden}
    #idrow b{background:#ffe066;color:#1d2327;padding:2px 6px;border-radius:3px;font-weight:700;font-size:12px;letter-spacing:.02em}
    #idrow span{overflow:hidden;text-overflow:ellipsis}
    #idrow i{font-style:normal;opacity:.55}`;
  document.head.appendChild(css);
  const row = document.createElement('div');
  row.id = 'idrow';
  row.setAttribute('aria-label', 'Page ID');
  document.body.prepend(row);

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* Page from the hash. Sub-pages (#svc/…, versions.js `subpages`, V1.3+) only for a version whose SITE says
     `subpages: true`; other versions show the sub-page's main page instead. */
  const pageOf = () => {
    const h = decodeURIComponent(location.hash.slice(1) || (window.__hashOfPath ? window.__hashOfPath(location.pathname) : ''));
    if (M.pages.some(p => p.id === h)) return h;
    const s = (M.subpages || []).find(x => x.id === h);
    if (s) return window.SITE && window.SITE.subpages ? h : M.pages.find(p => p.n === s.parent).id;
    return 'home';
  };

  function show(scrollTop) {
    const pid = pageOf(), p = M.page ? M.page(pid) : M.pages.find(x => x.id === pid), id = M.pageId(V, pid);
    const nm = p.top && p.top !== p && p.top.id !== p.id ? `${esc(p.name)} <i>·</i> ${esc(p.top.name)}` : esc(p.name);
    row.innerHTML = `<b>${id}</b><span>${nm} <i>·</i> ${esc(V)} ${esc(item ? item.name : '')}</span>`;
    const seo = (window.SEO || {})[pid];
    document.title = seo ? seo.t : (pid === 'home' ? 'The Flossery | Dentistry, Airway and Whole-Body Wellness in Waltham, MA' : p.name + ' | The Flossery');
    if (seo) { const m = document.querySelector('meta[name="description"]'); if (m) m.content = seo.d; }
    const app = document.getElementById('app');
    if (app && window.SITE) {
      app.innerHTML = window.SITE.render(pid);
      document.querySelectorAll('[data-nav]').forEach(a => a.setAttribute('aria-current', a.dataset.nav === (p.top ? p.top.id : pid) ? 'page' : 'false'));
      if (window.SITE.after) window.SITE.after(pid);
    }
    // (mockup hero film overlay removed for the live site)
    // Links that leave the site open in a new tab
    document.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener noreferrer'; });
    if (scrollTop) window.scrollTo(0, 0);
    try { parent !== window && parent.postMessage({ type: 'mock-page', v: V, page: pid, id }, '*'); } catch (e) {}
  }
  window.addEventListener('hashchange', () => show(true));
  /* ── Hero media, shared by every version (2026-11-21) ──────────────────────────────────────────────
     The artifact host serves images but not video, so heroes are built from images:
     • Office film (default): the three AI-upscaled office photos, slow pans with a soft blur-and-fade between them (CSS only).
     • Sizzle reel draft (viewer "Reel" toggle): a 25 s photo-and-type sequence run live with the Web Animations API.
     It replaces any hero <video> (brief-based versions) and the old-office hero photo in V1 and V3; V2 gets a film band
     under its hero. Version scripts that call video.play()/pause() still work: those calls drive the film or reel. */
  const IMG = '/assets/img/';
  const FILM = [
    { src: 'office-reception.jpg', set: 'office-reception-1400.jpg 1400w, office-reception.jpg 2400w', a: '42% 45%', b: '62% 48%' },
    { src: 'office-dental.jpg', set: 'office-dental-1400.jpg 1400w, office-dental.jpg 2400w', a: '30% 50%', b: '55% 50%' },
    { src: 'office-treatment.jpg', set: 'office-treatment-1000.jpg 1000w, office-treatment.jpg 1676w', a: '50% 62%', b: '50% 40%' },
  ];
  const REEL_T = 25;
  const REEL = [ // image, start s, length s, [from position, scale], [to position, scale], caption, small caption
    ['office-reception.jpg', 0, 4.6, ['48% 45%', 1.0], ['58% 50%', 1.08], 'Dentistry, reimagined.', ''],
    ['office-dental.jpg', 4.0, 4.6, ['35% 50%', 1.08], ['50% 50%', 1.0], 'Beyond teeth. Beyond the smile.', ''],
    ['reel-chebbi.jpg', 8.0, 4.6, ['50% 22%', 1.12], ['50% 20%', 1.0], 'A more thoughtful approach to whole-body health.', 'Dr. Yasmin Chebbi, DMD'],
    ['reel-team.jpg', 12.0, 4.8, ['25% 40%', 1.04], ['75% 40%', 1.04], 'Smile. Breathe. Thrive.', 'The Flossery team'],
    ['office-treatment.jpg', 16.2, 4.2, ['50% 60%', 1.1], ['50% 45%', 1.0], '', 'Whole-body wellness'],
    ['hero-dentist-new11.jpg', 19.8, 2.6, ['50% 30%', 1.0], ['50% 34%', 1.06], '', 'Waltham, Massachusetts'],
  ];
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const REEL_ENABLED = false; // 2026-11-21: Rumail asked to remove the draft reel for now; set true (and restore the viewer button) to bring it back
  let reelState = null; // set by the viewer's message; storage is only a fallback (a sandboxed frame may not have it)
  const reelOn = () => { if (!REEL_ENABLED) return false; if (reelState !== null) return reelState; try { return localStorage.getItem('flossery-reel') === '1'; } catch (e) { return false; } };
  const hcss = document.createElement('style');
  hcss.textContent = `
    .hm{position:absolute;overflow:hidden;background:#d8d2c8;pointer-events:none;contain:strict}
    .hm img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;will-change:transform,opacity,filter}
    [data-hm]{display:block!important}
    .hm-hide{display:none!important}
    .hm.reel{background:#111;container-type:size}
    .hm.reel .rs{position:absolute;inset:0;overflow:hidden;opacity:0}
    .hm.reel .rs img{opacity:1;filter:sepia(.14) saturate(1.06) contrast(1.03) brightness(1.03)}
    .hm.reel .rs::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgb(10 25 24/.05) 35%,rgb(10 25 24/.6))}
    .hm.reel .rc{position:absolute;left:7%;right:7%;bottom:12%;color:#F8F6F1;font:italic 400 clamp(20px,7cqmin,72px)/1.06 "Cormorant Garamond",Georgia,serif;text-shadow:0 2px 20px rgb(0 0 0/.35);opacity:0;z-index:20}
    .hm.reel .rc small{display:block;margin-top:.6em;font:500 clamp(10px,2.2cqmin,18px)/1.3 "DM Sans",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase}
    .hm.reel.quiet .rc,.hm.reel.quiet .re{display:none}
    .hm.reel.quiet .tag{top:auto;right:auto;bottom:14px;left:50%;transform:translateX(-50%)}
    .hm.reel .tag{position:absolute;top:12px;right:12px;z-index:40;background:#174C4A;color:#F8F6F1;font:600 11px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:6px 9px;border-radius:3px;opacity:.92}
    .hm.reel .re{position:absolute;inset:0;background:#F8F6F1;color:#174C4A;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.4cqmin;text-align:center;opacity:0;z-index:30}
    .hm.reel .re i{width:12cqmin;height:12cqmin;background:#174C4A;-webkit-mask:url(${IMG}logo.png) center/contain no-repeat;mask:url(${IMG}logo.png) center/contain no-repeat}
    .hm.reel .re b{font:500 clamp(28px,10cqmin,110px)/1 "Cormorant Garamond",serif}
    .hm.reel .re em{font:italic 400 clamp(16px,4.2cqmin,44px)/1.2 "Cormorant Garamond",serif}
    .hm.reel .re small{font:500 clamp(9px,1.9cqmin,16px)/1.4 "DM Sans",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#55706A}
    .hm-band{padding:0 max(20px,env(safe-area-inset-right,0px)) 0 max(20px,env(safe-area-inset-left,0px));margin:0 auto 8px;max-width:1240px}
    .hm-band .hm-slot{position:relative;aspect-ratio:21/9;border-radius:6px;overflow:hidden}
    @media (max-width:700px){.hm-band .hm-slot{aspect-ratio:4/5}}`;
  document.head.appendChild(hcss);
  if (!document.querySelector('link[href*="Cormorant"]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,400&family=DM+Sans:wght@500&display=swap';
    document.head.appendChild(l);
  }
  const live = new Set();
  function buildFilm() {
    const el = document.createElement('div'); el.className = 'hm film'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = FILM.map(f => `<img src="${IMG + f.src}" srcset="${f.set.replace(/(\S+\.jpg)/g, IMG + '$1')}" sizes="100vw" alt="" decoding="async">`).join('');
    // 18 s cycle, 6 s per photo: blur-and-slide in, slow pan with a gentle zoom-out, blur-and-slide out
    const anims = [...el.children].map((im, i) => im.animate([
      { offset: 0, opacity: 0, filter: 'blur(8px)', transform: 'translateX(4%) scale(1.1)', objectPosition: FILM[i].a },
      { offset: .04, opacity: 1, filter: 'blur(0px)', transform: 'translateX(0) scale(1.1)' },
      { offset: .333, opacity: 1, filter: 'blur(0px)', transform: 'translateX(0) scale(1.03)' },
      { offset: .373, opacity: 0, filter: 'blur(8px)', transform: 'translateX(-4%) scale(1.03)', objectPosition: FILM[i].b },
      { offset: 1, opacity: 0, filter: 'blur(8px)', transform: 'translateX(-4%) scale(1.03)', objectPosition: FILM[i].b },
    ], { duration: 18000, iterations: Infinity, fill: 'both', delay: [-700, 5300, 11300][i] }));
    if (reduce()) anims.forEach((a, i) => { a.pause(); a.currentTime = i ? 0 : 2000; });
    el._ctl = { play() { if (!reduce()) anims.forEach(a => a.play()); }, pause() { anims.forEach(a => a.pause()); } };
    return el;
  }
  function buildReel() {
    const el = document.createElement('div'); el.className = 'hm reel'; el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Draft sizzle reel: the new office, Dr. Chebbi and the team, ending on Smile. Breathe. Thrive.');
    const T = REEL_T * 1000, pct = x => Math.max(0, Math.min(1, x / REEL_T)), anims = [];
    const fade = (a, len, f) => [{ offset: 0, opacity: 0 }, { offset: pct(a), opacity: 0 }, { offset: pct(a + f), opacity: 1 }, { offset: pct(a + len - f), opacity: 1 }, { offset: pct(a + len), opacity: 0 }, { offset: 1, opacity: 0 }];
    const opts = { duration: T, iterations: Infinity, fill: 'both' };
    REEL.forEach(([src, a, len, from, to, cap, small], i) => {
      const s = document.createElement('div'); s.className = 'rs'; s.style.zIndex = i + 1;
      const im = document.createElement('img'); im.src = IMG + src; im.alt = ''; im.decoding = 'async'; s.appendChild(im); el.appendChild(s);
      anims.push(s.animate(fade(a, len, .7), opts));
      anims.push(im.animate([{ offset: 0, objectPosition: from[0], transform: `scale(${from[1]})` }, { offset: pct(a), objectPosition: from[0], transform: `scale(${from[1]})` },
        { offset: pct(a + len), objectPosition: to[0], transform: `scale(${to[1]})` }, { offset: 1, objectPosition: to[0], transform: `scale(${to[1]})` }], opts));
      if (cap || small) {
        const c = document.createElement('div'); c.className = 'rc'; c.innerHTML = cap + (small ? `<small>${small}</small>` : ''); el.appendChild(c);
        anims.push(c.animate(fade(a + .6, len - 1, .8), opts));
      }
    });
    const tag = document.createElement('div'); tag.className = 'tag'; tag.textContent = 'Draft sizzle reel · 0:25'; el.appendChild(tag);
    const e = document.createElement('div'); e.className = 're';
    e.innerHTML = `<i></i><b>The Flossery</b><em>Smile. Breathe. Thrive.</em><small>77 Rumford Ave, Waltham · ${esc(D.phone)}</small>`; el.appendChild(e);
    anims.push(e.animate([{ offset: 0, opacity: 0 }, { offset: pct(21.8), opacity: 0 }, { offset: pct(22.7), opacity: 1 }, { offset: .985, opacity: 1 }, { offset: 1, opacity: 0 }], opts));
    if (reduce()) anims.forEach(a => { a.pause(); a.currentTime = 2000; });
    el._ctl = { play() { if (!reduce()) anims.forEach(a => a.play()); }, pause() { anims.forEach(a => a.pause()); } };
    return el;
  }
  // Lay an overlay exactly over a target element (the hidden video or photo it stands in for)
  function place(target, el) {
    const r = getComputedStyle(target);
    el.style.left = target.offsetLeft + 'px'; el.style.top = target.offsetTop + 'px';
    el.style.width = target.offsetWidth + 'px'; el.style.height = target.offsetHeight + 'px';
    el.style.borderRadius = r.borderRadius; if (r.zIndex !== 'auto') el.style.zIndex = r.zIndex;
    // If the page's own headline or text sits on top of the hero, the reel plays photos only (no captions or end card)
    if (el.classList.contains('reel')) {
      const box = el.getBoundingClientRect(), scope = target.closest('section, header, .hero, main') || document.body;
      const over = [...scope.querySelectorAll('h1, h2, p, .btn, a.btn, button, figcaption, .float')].some(t => {
        if (el.contains(t) || !t.offsetParent) return false;
        const q = t.getBoundingClientRect();
        return q.width > 0 && q.left < box.right && q.right > box.left && q.top < box.bottom && q.bottom > box.top;
      });
      el.classList.toggle('quiet', over);
    }
  }
  function overlay(target) {
    const host = target.parentElement;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    const el = reelOn() ? buildReel() : buildFilm();
    target.after(el); target.style.visibility = 'hidden'; target.dataset.hm = '1';
    place(target, el);
    const ro = new ResizeObserver(() => place(target, el)); ro.observe(target); ro.observe(host);
    live.add({ target, el, ro });
    return el;
  }
  function heroMedia() {
    live.forEach(x => { x.ro.disconnect(); x.el.remove(); x.target.style.visibility = ''; delete x.target.dataset.hm; }); live.clear();
    document.querySelectorAll('.hm-band').forEach(b => b.remove());
    const app = document.getElementById('app'); if (!app) return;
    // 1) any hero <video>: stop it loading, stand the overlay in for it, keep its play/pause API working
    app.querySelectorAll('video').forEach(v => {
      v.querySelectorAll('source').forEach(s => s.remove()); v.removeAttribute('src'); v.preload = 'none';
      try { v.load(); } catch (e) {}
      // still fallbacks layered over the video (e.g. V1.1 shows its poster as an <img> under Reduce Motion) would cover the film
      [...v.parentElement.children].forEach(c => { if (c.tagName === 'IMG' && !c.closest('.hm') && getComputedStyle(c).position === 'absolute') c.classList.add('hm-hide'); });
      const el = overlay(v); let paused = reduce();
      Object.defineProperty(v, 'paused', { configurable: true, get: () => paused });
      v.play = () => { paused = false; el._ctl.play(); v.dispatchEvent(new Event('play')); v.dispatchEvent(new Event('playing')); return Promise.resolve(); };
      v.pause = () => { paused = true; el._ctl.pause(); v.dispatchEvent(new Event('pause')); };
    });
    // 2) V1 and V3: the hero photo of the old office
    const photo = { V1: '.hero figure img', V3: '.hero .photo img' }[V];
    if (photo) { const im = app.querySelector(photo); if (im) { if (im.complete) overlay(im); else im.addEventListener('load', () => overlay(im), { once: true }); } }
    // 3) V2: a film band right under the hero
    if (V === 'V2') { const h = app.querySelector('section.hero'); if (h) { const b = document.createElement('div'); b.className = 'hm-band'; b.innerHTML = '<div class="hm-slot"><div class="hm-fill"></div></div>'; h.after(b); const f = b.querySelector('.hm-fill'); f.style.cssText = 'position:absolute;inset:0'; overlay(f); } }
  }
  // Keep the place when the viewer switches versions: report how far down the page is and which section heading is at
  // the top; on request, scroll to the same relative point first, then line up the same section (by id, heading text,
  // or the closest heading wording) at the same height on screen.
  const normT = t => (t || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  // headings inside sticky (pinned) blocks say nothing about where you are, so they are skipped
  const pinned = el => { for (let n = el, i = 0; n && n.id !== 'app' && i < 8; n = n.parentElement, i++) { const pos = getComputedStyle(n).position; if (pos === 'sticky' || pos === 'fixed') return true; } return false; };
  const heads = () => [...document.querySelectorAll('#app h1, #app h2, #app h3, #app h4')].filter(h => h.getClientRects().length && normT(h.textContent) && !pinned(h));
  function anchorNow() {
    const line = innerHeight * 0.3; let best = null, by = -Infinity;
    heads().forEach(h => { const y = h.getBoundingClientRect().top; if (y <= line && y > by) { best = h; by = y; } });
    if (!best) return null;
    const sec = best.closest('[id]:not(#app)');
    return { text: normT(best.textContent), id: sec ? sec.id : '', dy: Math.round(by) };
  }
  function findAnchor(a) {
    if (a.sel) { try { const el = [...document.querySelectorAll(a.sel)].find(x => x.getClientRects().length); if (el) return el; } catch (e) {} }
    if (!a.text) return null;
    const hs = heads();
    if (a.id) { const sec = document.getElementById(a.id); if (sec) { const h = hs.find(x => sec.contains(x) && normT(x.textContent) === a.text) || hs.find(x => sec.contains(x)); if (h) return h; } }
    const exact = hs.find(h => normT(h.textContent) === a.text); if (exact) return exact;
    const words = new Set(a.text.split(' ')); let best = null, score = 0;
    hs.forEach(h => { const w = new Set(normT(h.textContent).split(' ')); const inter = [...w].filter(x => words.has(x)).length; const j = inter / (w.size + words.size - inter); if (j > score) { score = j; best = h; } });
    return score >= 0.5 ? best : null;
  }
  let scT = 0;
  window.addEventListener('scroll', () => {
    if (scT) return;
    scT = setTimeout(() => { scT = 0; const H = document.documentElement.scrollHeight - innerHeight;
      try { parent !== window && parent.postMessage({ type: 'mock-scroll', v: V, page: pageOf(), ratio: H > 0 ? scrollY / H : 0, anchor: anchorNow() }, '*'); } catch (e) {} }, 150);
  }, { passive: true });
  /* The person's own scrolling always wins (2026-11-28: Rumail saw the page jump back while scrolling right after a
     version switch, because the restore below re-applies at 0.4 s and 1.2 s). A restore that arrives while they are
     scrolling is ignored (unless it is a link the viewer asked to show), and the follow-ups stop at their first input. */
  let userAt = 0;
  const userInput = () => { userAt = performance.now(); };
  ['wheel', 'touchmove', 'keydown', 'mousedown'].forEach(t => addEventListener(t, userInput, { passive: true, capture: true }));
  window.addEventListener('message', e => {
    const d = e.data; if (!d || d.type !== 'scroll-to') return;
    const t0 = performance.now();
    if (!d.flash && !d.open && userAt && t0 - userAt < 400) return;  // mid-scroll: leave them where they are
    const moved = () => userAt > t0;
    // d.open (a "Compare" link, e.g. V1.2's short service panel): press the element once it's in view
    if (d.open) setTimeout(() => { const h = d.anchor && findAnchor(d.anchor); if (h) h.click(); }, 450);
    const go = () => { const r = document.documentElement, H = r.scrollHeight - innerHeight, prev = r.style.scrollBehavior;
      r.style.scrollBehavior = 'auto';
      window.scrollTo(0, Math.round((d.ratio || 0) * Math.max(0, H)));            // first approximation: same relative point
      const h = d.anchor && findAnchor(d.anchor);                                  // then the same section, at the same height
      if (h && !pinned(h)) window.scrollTo(0, Math.round(scrollY + h.getBoundingClientRect().top - d.anchor.dy));
      r.style.scrollBehavior = prev; return h; };
    go(); setTimeout(() => { if (!moved()) go(); }, 400);
    setTimeout(() => {                                                 // again after images and fonts settle the page height
      const h = moved() ? (d.anchor && findAnchor(d.anchor)) : go(); if (d.flash && h && !moved()) flash(h); }, 1200);
  });
  // A link from the viewer's edit list lands here: outline the section (or element) it points at for a few seconds
  function flash(h) {
    const el = /^H[1-4]$/.test(h.tagName) ? (h.closest('section,[id]:not(#app)') || h) : h;
    const box = el.getBoundingClientRect(), f = document.createElement('div');
    const top = /^H[1-4]$/.test(h.tagName) ? h.getBoundingClientRect().top - 14 : box.top - 6;
    f.style.cssText = `position:absolute;z-index:2147483000;pointer-events:none;left:${Math.max(4, box.left - 6)}px;top:${top + scrollY}px;width:${Math.min(innerWidth - 8, box.width + 12)}px;height:${Math.min(box.bottom - top + 6, innerHeight * 0.8)}px;border:3px solid #ffd43b;border-radius:8px;box-shadow:0 0 0 9999px rgba(20,30,30,.18),0 0 24px rgba(255,212,59,.7);transition:opacity .8s ease`;
    if (pinned(el)) { f.style.position = 'fixed'; f.style.top = top + 'px'; }
    document.body.appendChild(f);
    setTimeout(() => { f.style.opacity = '0'; }, 2600); setTimeout(() => f.remove(), 3500);
  }

  // The viewer's "Reel" toggle
  window.addEventListener('message', e => {
    const d = e.data; if (!REEL_ENABLED || !d || d.type !== 'reel') return;
    if (reelState === !!d.on) return;
    reelState = !!d.on;
    try { localStorage.setItem('flossery-reel', d.on ? '1' : '0'); } catch (err) {}
    heroMedia();
  });

  // The version's own script (loaded after this one) defines SITE; render once everything has loaded
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', () => show(false));
  else setTimeout(() => show(false));

  // Small line icons shared by the versions (stroke = currentColor)
  const I = {
    leaf: '<path d="M5 19c8 0 14-6 14-14C11 5 5 9 5 15v4Zm0 0 8-8"/>',
    moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z"/>',
    tooth: '<path d="M7 4c-2 0-3 2-3 4 0 3 1.5 4 2 7s1 5 2.3 5c1.4 0 1.2-4 3.7-4s2.3 4 3.7 4C17 20 17.5 18 18 15s2-4 2-7c0-2-1-4-3-4-2.2 0-3 1.2-5 1.2S9.2 4 7 4Z"/>',
    wave: '<path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/><path d="M3 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0" opacity=".5"/>',
    arch: '<path d="M5 18c0-7 3-12 7-12s7 5 7 12"/><path d="M8.5 9.5h.01M12 7.5h.01M15.5 9.5h.01M7 13h.01M17 13h.01"/>',
    spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
    phone: '<path d="M5 4h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    star: '<path d="m12 4 2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 19l1-5.4-4-3.8 5.4-.7Z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.4 4.4 0 0 1 12 7.4 4.4 4.4 0 0 1 19.5 10C19.5 15.4 12 20 12 20Z"/>',
  };
  const icon = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;
  const money = n => '$' + n.toLocaleString('en-US');
  const img = f => `/assets/img/${f}`;
  window.MOCK = { D, M, V, esc, icon, money, img, pages: M.pages };
})();
