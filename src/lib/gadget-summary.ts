import { gadgetFullName } from './gadget-name'

type SpecGroups = Record<string, Record<string, string | null> | string | null>

function spec(specs: unknown, group: string, key: string): string | null {
  const g = (specs as SpecGroups | null)?.[group]
  if (!g || typeof g !== 'object') return null
  const v = g[key]
  if (typeof v !== 'string') return null
  const t = v.trim()
  return t && !/^(n\/a|no|tidak|tidak ada|tidak diumumkan|-)$/i.test(t) ? t : null
}

/** First clause of a spec value: before ";" or " + ", without notes in brackets. */
function lead(v: string | null | undefined): string | null {
  if (!v) return null
  const t = v.split(/;| \+ /)[0].replace(/\s*\([^)]*\)?/g, '').replace(/\s+/g, ' ').trim()
  return t || null
}

/**
 * One-sentence spec summary built from the spec table, e.g.
 * "layar 6.8 inci LTPO OLED, Google Tensor G4, RAM 16GB, kamera utama 50MP,
 * baterai 5060 mAh. Rilis Agustus 2024."
 */
export function specSummary(specs: unknown): string | null {
  const parts: string[] = []
  const size = lead(spec(specs, 'Layar', 'Ukuran')?.split(',')[0].replace(/\binches\b/i, 'inci'))
  const panel = lead(spec(specs, 'Layar', 'Tipe')?.split(',')[0])
  if (size || panel) parts.push(['layar', size, panel].filter(Boolean).join(' '))
  const chip = spec(specs, 'Platform', 'Chipset')
    ?.replace(/\s*\([^)]*\)/g, '')
    .replace(/\bSM\d{4}[-\w]*\s*/g, '')
    .trim()
  if (chip) parts.push(chip)
  const ram = lead(spec(specs, 'Memori', 'RAM')?.replace(/\s*LPDDR\S*/gi, '').replace(/\s*RAM\b/gi, ''))?.replace(/,\s*$/, '')
  if (ram) parts.push(`RAM ${ram}`)
  const cam = spec(specs, 'Kamera Utama', 'Konfigurasi')?.match(/^\d+(?:\.\d+)?\s?MP/i)?.[0]
  if (cam) parts.push(`kamera utama ${cam.replace(/\s/g, '')}`)
  const batt = lead(spec(specs, 'Baterai', 'Kapasitas'))
  if (batt) parts.push(`baterai ${batt}`)
  if (!parts.length) return null
  let s = parts.join(', ') + '.'
  const rel = spec(specs, 'Identitas', 'Tahun Rilis')?.match(/^(\d{4}),\s*([A-Za-z]+)/)
  if (rel) s += ` Rilis ${rel[2]} ${rel[1]}.`
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/** Imported gadgets carry a stock line ("Smartphone Xiaomi Xiaomi Redmi Watch 6."). */
/**
 * The gadget `description` holds the editorial text. Its first paragraph is the lead
 * (shown under the title and used as meta description); everything after the first
 * blank line is the full review shown in the "Ulasan Redaksi" section.
 */
export function splitDescription(description: string | null | undefined): { lead: string | null; body: string | null } {
  if (!description) return { lead: null, body: null }
  const parts = description.replace(/\r\n/g, '\n').trim().split(/\n\s*\n/)
  return { lead: parts[0]?.trim() || null, body: parts.slice(1).join('\n\n').trim() || null }
}

export function hasRealDescription(description: string | null | undefined): boolean {
  const { lead } = splitDescription(description)
  return !!lead && lead.length >= 70
}

/** Visible intro under the gadget name. */
export function gadgetDek(g: { description: string | null; specs: unknown }): string | null {
  return hasRealDescription(g.description) ? splitDescription(g.description).lead : specSummary(g.specs)
}

/** Meta description for the gadget page. */
/** Shortens text to at most `max` characters, cutting at a word boundary and adding an ellipsis. */
export function clipDescription(text: string, max = 160): string {
  const t = text.trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  const at = cut.lastIndexOf(' ')
  return `${(at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,.;:]+$/, '')}…`
}

export function gadgetMetaDescription(g: {
  brand: string
  name: string
  description: string | null
  specs: unknown
}): string {
  const full = gadgetFullName(g.brand, g.name)
  if (hasRealDescription(g.description)) return clipDescription(splitDescription(g.description).lead as string)
  const sum = specSummary(g.specs)
  return clipDescription(sum
    ? `Spesifikasi lengkap ${full}: ${sum.charAt(0).toLowerCase()}${sum.slice(1)}`
    : `Spesifikasi lengkap ${full}: layar, chipset, kamera, baterai, dan konektivitas.`)
}
