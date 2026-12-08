// Types and helpers for the public list pages that are safe to import in the browser.
// (The database loaders live in public-data.ts, which is server-only.)

/**
 * Trimmed rows for the public list pages. These pages are static: they get
 * every published row at build time and filter in the browser, so keep only
 * the fields the cards and search need.
 */
export type GadgetSummary = {
  id: string
  name: string
  brand: string
  slug: string
  description: string | null
  coverImage: string | null
  category: string | null
  rating: number | null
  /** Up to four spec values (flat or grouped specs), for ranking chips. */
  chips: string[]
}

export type ArticleSummary = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  coverImage: string | null
  category: string | null
  tags: string[]
  /** ISO date or null. */
  publishedAt: string | null
}

/** Same as Prisma's `contains` with `mode: 'insensitive'`. */
export function containsInsensitive(value: string | null | undefined, query: string): boolean {
  return !!value && value.toLowerCase().includes(query.toLowerCase())
}
