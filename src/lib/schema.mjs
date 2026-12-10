import { site, abs } from './site.mjs';

export const org = () => ({
  '@type': 'Organization',
  '@id': abs('/#org'),
  name: site.name,
  url: abs('/'),
  logo: abs(site.logo.square),
  email: site.email,
  description: site.description,
  contactPoint: { '@type': 'ContactPoint', contactType: 'partnerships', email: site.email, url: abs('/work-with-us') },
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': abs('/#website'),
  name: site.name,
  url: abs('/'),
  publisher: { '@id': abs('/#org') },
  potentialAction: {
    '@type': 'SearchAction',
    target: abs('/search') + '?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
});

export const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: abs(path),
  })),
});

export const faqPage = (faqs) =>
  faqs?.length
    ? {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null;

export const article = ({ title, description, path, published, updated, image }) => ({
  '@type': 'Article',
  headline: title,
  description,
  mainEntityOfPage: abs(path),
  datePublished: new Date(published).toISOString(),
  dateModified: new Date(updated).toISOString(),
  image: image ? abs(image) : abs(site.logo.og),
  author: { '@type': 'Organization', name: `${site.name} Editors`, url: abs('/about') },
  publisher: { '@id': abs('/#org') },
});

/** No stock status is claimed: we do not track inventory. */
/** Product with an Offer. No ratings: these sites publish editorial verdicts, not scores. */
export const product = (p, path) => {
  const out = {
    '@type': 'Product',
    name: p.name,
    brand: { '@type': 'Brand', name: p.brand },
    image: abs(p.image),
    url: abs(path),
  };
  if (p.mpn) out.mpn = p.mpn;
  if (p.price)
    out.offers = {
      '@type': 'Offer',
      price: p.price.toFixed(2),
      priceCurrency: p.currency || 'USD',
      url: p.url,
    };
  return p.price ? out : null;
};

export const itemList = (items) => ({
  '@type': 'ItemList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, url: abs(path) })),
});

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
