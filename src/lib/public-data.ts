import { prisma } from '@/lib/prisma'
import type { ArticleSummary, GadgetSummary } from '@/lib/public-shared'
import { gadgetDek } from './gadget-summary'

export type { ArticleSummary, GadgetSummary } from '@/lib/public-shared'

function specChips(specs: unknown): string[] {
  const chips: string[] = []
  if (!specs || typeof specs !== 'object') return chips
  for (const val of Object.values(specs as Record<string, unknown>)) {
    if (chips.length >= 4) break
    if (typeof val === 'string') {
      chips.push(val)
    } else if (val && typeof val === 'object') {
      for (const v of Object.values(val as Record<string, unknown>)) {
        if (chips.length >= 4) break
        if (typeof v === 'string') chips.push(v)
      }
    }
  }
  return chips
}

const gadgetSelect = {
  id: true,
  name: true,
  brand: true,
  slug: true,
  description: true,
  coverImage: true,
  category: true,
  rating: true,
  specs: true,
} as const

/** Published gadgets, newest first (or by rating for rankings), in the database's own order. */
export async function getGadgetSummaries(order: 'newest' | 'rating' = 'newest'): Promise<GadgetSummary[]> {
  const rows = await prisma.gadget.findMany({
    where: { published: true },
    select: gadgetSelect,
    // Rated gadgets first (best score first); unrated ones after them, newest first.
    orderBy: order === 'rating'
      ? [{ rating: { sort: 'desc', nulls: 'last' } }, { createdAt: 'desc' }]
      : { createdAt: 'desc' },
  })
  return rows.map(({ specs, ...g }) => ({
    ...g,
    description: gadgetDek({ description: g.description, specs }),
    chips: specChips(specs),
  }))
}

/** Published articles, newest first, in the database's own order. */
export async function getArticleSummaries(): Promise<ArticleSummary[]> {
  const rows = await prisma.article.findMany({
    where: { published: true },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      coverImage: true,
      category: true,
      tags: true,
      publishedAt: true,
    },
    orderBy: { publishedAt: 'desc' },
  })
  return rows.map((a) => ({ ...a, publishedAt: a.publishedAt ? a.publishedAt.toISOString() : null }))
}
