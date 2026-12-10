// Post-build checks on dist/: one H1, canonical, one FAQPage at most, no rating schema, codes render where promised.
import fs from 'node:fs';
import path from 'node:path';
import { partners } from '../src/data/partners.mjs';

const dist = path.resolve(import.meta.dirname, '../dist');
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) { if (!['pagefind', '_astro'].includes(e.name)) walk(p); } else if (e.name.endsWith('.html')) files.push(p);
});
walk(dist);
const errors = [];
for (const f of files) {
  const rel = '/' + path.relative(dist, f);
  const html = fs.readFileSync(f, 'utf8');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${rel}: ${h1} H1 tags`);
  if (!/<link rel="canonical" href="https:\/\//.test(html)) errors.push(`${rel}: missing canonical`);
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('');
  if ((ld.match(/"FAQPage"/g) || []).length > 1) errors.push(`${rel}: more than one FAQPage`);
  if (/ratingValue|aggregateRating|reviewRating/.test(ld)) errors.push(`${rel}: rating schema is not used on this site`);
  if (rel.startsWith('/reviews/') && rel !== '/reviews.html') {
    if (!/"Product"/.test(ld) && /\$\d/.test(html.replace(/<a class="(?:card|pf-card|pf-guide|o-kit|o-chapter)[^"]*"[\s\S]*?<\/a>/g, ''))) errors.push(`${rel}: price shown but no Product schema`);
  }
  if (rel.startsWith('/promo/')) {
    const p = partners.find((x) => rel === `/promo/${x.slug}.html`);
    if (p && !p.linkOnly && !html.includes(`data-copy-code="${p.code}"`)) errors.push(`${rel}: code ${p.code} does not render`);
    if (p && !html.includes(p.url.replace(/&/g, '&amp;'))) errors.push(`${rel}: partner link does not render byte-identical`);
  }
}
if (errors.length) { console.error('Build check failed:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`Build check OK: ${files.length} pages.`);
