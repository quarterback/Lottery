import { describe, expect, it } from 'vitest'
import { count, seasonNote } from './format'

describe('format', () => {
  it('spells small counts', () => {
    expect(count(3)).toBe('three')
    expect(count(30)).toBe('30')
  })
  it('brings season notes to AP style', () => {
    expect(seasonNote('2001 Draft · Kwame Brown (Washington, 19W) jumped from 7th-worst to win the lottery \u2014 the upset. #1 overall.')).toBe(
      '2001 draft: Kwame Brown (Washington, 19 wins) jumped from seventh-worst to win the lottery, the upset. No. 1 overall.',
    )
  })
})
