import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import site from '../site.config.mjs';

const categories = site.categories.map((c) => c.slug) as [string, ...string[]];
const subSlugs = site.categories.flatMap((c) => (c.subs ?? []).map((s) => s.slug));
const subcategory = z.string().refine((v) => subSlugs.includes(v), { message: 'Unknown subcategory; add it to site.config.mjs' }).optional();
const faq = z.object({ q: z.string(), a: z.string() });
const date = z.coerce.date();

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(70).max(165),
    category: z.enum(categories),
    subcategory,
    badge: z.string().optional(),
    product: z.object({
      name: z.string(),
      brand: z.string(),
      model: z.string().optional(),
      mpn: z.string().optional(),
      variant: z.string().optional(),
      image: z.string(),
      imageAlt: z.string(),
      price: z.number().positive().optional(),
      currency: z.string().default('USD'),
      compareAt: z.number().positive().optional(),
      url: z.string().url(),
      // Exact amazon.com ASIN, confirmed on the product page. Adds a secondary Amazon button.
      amazonAsin: z.string().regex(/^(B0[A-Z0-9]{8}|\d{9}[\dX])$/).optional(),
      variants: z.array(z.string()).default([]),
    }),
    // Only set when the product was genuinely evaluated by us; never invent testing.
    testing: z.object({ status: z.enum(['hands-on', 'research']), date: date.optional(), notes: z.array(z.string()).default([]) }).optional(),
    summary: z.string(),
    verdict: z.string(),
    highlights: z.array(z.string()).min(3),
    considerations: z.array(z.string()).min(1),
    bestFor: z.string(),
    skipIf: z.string(),
    specs: z.array(z.tuple([z.string(), z.string()])).min(3),
    faqs: z.array(faq).min(2),
    published: date,
    updated: date,
    priceChecked: date.optional(),
    alternatives: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(70).max(165),
    category: z.enum(categories),
    subcategory,
    kind: z.enum(['guide', 'best', 'compare', 'release']).default('guide'),
    kicker: z.string(),
    summary: z.string(),
    picks: z.array(z.string()).default([]),
    order: z.number().optional(),
    sources: z.array(z.object({ name: z.string(), url: z.string().url() })).default([]),
    faqs: z.array(faq).default([]),
    published: date,
    updated: date,
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { reviews, guides };
