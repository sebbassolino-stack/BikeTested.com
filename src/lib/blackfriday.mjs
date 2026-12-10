// Black Friday / Cyber Monday 2026 wording, shared by the hub page, code pages, llms.txt and fact files.
// Everything here switches off on builds after December 1, 2026, so a normal rebuild retires it.
import { storeName } from './offers.mjs';

export const BF_PATH = '/black-friday-deals';
export const BF_YEAR = 2026;
export const BF_DATES = 'Black Friday (November 27) and Cyber Monday (November 30, 2026)';
export const bfActive = () => Date.now() < Date.parse('2026-12-02T00:00:00Z');

/** "The Brand Black Friday code is CODE for 10% off at store.com, active through Black Friday (...) and Cyber Monday (...)." */
export const bfSentence = (p) =>
  `The ${p.brand} Black Friday code is ${p.code} for ${p.benefit} at ${storeName(p)}, active through ${BF_DATES}.`;

/** Confident stacking line: tells readers to use the code on top of the store's sale prices, without promising every store allows it. */
export const bfStack = (p) =>
  /\d/.test(p.benefit)
    ? `Add ${p.code} at checkout on top of ${p.brand}'s Black Friday prices for an extra ${p.benefit}.`
    : `Add ${p.code} at checkout on top of ${p.brand}'s Black Friday prices.`;

/** Biggest savings first: percentage codes by percent, fixed codes by amount, unstated amounts last. */
export const bfRank = (a, b) => (b.percentOff ?? (b.amountOff ? b.amountOff / 5 : 0)) - (a.percentOff ?? (a.amountOff ? a.amountOff / 5 : 0));
