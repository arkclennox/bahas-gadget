export const SITE_URL = 'https://bahasgadget.com'
export const SITE_NAME = 'Bahas Gadget'

/** Absolute URL for a site path. */
export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`)

/** <script type="application/ld+json">, with "<" escaped so content can't close the tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export function breadcrumbLd(items: { name: string; path?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      ...(it.path ? { item: abs(it.path) } : {}),
    })),
  }
}

export const organizationLd = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
}

/** Product + editorial Review, only for gadgets the redaksi has reviewed and scored. */
export function productReviewLd(g: {
  name: string; brand: string; path: string; image?: string | null
  summary: string; rating: number; reviewedAt: Date
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: g.name,
    brand: { '@type': 'Brand', name: g.brand },
    url: abs(g.path),
    ...(g.image ? { image: abs(g.image) } : {}),
    review: {
      '@type': 'Review',
      author: organizationLd,
      datePublished: g.reviewedAt.toISOString().slice(0, 10),
      reviewBody: g.summary,
      reviewRating: { '@type': 'Rating', ratingValue: g.rating, bestRating: 10, worstRating: 1 },
    },
  }
}
