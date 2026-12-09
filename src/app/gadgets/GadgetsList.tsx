import Link from 'next/link'
import GadgetCard from '@/components/GadgetCard'
import type { GadgetSummary } from '@/lib/public-shared'

const CATEGORIES = ['Semua', 'smartphone', 'laptop', 'tablet', 'wearable', 'audio']
const LIMIT = 12

/** Gadget catalogue for one filter state. Shared by the static HTML and the browser view. */
export default function GadgetsList({
  gadgets,
  category,
  brand,
  page: rawPage,
}: {
  gadgets: GadgetSummary[]
  category?: string
  brand?: string
  page?: string
}) {
  const page = Math.max(parseInt(rawPage ?? '1') || 1, 1)
  const filtered = gadgets.filter(
    (g) =>
      (!category || category === 'Semua' || g.category === category) &&
      (!brand || g.brand.toLowerCase() === brand.toLowerCase()),
  )
  const total = filtered.length
  const shown = filtered.slice((page - 1) * LIMIT, page * LIMIT)
  const totalPages = Math.ceil(total / LIMIT)

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 40 }}>
      <div className="section-bar">
        <h1>Katalog Gadget</h1>
        <span className="meta">{total} gadget</span>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', padding: '16px 0', borderBottom: '1px solid var(--rule)' }}>
        {CATEGORIES.map(cat => {
          const isActive = cat === 'Semua' ? !category || category === 'Semua' : category === cat
          return (
            <Link
              key={cat}
              href={cat === 'Semua' ? '/gadgets' : `/gadgets?category=${cat}`}
              className="btn btn-ghost"
              style={{
                borderColor: isActive ? 'var(--ink)' : 'var(--rule)',
                color: isActive ? 'var(--ink)' : 'var(--ink-dim)',
              }}
            >
              {cat}
            </Link>
          )
        })}
      </div>

      {shown.length === 0 ? (
        <p className="dek" style={{ paddingTop: 40, textAlign: 'center' }}>Belum ada gadget di kategori ini.</p>
      ) : (
        <div className="grid-3 gadget-grid" style={{ marginTop: 28 }}>
          {shown.map(g => (
            <GadgetCard key={g.id} gadget={g} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 48 }}>
          {page > 1 && (
            <Link href={`/gadgets?${category ? `category=${category}&` : ''}page=${page - 1}`} className="btn btn-ghost">← Sebelumnya</Link>
          )}
          <span className="btn btn-ghost" style={{ pointerEvents: 'none' }}>{page} / {totalPages}</span>
          {page < totalPages && (
            <Link href={`/gadgets?${category ? `category=${category}&` : ''}page=${page + 1}`} className="btn btn-ghost">Berikutnya →</Link>
          )}
        </div>
      )}
    </div>
  )
}
