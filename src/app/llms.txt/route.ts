import { prisma } from '@/lib/prisma'
import { gadgetFullName } from '@/lib/gadget-name'
import { gadgetDek } from '@/lib/gadget-summary'
import { SITE_URL } from '@/lib/jsonld'

// Built once at export time from the same data as the pages, so counts and lists always match.
export const dynamic = 'force-static'

const CATEGORY_LABEL: Record<string, string> = {
  smartphone: 'Smartphone',
  tablet: 'Tablet',
  wearable: 'Smartwatch & wearable',
}

export async function GET() {
  const [gadgets, articles] = await Promise.all([
    prisma.gadget.findMany({
      where: { published: true },
      select: { slug: true, brand: true, name: true, category: true, specs: true, rating: true, description: true },
      orderBy: [{ category: 'asc' }, { brand: 'asc' }, { name: 'asc' }],
    }),
    prisma.article.findMany({
      where: { published: true },
      select: { slug: true, title: true, excerpt: true },
      orderBy: { publishedAt: 'desc' },
    }),
  ])

  const lines: string[] = [
    '# Bahas Gadget',
    '',
    `> Situs berbahasa Indonesia berisi spesifikasi lengkap, review, dan ranking ${gadgets.length} smartphone, tablet, dan smartwatch yang dijual di Indonesia.`,
    '',
    'Spesifikasi diambil dari halaman resmi pabrikan. Kolom yang tidak dimiliki perangkat ditulis "Tidak ada"; nilai yang tidak pernah dipublikasikan pabrikan ditulis "Tidak diumumkan".',
    '',
    '## Halaman utama',
    `- [Katalog gadget](${SITE_URL}/gadgets): semua ${gadgets.length} gadget dengan spesifikasi`,
    `- [Ranking](${SITE_URL}/rankings): gadget yang sudah dinilai redaksi, diurutkan menurut skor`,
    `- [Review](${SITE_URL}/reviews): ulasan redaksi`,
    `- [Bandingkan](${SITE_URL}/compare): bandingkan spesifikasi dua gadget`,
    `- [Artikel](${SITE_URL}/articles): berita dan panduan beli`,
  ]

  if (articles.length > 0) {
    lines.push('', '## Artikel')
    for (const a of articles) lines.push(`- [${a.title}](${SITE_URL}/articles/${a.slug})${a.excerpt ? `: ${a.excerpt}` : ''}`)
  }

  const byCategory = new Map<string, typeof gadgets>()
  for (const g of gadgets) {
    const key = g.category ?? 'lainnya'
    byCategory.set(key, [...(byCategory.get(key) ?? []), g])
  }
  for (const [category, list] of byCategory) {
    lines.push('', `## ${CATEGORY_LABEL[category] ?? category} (${list.length})`)
    for (const g of list) {
      const summary = gadgetDek(g)
      const score = g.rating != null ? ` Skor redaksi ${g.rating.toFixed(1)}/10.` : ''
      lines.push(`- [${gadgetFullName(g.brand, g.name)}](${SITE_URL}/gadgets/${g.slug})${summary ? `: ${summary}` : ''}${score}`)
    }
  }

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
