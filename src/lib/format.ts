// AP style number helpers for page copy.

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const ORDINALS = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth']

/** Whole numbers: zero to nine spelled out, 10 and up as figures. */
export const count = (n: number): string => (Number.isInteger(n) && n >= 0 && n < 10 ? WORDS[n]! : n.toLocaleString('en-US'))

/** 1 decimal place, with a trailing ".0" kept so columns line up. */
export const one = (n: number): string => n.toFixed(1)

/** A share from 0 to 1 as a whole percent. */
export const pct = (share: number): string => `${Math.round(share * 100)}%`

/** A value already in percent, such as 14.2, as "14.2%"; tiny values as a dash. */
export const pctOf = (value: number, digits = 1): string => (value < 0.05 ? '0%' : `${value.toFixed(digits)}%`)

/**
 * Season notes come from the original data file. This brings them to AP style
 * for display: "No. 1" for "#1", spelled ordinals under 10, "28 wins" for
 * "28W", and commas or periods where the notes used dashes and dots.
 */
export function seasonNote(text: string): string {
  return text
    .replace(/(\d{4}) Draft · /g, '$1 draft: ')
    .replace(/ · /g, '. ')
    .replace(/\s+\u2014\s+/g, ', ')
    .replace(/#(\d+)/g, 'No. $1')
    .replace(/\b(\d+)W\b/g, (_, w) => `${w} wins`)
    .replace(/\b([1-9])(st|nd|rd|th)\b/g, (_, d) => ORDINALS[Number(d)]!)
    .replace(/\bTBD\b/g, 'not known yet')
    .replace(/!/g, '')
    .replace(/\bAGAIN\b/g, 'again')
    .replace(/\bHS player\b/g, 'high school player')
}

/** AP style: zero through nine in words, 10 and up as numerals. */
export function spell(n: number): string {
  return ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n] ?? String(n)
}
