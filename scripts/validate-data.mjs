// Fails the build on broken data: partner records, review images, cross-links and banned wording.
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import site from '../site.config.mjs';
import { partners } from '../src/data/partners.mjs';

const errors = [];
const root = path.resolve(import.meta.dirname, '..');
const cats = new Set(site.categories.map((c) => c.slug));
const BANNED = /\b(honest(ly)?|not tested|unverified|cart test|partner-reported|confirm at checkout|starting points|no end date)\b|—/i;

const slugs = new Set();
for (const p of partners) {
  if (p.linkOnly && p.code) errors.push(`partner ${p.brand} is linkOnly but has a code`);
  for (const k of p.linkOnly ? ['slug', 'brand', 'url', 'category'] : ['slug', 'brand', 'url', 'code', 'benefit', 'category']) if (!p[k]) errors.push(`partner ${p.brand ?? '?'} missing ${k}`);
  if (slugs.has(p.slug)) errors.push(`duplicate partner slug ${p.slug}`);
  slugs.add(p.slug);
  if (p.category && !cats.has(p.category)) errors.push(`partner ${p.brand} has unknown category ${p.category}`);
  try { new URL(p.url); } catch { errors.push(`partner ${p.brand} url is not a URL`); }
}

const read = (dir) => {
  const d = path.join(root, 'src/content', dir);
  return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.md')).map((f) => {
    const raw = fs.readFileSync(path.join(d, f), 'utf8');
    const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    return { id: f.replace(/\.md$/, ''), file: `${dir}/${f}`, data: m ? YAML.parse(m[1]) : {}, body: m ? m[2] : raw, raw };
  }) : [];
};
const reviews = read('reviews');
const guides = read('guides');
const reviewIds = new Set(reviews.map((r) => r.id));
const images = JSON.parse(fs.readFileSync(path.join(root, 'src/data/images.json'), 'utf8'));

for (const r of reviews) {
  const img = r.data.product?.image;
  if (img && !fs.existsSync(path.join(root, 'public', img))) errors.push(`${r.file}: image ${img} missing from public/`);
  if (img && !images[img]) errors.push(`${r.file}: image ${img} not in images.json (run scripts/prepare-image.mjs)`);
  for (const a of r.data.alternatives ?? []) if (!reviewIds.has(a)) errors.push(`${r.file}: alternative ${a} is not a review`);
  if (/\b\d+(\.\d+)?\s*\/\s*10\b|\bscore\b/i.test(r.raw)) errors.push(`${r.file}: numbered scores are not used on this site`);
}
for (const g of guides) for (const p of g.data.picks ?? []) if (!reviewIds.has(p)) errors.push(`${g.file}: pick ${p} is not a review`);
for (const e of [...reviews, ...guides]) {
  const pub = e.data.published && new Date(e.data.published), upd = e.data.updated && new Date(e.data.updated);
  if (pub && upd && pub > upd) errors.push(`${e.file}: published date is later than updated date`);
}
for (const e of [...reviews, ...guides]) {
  const hit = e.raw.match(BANNED);
  if (hit) errors.push(`${e.file}: banned wording "${hit[0]}"`);
}

if (errors.length) {
  console.error('Data validation failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`Data OK: ${partners.length} partners, ${reviews.length} reviews, ${guides.length} guides.`);
