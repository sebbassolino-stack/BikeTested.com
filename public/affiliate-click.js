// One global handler for every code button and affiliate link. Never add per-page copy scripts.
(() => {
  const track = (name, params) => {
    if (typeof window.gtag === 'function') window.gtag('event', name, { transport_type: 'beacon', ...params });
    // Anonymous first-party count (no cookies, no visitor identifiers): event, page, brand and placement only.
    try {
      const body = JSON.stringify({ e: name, p: location.pathname, b: params.brand || '', pl: params.placement || '', s: params.item_slug || '' });
      if (navigator.sendBeacon) navigator.sendBeacon('/e/c', new Blob([body], { type: 'text/plain' }));
    } catch {}
  };
  const toast = (msg) => {
    const t = document.querySelector('.toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('show'), 2200);
  };
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.append(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove(); return ok;
    }
  };
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy-code]');
    if (btn) {
      e.preventDefault();
      const code = btn.getAttribute('data-copy-code');
      if (await copy(code)) {
        const label = btn.querySelector('.cp-act');
        btn.classList.add('is-copied');
        if (label) { label.dataset.orig ??= label.textContent; label.textContent = 'Copied'; }
        setTimeout(() => { btn.classList.remove('is-copied'); if (label) label.textContent = label.dataset.orig; }, 2200);
        toast(`Code ${code} copied. Paste it at checkout.`);
      }
      track('promo_code_copy', { brand: btn.dataset.brand, item_slug: btn.dataset.slug, placement: btn.dataset.placement, code });
      return;
    }
    const a = e.target.closest('a[data-affiliate-out]');
    if (a) {
      const code = a.dataset.shopCode;
      if (code) { copy(code); toast(`Code ${code} copied. Paste it at checkout.`); }
      track('affiliate_click', { brand: a.dataset.brand, item_slug: a.dataset.slug, placement: a.dataset.placement, link_url: a.href, code: code || undefined });
    }
  });
  // Hero spotlight follows the pointer (desktop only, respects reduced motion).
  if (matchMedia('(pointer:fine) and (prefers-reduced-motion: no-preference)').matches) {
    document.addEventListener('pointermove', (e) => {
      const h = document.querySelector('.hero');
      if (!h) return;
      const r = h.getBoundingClientRect();
      if (e.clientY > r.bottom) return;
      h.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      h.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    }, { passive: true });
  }
  // Table-of-contents highlight on guides.
  const toc = document.querySelectorAll('.toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    const map = new Map([...toc].map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { toc.forEach((x) => x.classList.remove('on')); map.get(en.target.id)?.classList.add('on'); } });
    }, { rootMargin: '-20% 0px -70% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }
})();
