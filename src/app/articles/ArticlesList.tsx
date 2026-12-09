import Link from 'next/link'
import Image from 'next/image'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'
import type { ArticleSummary } from '@/lib/public-shared'

const CATEGORIES = ['Semua', 'smartphone', 'laptop', 'tablet', 'wearable', 'audio']
const LIMIT = 12

/** Article list for one filter state. Shared by the static HTML and the browser view. */
export default function ArticlesList({
  articles,
  category,
  page: rawPage,
}: {
  articles: ArticleSummary[]
  category?: string
  page?: string
}) {
  const page = Math.max(parseInt(rawPage ?? '1') || 1, 1)
  const filtered = articles.filter(a => !category || category === 'Semua' || a.category === category)
  const total = filtered.length
  const shown = filtered.slice((page - 1) * LIMIT, page * LIMIT)
  const totalPages = Math.ceil(total / LIMIT)

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 40 }}>
      <div className="section-bar">
        <h1>Berita & Artikel</h1>
        <span className="meta">{total} artikel</span>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', padding: '16px 0', borderBottom: '1px solid var(--rule)' }}>
        {CATEGORIES.map(cat => {
          const isActive = cat === 'Semua' ? !category || category === 'Semua' : category === cat
          return (
            <Link
              key={cat}
              href={cat === 'Semua' ? '/articles' : `/articles?category=${cat}`}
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
        <p className="dek" style={{ paddingTop: 40, textAlign: 'center' }}>Belum ada artikel di kategori ini.</p>
      ) : (
        <div className="grid-3" style={{ marginTop: 28 }}>
          {shown.map(a => (
            <Link key={a.id} href={`/articles/${a.slug}`} style={{ display: 'block' }}>
              <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden', background: 'var(--paper-2)', border: '1px solid var(--rule)' }}>
                {a.coverImage ? (
                  <Image src={a.coverImage} alt={a.title} fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 33vw" />
                ) : (
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(-45deg, transparent 0 9px, rgba(255,255,255,0.03) 9px 10px)' }}>
                    {a.category && <div className="ph-label">{a.category.toUpperCase()}</div>}
                  </div>
                )}
              </div>
              <div style={{ marginTop: 14 }}>
                {a.category && <span className="card-kicker">{a.category}</span>}
                <h2 className="headline" style={{ fontSize: 22, margin: '10px 0 8px' }}>{a.title}</h2>
                {a.excerpt && <p className="dek" style={{ fontSize: 14, margin: '0 0 8px' }}>{a.excerpt}</p>}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                  <div className="byline">
                    {a.publishedAt ? format(new Date(a.publishedAt), 'd MMMM yyyy', { locale: id }) : ''}
                  </div>
                  {a.tags.map(t => <span key={t} className="chip">{t}</span>)}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 48 }}>
          {page > 1 && (
            <Link href={`/articles?${category ? `category=${category}&` : ''}page=${page - 1}`} className="btn btn-ghost">← Sebelumnya</Link>
          )}
          <span className="btn btn-ghost" style={{ pointerEvents: 'none' }}>
            {page} / {totalPages}
          </span>
          {page < totalPages && (
            <Link href={`/articles?${category ? `category=${category}&` : ''}page=${page + 1}`} className="btn btn-ghost">Berikutnya →</Link>
          )}
        </div>
      )}
    </div>
  )
}
