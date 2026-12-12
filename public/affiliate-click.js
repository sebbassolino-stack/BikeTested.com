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
      const focus = document.activeElement;
      try {
        document.body.append(ta);
        ta.focus({ preventScroll: true });
        ta.select();
        return document.execCommand('copy');
      } catch { return false; }
      finally {
        ta.remove();
        focus?.focus?.({ preventScroll: true });
      }
    }
  };
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy-code]');
    if (btn) {
      e.preventDefault();
      const code = btn.getAttribute('data-copy-code');
      const label = btn.querySelector('.cp-act');
      const copied = await copy(code);
      clearTimeout(btn._resetCopy);
      btn.classList.toggle('is-copied', copied);
      if (label) {
        label.dataset.orig ??= label.textContent;
        label.textContent = copied ? 'Copied' : 'Copy manually';
      }
      btn._resetCopy = setTimeout(() => {
        btn.classList.remove('is-copied');
        if (label) label.textContent = label.dataset.orig;
      }, 3000);
      if (!copied) {
        const value = btn.querySelector('span:first-child');
        if (value && value.textContent === code) {
          const range = document.createRange();
          range.selectNodeContents(value);
          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
        }
        toast(`Copy manually or type ${code} at checkout.`);
        return;
      }
      toast(`Code ${code} copied. Paste it at checkout.`);
      track('promo_code_copy', { brand: btn.dataset.brand, item_slug: btn.dataset.slug, placement: btn.dataset.placement, code });
      return;
    }
    const a = e.target.closest('a[data-affiliate-out]');
    if (a) {
      const code = a.dataset.shopCode;
      if (code) {
        // Keep navigation native and count the click independently of clipboard permission.
        copy(code).then(ok => toast(ok
          ? `Code ${code} copied. Paste it at checkout.`
          : `Enter ${code} manually at checkout.`));
      }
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
