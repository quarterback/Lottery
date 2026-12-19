// Picks readable text for a team-color background: white where it reaches
// 4.5:1, otherwise the ink color.

function luminance(hex: string): number {
  const h = hex.replace('#', '')
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  const l = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * l[0]! + 0.7152 * l[1]! + 0.0722 * l[2]!
}

export function inkOn(bg: string): string {
  if (!/^#[0-9a-f]{6}$/i.test(bg)) return '#ffffff'
  return 1.05 / (luminance(bg) + 0.05) >= 4.5 ? '#ffffff' : '#0b1f33'
}
