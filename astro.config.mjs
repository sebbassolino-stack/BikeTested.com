import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import site from './site.config.mjs';
import { partners } from './src/data/partners.mjs';
import { brands } from './src/data/brands.mjs';
import { glossary } from './src/data/glossary.mjs';

// Real lastmod dates for the sitemap, read from each page's "updated" frontmatter.
const lastmod = new Map();
for (const [dir, base] of [['src/content/guides', '/guides/'], ['src/content/reviews', '/reviews/']]) {
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const m = fs.readFileSync(`${dir}/${f}`, 'utf8').match(/^updated:\s*["']?([\d-]+)/m);
    if (m) lastmod.set(base + f.replace(/\.md$/, ''), m[1]);
  }
}
const newest = [...lastmod.values()].sort().at(-1);
// Keep noindex pages out of the sitemap until they have content.
const hasReviews = [...lastmod.keys()].some((k) => k.startsWith('/reviews/'));
const kinds = new Set();
const usedCats = new Set();
for (const dir of ['src/content/guides', 'src/content/reviews']) if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const raw = fs.readFileSync(`${dir}/${f}`, 'utf8');
  if (dir.endsWith('guides')) { const m = raw.match(/^kind:\s*["']?(\w+)/m); kinds.add(m ? m[1] : 'guide'); }
  const c = raw.match(/^category:\s*["']?([\w-]+)/m); if (c) usedCats.add(c[1]);
}
// The gift guide stays out of the sitemap until the partner catalog has products.
const catalogFile = 'src/data/catalog.json';
const catalogBrands = fs.existsSync(catalogFile) ? JSON.parse(fs.readFileSync(catalogFile, 'utf8')).brands ?? {} : {};
const giftBrands = partners.filter((p) => p.active !== false && catalogBrands[p.slug]?.products?.length).length;
const skip = new Set(['/search', '/404', ...(giftBrands ? [] : ['/gift-guide']), ...(hasReviews ? [] : ['/reviews']), ...(partners.some((p) => p.active !== false) ? [] : ['/deals']), ...(partners.some((p) => p.active !== false && !p.linkOnly) ? [] : ['/black-friday-deals']),
  ...(kinds.has('best') ? [] : ['/best']), ...(kinds.has('compare') ? [] : ['/compare']), ...(kinds.has('release') ? [] : ['/new-releases']), ...(brands.length ? [] : ['/brands']), ...(glossary.length ? [] : ['/glossary']),
  // Categories with no pages yet render noindex, so they stay out of the sitemap too.
  ...site.categories.filter((c) => !usedCats.has(c.slug)).map((c) => `${site.routes?.categoryBase ?? '/category'}/${c.slug}`)]);

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (url) => !skip.has(new URL(url).pathname),
      serialize: (item) => {
        const p = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        const d = lastmod.get(p) ?? newest;
        return d ? { ...item, lastmod: new Date(d).toISOString() } : item;
      },
    }),
  ],
});
