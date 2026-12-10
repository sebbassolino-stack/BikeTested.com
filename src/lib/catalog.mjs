// Partner best sellers with prices, read from src/data/catalog.json. That file is written by the hub's
// scripts/partner-pages/build-catalog.mjs from each brand's own store, so prices refresh without editing pages.
import data from '../data/catalog.json';
import { codeValue } from './offers.mjs';

export const catalogUpdated = data.updated ?? null;
export const catalogFor = (slug) => data.brands?.[slug] ?? null;

/** Price after the reader code, or null when the code states no amount. */
export const codePrice = (price, p) => {
  if (p?.minSpend && price && price < p.minSpend) return null;
  const v = codeValue(p);
  if (!v || !price) return null;
  if (v.pct) return Math.round(price * (100 - v.pct)) / 100;
  return price > v.amt * 2 ? Math.round((price - v.amt) * 100) / 100 : null;
};

const strength = (p) => codeValue(p)?.pct ?? 0;

/** Flat gift list: the top `per` best sellers of every active partner, strongest codes first. */
export const giftList = (partners, per = 4) =>
  [...partners]
    .sort((a, b) => strength(b) - strength(a))
    .flatMap((p) => {
      const c = catalogFor(p.slug);
      return (c?.products ?? []).slice(0, per).map((x) => ({ name: x.n, price: x.p, max: x.m ?? x.p, currency: c.currency ?? p.currency ?? 'USD', after: codePrice(x.p, p), img: x.i ?? null, full: x.c === 0, partner: p }));
    });

export const hasGifts = (partners) => partners.some((p) => catalogFor(p.slug)?.products?.length);
