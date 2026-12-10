// Tell IndexNow (Bing, Yandex and others) about pages that changed since the last submission.
// Run after a deploy is live:  npm run build && node scripts/indexnow.mjs   (add --all to send every URL)
// Each page's HTML is normalized (asset hashes and style ids stripped) and hashed; only new or changed
// pages are sent. Hashes are kept in .indexnow-manifest.json, which is committed with the site.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import site from '../site.config.mjs';

if (!site.indexNowKey) { console.error('No indexNowKey in site.config.mjs'); process.exit(1); }
const all = process.argv.includes('--all');
const dry = process.argv.includes('--dry-run');
const MANIFEST = '.indexnow-manifest.json';
if (!fs.existsSync('dist/sitemap-0.xml')) { console.error('Build first: npm run build'); process.exit(1); }

const urls = [...fs.readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const fileFor = (u) => {
  const p = new URL(u).pathname;
  return p === '/' ? 'dist/index.html' : `dist${p}.html`;
};
const normalize = (html) => html
  .replace(/\/_astro\/([\w.-]+?)\.[\w-]{8}\.(css|js|webp|avif|png|jpg|svg|woff2?)/g, '/_astro/$1.$2')
  .replace(/\s?data-astro-cid-[\w]+(="[^"]*")?/g, '')
  .replace(/astro-[a-z0-9]{8}/g, '')
  .replace(/\s+/g, ' ');
const old = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const next = {};
const changed = [];
for (const u of urls) {
  const f = fileFor(u);
  if (!fs.existsSync(f)) continue;
  const h = crypto.createHash('sha256').update(normalize(fs.readFileSync(f, 'utf8'))).digest('hex').slice(0, 16);
  next[new URL(u).pathname] = h;
  if (all || old[new URL(u).pathname] !== h) changed.push(u);
}
if (!changed.length) { console.log('IndexNow: nothing changed'); process.exit(0); }
if (dry) { console.log(changed.join('\n')); process.exit(0); }
const host = new URL(site.url).host;
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: site.indexNowKey, keyLocation: `${site.url}/${site.indexNowKey}.txt`, urlList: changed }),
});
console.log(`IndexNow: ${res.status} for ${changed.length} changed URLs`);
if (res.ok) fs.writeFileSync(MANIFEST, JSON.stringify(next, null, 1) + '\n');
