// One wording source for code facts, shared by promo pages, FAQs, llms.txt and fact files so they never drift.
import { money } from './site.mjs';

export const storeName = (p) => p.store ?? new URL(p.url).hostname.replace(/^www\./, '');

/** "The Brand discount code is CODE for 10% off at store.com." */
export const codeSentence = (p) => `${/^the\s/i.test(p.brand) ? p.brand : `The ${p.brand}`} discount code is ${p.code} for ${p.benefit} at ${storeName(p)}.`;

/** What the code takes off: { pct } for percentage codes, { amt } for fixed-dollar codes, null when no amount is stated. */
export const codeValue = (p) => {
  if (p.percentOff) return { pct: p.percentOff };
  if (p.amountOff) return { amt: p.amountOff };
  const pct = String(p.benefit ?? '').match(/(\d+(?:\.\d+)?)\s*%/);
  if (pct) return { pct: Number(pct[1]) };
  const amt = String(p.benefit ?? '').match(/\$\s?(\d+(?:\.\d+)?)/);
  if (amt) return { amt: Number(amt[1]) };
  return null;
};

const round2 = (n) => Math.round(n * 100) / 100;

/** Saving and price paid on one order total, or null when the code states no amount or the order is under the minimum. */
export const orderMath = (p, order) => {
  const v = codeValue(p);
  if (!v || (p.minSpend && order < p.minSpend)) return null;
  const save = v.pct ? round2((order * v.pct) / 100) : Math.min(v.amt, order);
  return { order, save, pay: round2(order - save) };
};

/** Three round order totals that clear any minimum spend: $50, $100, $200 by default. */
export const mathOrders = (p) => {
  const base = [50, 100, 200];
  if (!p.minSpend || p.minSpend <= 50) return base;
  const m = Math.ceil(p.minSpend / 50) * 50;
  return [m, m * 2, m * 4];
};

/** The worked example under the code: "On a $100 order, CODE saves $15 and you pay $85." */
export const mathSentence = (p, currency = p.currency ?? 'USD') => {
  const orders = mathOrders(p);
  const r = orderMath(p, orders.includes(100) ? 100 : orders[0]);
  if (!r) return '';
  return `On a ${money(r.order, currency)} order, ${p.code} saves ${money(r.save, currency)} and you pay ${money(r.pay, currency)}.`;
};

/** Rows for the saving table: [{ order, save, pay }]. Empty when the code states no amount. */
export const mathRows = (p) => mathOrders(p).map((o) => orderMath(p, o)).filter(Boolean);
