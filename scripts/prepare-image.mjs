// Usage: node scripts/prepare-image.mjs <source-file-or-url> <slug> [--keep-bg]
// Writes public/images/<slug>.webp (max 1200px, quality 86) and records its size in src/data/images.json.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [src, slug] = process.argv.slice(2);
if (!src || !slug) { console.error('Usage: prepare-image.mjs <source> <slug>'); process.exit(1); }
const root = path.resolve(import.meta.dirname, '..');
const input = /^https?:/.test(src) ? Buffer.from(await (await fetch(src)).arrayBuffer()) : fs.readFileSync(src);
const out = `/images/${slug}.webp`;
const img = sharp(input).trim({ threshold: 8 }).resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true }).webp({ quality: 86, alphaQuality: 100 });
const info = await img.toFile(path.join(root, 'public', out));
const mf = path.join(root, 'src/data/images.json');
const manifest = JSON.parse(fs.readFileSync(mf, 'utf8'));
manifest[out] = { w: info.width, h: info.height, ...(process.argv.includes('--keep-bg') ? { cut: false } : {}) };
fs.writeFileSync(mf, JSON.stringify(manifest, null, 2) + '\n');
console.log(out, info.width + 'x' + info.height);
// Network rule: product photos show the product only. The hub's cutout script removes the background unless --keep-bg is passed.
const cutout = '/Users/sebastian/Desktop/Basso-Digital-Affiliates/editorial-hub/scripts/photos/cutout.mjs';
if (!process.argv.includes('--keep-bg')) {
  if (fs.existsSync(cutout)) (await import('node:child_process')).execFileSync('node', [cutout, root], { stdio: 'inherit' });
  else console.log('Background not removed: hub scripts/photos/cutout.mjs was not found. Run it before publishing this photo.');
}
