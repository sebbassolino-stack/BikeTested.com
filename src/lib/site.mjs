import site from '../../site.config.mjs';
import { partners } from '../data/partners.mjs';

export { site, partners };
export const activePartners = partners.filter((p) => p.active !== false && !p.linkOnly);
// Link-only partners: no reader code, a shopping link (sometimes with a saving applied by the link). Own /promo pages and /deals cards.
export const linkPartners = partners.filter((p) => p.active !== false && p.linkOnly);
export const abs = (path = '/') => new URL(path, site.url).href.replace(/\/$/, '') || site.url;
export const categoryBySlug = (slug) => site.categories.find((c) => c.slug === slug);
export const partnerForBrand = (brand) =>
  activePartners.find((p) => p.brand.toLowerCase() === String(brand).toLowerCase()) ??
  activePartners.find((p) => (p.brands ?? []).some((b) => b.toLowerCase() === String(brand).toLowerCase()));

const fmt = (currency, cents) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: cents ? 2 : 0,
  });
// Whole prices print as $199; anything with cents prints both digits ($179.10).
export const money = (value, currency = 'USD') => (value == null ? '' : fmt(currency, !Number.isInteger(value)).format(value));

/** Price after a percentage reader code, when the partner states one. */
export const priceAfterCode = (price, partner) =>
  price && partner?.percentOff && !(partner.minSpend && price < partner.minSpend) ? Math.round(price * (100 - partner.percentOff)) / 100 : null;

export const longDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** "November 2026" at build time, so promo titles never go stale. */
export const edition = () =>
  new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const trim = (text, max = 158) => {
  const t = String(text).replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…';
};

// Route helpers (migration addition). Factory sites without site.routes keep /guides/<slug> and /category/<slug>.
const ROUTES = site.routes ?? {};
export const KIND_DIRS = { guide: '/guides', release: '/guides', ...(ROUTES.kindDirs ?? {}) };
export const guidePath = (g) => `${KIND_DIRS[g.data?.kind ?? g.kind] ?? '/guides'}/${g.id}`;
export const catPath = (slug) => `${ROUTES.categoryBase ?? '/category'}/${slug}`;
export const brandSlug = (name) => String(name).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
