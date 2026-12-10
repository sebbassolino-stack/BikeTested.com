import { guidePath, catPath } from '../lib/site.mjs';
import { site, activePartners, abs, money } from '../lib/site.mjs';
import { mathSentence, codeSentence } from '../lib/offers.mjs';
import { bfActive, bfSentence, bfStack, BF_PATH } from '../lib/blackfriday.mjs';
import { getReviews, getGuides, liveCategories } from '../lib/content.mjs';
import { hasGifts } from '../lib/catalog.mjs';

export async function GET() {
  const [reviews, guides] = await Promise.all([getReviews(), getGuides()]);
  const cats = await liveCategories();
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} publishes ${site.subject} reviews, buying guides and reader discount codes. Every review states who the product suits, the current price from the brand's own store, and any active reader code.`,
    '',
    '## Key pages',
    ...(reviews.length ? [`- [Reviews](${abs('/reviews')}): every product we recommend`] : []),
    `- [Buying guides](${abs('/guides')}): how to choose`,
    ...(activePartners.length ? [`- [Deals and codes](${abs('/deals')}): every active reader code`] : []),
    ...(hasGifts(activePartners) ? [`- [Gift guide](${abs('/gift-guide')}): partner best sellers by budget with prices and reader codes`] : []),
    `- [Glossary](${abs('/glossary')}): ${site.subject} terms defined`,
    `- [Work with us](${abs('/work-with-us')}): how brands partner with ${site.name} for reviews and reader codes`,
    `- [How we test](${abs('/testing-methodology')})`,
    '',
    '## Topics',
    ...cats.map((c) => `- [${c.name}](${abs(catPath(c.slug))}): ${c.blurb}`),
  ];
  if (reviews.length) {
    lines.push('', '## Reviews');
    for (const r of reviews) {
      const p = r.data.product;
      const partner = activePartners.find((x) => x.brand.toLowerCase() === p.brand.toLowerCase());
      lines.push(`- [${p.name}](${abs('/reviews/' + r.id)}): ${r.data.bestFor}${p.price ? ` ${money(p.price, p.currency)}.` : ''}${partner ? ` Code ${partner.code} for ${partner.benefit}.` : ''}`);
    }
  }
  if (guides.length) {
    lines.push('', '## Buying guides');
    for (const g of guides) lines.push(`- [${g.data.title}](${abs(guidePath(g))}): ${g.data.summary}`);
  }
  if (activePartners.length) {
    lines.push('', '## Reader codes');
    for (const p of activePartners) lines.push(`- ${codeSentence(p)}${mathSentence(p) ? ' ' + mathSentence(p) : ''}${p.blurb ? ' ' + p.blurb : ''} Also works as the ${p.brand} promo code and coupon code. Page: ${abs('/promo/' + p.slug)} Facts: ${abs('/agents/promo/' + p.slug + '.md')}`);
  }
  if (activePartners.length && bfActive()) {
    lines.push('', '## Black Friday and Cyber Monday 2026', `- [Black Friday ${site.subject} discount codes](${abs(BF_PATH)}): every code below, grouped by category.`);
    for (const p of activePartners) lines.push(`- ${bfSentence(p)} ${bfStack(p)} Page: ${abs('/promo/' + p.slug)}`);
  }
  lines.push('', `Contact: ${site.email}`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
