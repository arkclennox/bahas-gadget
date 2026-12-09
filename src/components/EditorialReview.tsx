import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * Renders the review body stored after the first paragraph of a gadget's `description`.
 *
 * Plain-text format (editable in admin), blocks separated by a blank line:
 *   - A normal paragraph.
 *   - "Kelebihan:" or "Kekurangan:" on its own line, followed by "- item" lines.
 *   - "Pesaing terdekat: …", "Kesimpulan: …" or "Catatan: …" as a labelled paragraph.
 * Internal links are written as [teks](/gadgets/slug); only site-relative paths become links.
 */

type Block =
  | { kind: 'para'; text: string }
  | { kind: 'list'; label: string; items: string[] }
  | { kind: 'labelled'; label: string; text: string }

const LIST_LABELS = ['Kelebihan', 'Kekurangan']
const PARA_LABELS = ['Pesaing terdekat', 'Kesimpulan', 'Catatan']

function parse(body: string): Block[] {
  return body
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map(b => b.trim())
    .filter(Boolean)
    .map((block): Block => {
      const lines = block.split('\n').map(l => l.trim())
      const head = lines[0].match(/^([^:]+):\s*$/)
      if (head && LIST_LABELS.includes(head[1])) {
        return { kind: 'list', label: head[1], items: lines.slice(1).map(l => l.replace(/^[-•]\s*/, '')).filter(Boolean) }
      }
      const labelled = block.match(/^([^:\n]+):\s+([\s\S]+)$/)
      if (labelled && PARA_LABELS.includes(labelled[1])) {
        return { kind: 'labelled', label: labelled[1], text: labelled[2].replace(/\n/g, ' ') }
      }
      return { kind: 'para', text: block.replace(/\n/g, ' ') }
    })
}

/** Turns [text](/path) into internal links; everything else stays plain text. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g
  let last = 0
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(<Link key={m.index} href={m[2]} style={{ color: 'var(--accent)' }}>{m[1]}</Link>)
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export default function EditorialReview({ body, rating }: { body: string; rating: number | null }) {
  const blocks = parse(body)
  const lists = blocks.filter((b): b is Extract<Block, { kind: 'list' }> => b.kind === 'list')
  const firstListAt = blocks.findIndex(b => b.kind === 'list')

  const renderBlock = (b: Block, i: number) => {
    if (b.kind === 'para') {
      return <p key={i} style={{ fontSize: 17, lineHeight: 1.7, margin: '0 0 18px' }}>{inline(b.text)}</p>
    }
    if (b.kind === 'labelled') {
      const muted = b.label === 'Catatan'
      return (
        <p key={i} className={muted ? 'mute' : undefined} style={{ fontSize: muted ? 13 : 16, lineHeight: 1.7, margin: '0 0 16px', fontStyle: muted ? 'italic' : undefined }}>
          <strong>{b.label}:</strong> {inline(b.text)}
        </p>
      )
    }
    return null
  }

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 0 }}>
      <div className="section-bar">
        <h2>Ulasan Redaksi</h2>
        {rating != null && <span className="meta">Skor {rating.toFixed(1)}/10</span>}
      </div>
      <div style={{ maxWidth: 760, marginTop: 20 }}>
        {blocks.slice(0, firstListAt === -1 ? blocks.length : firstListAt).map(renderBlock)}

        {lists.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24, margin: '8px 0 24px' }}>
            {lists.map(l => (
              <div key={l.label} style={{ borderTop: `2px solid ${l.label === 'Kelebihan' ? 'var(--ok)' : 'var(--bad)'}`, paddingTop: 12 }}>
                <div className="mono xsmall uppercase" style={{ marginBottom: 10 }}>{l.label}</div>
                <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.6, fontSize: 15, listStyleType: 'disc' }}>
                  {l.items.map((it, j) => <li key={j} style={{ marginBottom: 6 }}>{inline(it)}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {firstListAt !== -1 && blocks.slice(firstListAt).filter(b => b.kind !== 'list').map(renderBlock)}
      </div>
    </div>
  )
}
