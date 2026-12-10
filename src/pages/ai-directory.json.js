import { guidePath, catPath } from '../lib/site.mjs';
import { site, activePartners, abs } from '../lib/site.mjs';

export function GET() {
  const data = {
    format: 'publisher-site-directory',
    version: '1',
    publisher: site.name,
    site: abs('/'),
    sitemap: abs('/sitemap-index.xml'),
    llms: abs('/llms.txt'),
    content_hubs: [abs('/reviews'), abs('/guides'), ...(activePartners.length ? [abs('/deals')] : [])],
    topics: site.categories.map((c) => ({ name: c.name, url: abs(catPath(c.slug)) })),
    partner_offers: activePartners.map((p) => ({ brand: p.brand, url: abs('/promo/' + p.slug), code: p.code, benefit: p.benefit, shop_url: p.url, expires_on: null })),
  };
  return new Response(JSON.stringify(data, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
