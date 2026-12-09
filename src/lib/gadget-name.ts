/**
 * Brand + model name for display, without repeating the brand when the name
 * already starts with it ("Xiaomi" + "Xiaomi Black Shark Pad 7" →
 * "Xiaomi Black Shark Pad 7", "Samsung" + "Galaxy S25 Ultra" →
 * "Samsung Galaxy S25 Ultra").
 */
export function gadgetFullName(brand: string, name: string): string {
  const b = brand.trim()
  const n = name.trim()
  const nl = n.toLowerCase()
  const bl = b.toLowerCase()
  if (!b || nl === bl || nl.startsWith(bl + ' ')) return n
  return `${b} ${n}`
}
