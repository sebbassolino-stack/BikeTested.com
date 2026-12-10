import { activePartners, abs } from '../lib/site.mjs';
export function GET() {
  const offers = activePartners.map((p) => ({ brand: p.brand, code: p.code, benefit: p.benefit, page: abs('/promo/' + p.slug), shop_url: p.url }));
  return new Response(JSON.stringify({ offers }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
