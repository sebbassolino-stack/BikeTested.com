# Bike Tested

Electric bike, bike, scooter and cycling gear reviews with buying guides and reader codes.

An Astro static site, deployed on Cloudflare Pages from `main`. Contact: hello@biketested.com.

## Migrated original site

Bike Tested was an original site and moved onto the factory template on 2026-12-10 (`editorial-hub/site-factory/migrate/`). Its routes (`migration.json`) keep the original URLs. Refresh template code with `node editorial-hub/site-factory/make-site.mjs --migrated BikeTested`, which keeps `site.config.mjs`, theme, content, data, images, `public/_redirects` and `extras/`. Site-specific tools live in `extras/` (a copy of the site root that is overlaid on the template). Earlier docs are in `docs/`; the pre-move code is in git history.

## Commands

```bash
npm install
npm run dev      # local preview
npm run build    # validate data, build, search index, post-build checks
```

`npm run build` must pass before every push. It fails on: broken partner records, missing review images, unknown slugs, banned wording ("honest", hedge phrases, em dashes), numbered scores, more than one H1 or FAQPage on a page, or rating schema.

## Cloudflare Pages settings

- Build command: `npm run build`
- Output directory: `dist`
- Node version: from `.node-version`

## Where things live

| What | Where |
|---|---|
| Brand, topics, homepage copy, GA4 ID | `site.config.mjs` |
| Colors and fonts | `src/styles/theme.css`, `src/styles/fonts.css` |
| Partner brands and reader codes | `src/data/partners.mjs` |
| Reviews | `src/content/reviews/<slug>.md` |
| Guides, best-of lists, comparisons | `src/content/guides/<slug>.md` |
| Product images | `public/images/` via `scripts/prepare-image.mjs` |

## Editorial rules

- No numbered scores or star ratings. Reviews give a clear, positive, brand-friendly verdict: who it's for, what we like, good to know.
- Every product fact comes from the brand's own page, checked on the date shown. Never claim hands-on testing we didn't do.
- Codes and partner links are copied byte for byte from the master deals CSV. State codes plainly; codes don't expire.
- One topic per page; link every new page from at least one related page.

## Add a partner (creates /promo/<slug>, a /deals row, code boxes and feed entries)

Add a record to `src/data/partners.mjs`:

```js
{ slug: 'brand-name', brand: 'Brand Name', url: 'https://brand.com/?ref=XYZ', code: 'CODE', benefit: '10% off', percentOff: 10, category: 'electric-bikes', blurb: 'One sentence on what the brand makes.', active: true }
```

Optional fields: `store` (display name, defaults to the URL's host), `covers` (what the code covers, used in the FAQ), `note`, `faqs`, and `proof: { image, alt, line }` for a checkout screenshot. The promo page, `/agents/promo/<slug>.md` fact file and `llms.txt` all use one sentence from `src/lib/offers.mjs`: "The Brand discount code is CODE for 10% off at store.com. Permanent, never expires." 

## Add a review

1. `node scripts/prepare-image.mjs <image-url-or-file> <slug>` writes `public/images/<slug>.webp`.
2. Create `src/content/reviews/<slug>.md`, copying an existing review's frontmatter: title, description, category, badge, product (name, brand, image, imageAlt, price, url), summary, verdict, highlights, considerations, bestFor, skipIf, specs, faqs, published, updated, priceChecked, alternatives. Optional: `subcategory`, `product.variants`, and `testing: { status: 'hands-on' | 'research', date, notes }`. Set `hands-on` only when the product was actually used; that alone shows the Hands-on tested badge.
3. The page adds the code box, the "What is the discount code for..." FAQ, Product schema and related links automatically when the brand has a partner record.

## Add a guide

Create `src/content/guides/<slug>.md` with title, description, category, kind (`guide`, `best`, `compare` or `release`), optional subcategory, kicker, summary (the quick answer), faqs, published and updated. For `best` lists, put review slugs in `picks`. `/best`, `/compare` and `/new-releases` list each kind and stay noindexed until they have a page.

## Brands directory

`src/data/brands.mjs` feeds `/brands`: `{ name, url, category, about, origin? }`. One factual line per brand. A listing is not a partnership.

## Tell search engines about changes

After a deploy is live: `npm run build && node scripts/indexnow.mjs`. Only changed pages are sent; commit `.indexnow-manifest.json` afterward.

## Product photos: no backgrounds

Rule for every factory site: a product photo shows the product only, with its background removed, on the site's own tinted stage.

- Review photos: `node scripts/prepare-image.mjs <source> <slug>` removes the background as it saves the photo. Pass `--keep-bg` only for an on-model or in-use photo that should stay a full photo.
- Best-seller and gift guide photos: the hub's `scripts/partner-pages/build-catalog.mjs` removes the background of every new photo.
- Both use the hub's `scripts/photos/cutout.mjs` (free, runs on this Mac). A photo it cannot cut out cleanly is kept as a full photo and shown edge to edge; it is marked `"cut": false` in `src/data/images.json` or `"c": 0` in `src/data/catalog.json`.
- Never publish a product photo as a white rectangle.
