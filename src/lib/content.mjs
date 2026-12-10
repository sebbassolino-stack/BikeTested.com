import { getCollection } from 'astro:content';
import { site } from './site.mjs';

const byDate = (a, b) => +b.data.updated - +a.data.updated;

export async function getReviews() {
  return (await getCollection('reviews', ({ data }) => !data.draft)).sort(byDate);
}
export async function getGuides() {
  return (await getCollection('guides', ({ data }) => !data.draft)).sort(byDate);
}

/** Topics with at least one live guide or review. Empty topics stay out of menus and feeds until they have pages. */
export async function liveCategories() {
  const [reviews, guides] = await Promise.all([getReviews(), getGuides()]);
  const used = new Set([...reviews, ...guides].map((e) => e.data.category));
  return site.categories.filter((c) => used.has(c.slug));
}

/** Related content from data, never by hand: same-category reviews first, then guides. */
export async function relatedFor(entry, { limit = 3 } = {}) {
  const [reviews, guides] = await Promise.all([getReviews(), getGuides()]);
  const cat = entry.data.category;
  const alt = entry.data.alternatives ?? [];
  const reviewsOut = [
    ...alt.map((id) => reviews.find((r) => r.id === id)).filter(Boolean),
    ...reviews.filter((r) => r.data.category === cat && r.id !== entry.id && !alt.includes(r.id)),
  ].slice(0, limit);
  const guidesOut = guides
    .filter((g) => g.id !== entry.id && (g.data.category === cat || g.data.picks.includes(entry.id)))
    .slice(0, 2);
  return { reviews: reviewsOut, guides: guidesOut };
}
