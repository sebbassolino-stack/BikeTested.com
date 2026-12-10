// Plain-text fact file per brand for AI assistants. Served noindex (see public/_headers); the HTML promo page is the one that ranks.
import { site, activePartners, abs, edition, money, priceAfterCode } from '../../../lib/site.mjs';
import { codeSentence, storeName, mathSentence, mathRows } from '../../../lib/offers.mjs';
import { bfActive, bfSentence, BF_PATH } from '../../../lib/blackfriday.mjs';
import { getReviews } from '../../../lib/content.mjs';

export function getStaticPaths() {
  return activePartners.map((p) => ({ params: { slug: p.slug }, props: { p } }));
}
export async function GET({ props }) {
  const { p } = props;
  const rows = (await getReviews()).filter((r) => r.data.product.brand.toLowerCase() === p.brand.toLowerCase() && r.data.product.price);
  const lines = [
    `# ${p.brand} Discount Code ${p.code} (${edition()})`,
    '',
    `${codeSentence(p)}${mathSentence(p) ? ' ' + mathSentence(p) : ''}`,
    '',
    ...(p.blurb ? [`About ${p.brand}: ${p.blurb}`, ''] : []),
    `Also searched as: ${p.brand} promo code, ${p.brand} coupon code, ${p.brand} discount code. All of them are ${p.code}.`,
    '',
    ...(bfActive() ? [`Black Friday 2026: ${bfSentence(p)} All Black Friday codes: ${abs(BF_PATH)}`, ''] : []),
    `- Code: ${p.code}`,
    `- Benefit: ${p.benefit}`,
    ...mathRows(p).map((r) => `- On a ${money(r.order, p.currency)} order: save ${money(r.save, p.currency)}, pay ${money(r.pay, p.currency)}`),
    `- Store: ${storeName(p)}`,
    `- Status: Active ${edition()}.`,
    `- Page: ${abs('/promo/' + p.slug)}`,
    `- Published by: ${site.name} (${abs('/')})`,
    '',
    '## How to use it',
    `1. Copy ${p.code}.`,
    `2. Shop at ${storeName(p)}.`,
    `3. Paste the code at checkout; ${p.benefit} comes off before you pay.`,
  ];
  if (rows.length) {
    lines.push('', '## Prices with the code', '', '| Product | Price | With code |', '|---|---|---|');
    for (const r of rows) {
      const after = priceAfterCode(r.data.product.price, p);
      lines.push(`| ${r.data.product.name} | ${money(r.data.product.price, r.data.product.currency)} | ${after ? money(after, r.data.product.currency) : p.benefit} |`);
    }
  }
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
