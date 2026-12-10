import { guidePath, catPath } from '../lib/site.mjs';
import { site, abs } from '../lib/site.mjs';
import { getGuides, getReviews } from '../lib/content.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export async function GET() {
  const items = [
    ...(await getGuides()).map((g) => ({ title: g.data.title, link: abs(guidePath(g)), desc: g.data.description, date: g.data.updated })),
    ...(await getReviews()).map((r) => ({ title: r.data.title, link: abs('/reviews/' + r.id), desc: r.data.description, date: r.data.updated })),
  ].sort((a, b) => +b.date - +a.date);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${esc(site.name)}</title><link>${abs('/')}</link><description>${esc(site.description)}</description><language>en-us</language>
${items.map((i) => `<item><title>${esc(i.title)}</title><link>${i.link}</link><guid>${i.link}</guid><description>${esc(i.desc)}</description><pubDate>${new Date(i.date).toUTCString()}</pubDate></item>`).join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
