import { money, partnerForBrand } from './site.mjs';
import { codeValue, orderMath, storeName } from './offers.mjs';

const monthLabel = new Intl.DateTimeFormat('en-US', {
  month: 'long', year: 'numeric', timeZone: 'UTC',
});

function productPrice(partner, review) {
  const product = review?.product;
  if (!product?.price || !review.priceChecked || partner.applyCodeToProductPrices === false) return '';
  if (partner.covers && partner.applyCodeToProductPrices !== true) return '';
  if (product.compareAt > product.price && partner.saleStackingConfirmed !== true) return '';
  const currency = product.currency ?? 'USD';
  if (codeValue(partner)?.amt && currency !== (partner.currency ?? 'USD')) return '';
  if (!product.url) return '';
  try {
    const productHost = new URL(product.url).hostname.replace(/^www\./, '');
    if (product.url !== partner.url && productHost !== storeName(partner)) return '';
  } catch {
    return '';
  }
  const math = orderMath(partner, product.price);
  if (!math?.save) return '';
  return `Applied to the recorded price, ${partner.code} takes ${product.name} from ${money(product.price, currency)} to ${money(math.pay, currency)} before tax and shipping.`;
}

export function discountAnswer(partner, { review, subject } = {}) {
  if (!partner?.code || partner.active === false || partner.linkOnly) return null;
  const name = subject ?? review?.product?.name ?? partner.brand;
  const best = partner.highestDiscountConfirmed === true;
  const label = best ? 'Best discount code' : 'Discount code';
  const saving = partner.benefit ? ` for ${partner.benefit}` : '';
  const verifiedOn = partner.codeVerifiedOn ? new Date(partner.codeVerifiedOn) : null;
  const validDate = verifiedOn && Number.isFinite(verifiedOn.getTime()) && verifiedOn <= new Date();
  const text = [
    review?.product?.name
      ? `For ${review.product.name}, use ${partner.code}${saving} at ${storeName(partner)} checkout.`
      : `Use ${partner.code}${saving} at ${storeName(partner)} checkout.`,
    productPrice(partner, review),
    partner.covers || (partner.minSpend ? `Minimum order: ${money(partner.minSpend, partner.currency)}.` : ''),
    best && `This is the highest discount available with a code${partner.partnerTier ? ` through our ${partner.partnerTier} partner tier` : ''}.`,
    partner.permanent === true && 'This is a permanent partner code.',
    validDate && `Code last checked in ${monthLabel.format(verifiedOn)}.`,
  ].filter(Boolean).join(' ');
  return {
    brand: partner.brand, label, name, code: partner.code, text,
    href: `/promo/${partner.slug}`,
    q: `What is the ${best ? 'best ' : ''}${name} discount code?`,
    a: text,
  };
}

const key = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function discountFaqs(faqs, answers) {
  const entries = answers.filter(Boolean);
  if (!entries.length) return faqs;
  const isDuplicate = ({ q }) => {
    const question = key(q);
    if (!/\b(?:code|coupon|voucher)\b/.test(question) ||
        !/^(?:what (?:is|s|code)|which|is there|do you have|does .+ have)\b/.test(question) ||
        /\b(?:stack|expire|work|valid|save|saving|combine|checkout|order)\b/.test(question)) return false;
    return entries.some(({ brand, name }) => [brand, name].some((value) => ` ${question} `.includes(` ${key(value)} `))) ||
      (entries.length === 1 && /^(?:what is|what s|is there) (?:the |a )?(?:(?:best|reader|partner) )?(?:(?:discount|promo|coupon) )?code$/.test(question));
  };
  return [...entries.map(({ q, a }) => ({ q, a })), ...faqs.filter((faq) => !isDuplicate(faq))];
}

export function guideDiscountAnswers(guide, reviews, body = '') {
  if (guide.kind !== 'compare' && guide.kind !== 'best') return [];
  const picks = new Set(guide.picks ?? []);
  const seen = new Set();
  const answers = [];
  for (const review of reviews) {
    if (!picks.has(review.id) && !body.includes(`/reviews/${review.id})`) &&
        !body.includes(`/reviews/${review.id}/)`)) continue;
    const brand = review.data.product.brand;
    const partner = partnerForBrand(brand);
    if (!partner || seen.has(partner.slug)) continue;
    seen.add(partner.slug);
    answers.push(discountAnswer(partner, { subject: brand }));
  }
  return answers.filter(Boolean);
}
