#!/usr/bin/env node
// Flags UI text patterns that UI-TEXT.md rules out. It reads .svelte and .ts
// files under the folders given (default: src) and checks quoted strings and
// markup text. It catches patterns only; the element rules still need a person.
//
// Usage: node src/lib/ds/ui-text-check.mjs [folder ...]
// A file can opt out with the comment "ui-text-check: ignore-file (reason)".
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const RULES = [
  { re: /\s[—–]\s|[A-Za-z][—–][A-Za-z]|[—–]/, why: 'dash used as punctuation; use a period, comma, colon or "to"' },
  { re: /[→←↗➤▶▲▼]/, why: 'arrow or triangle glyph; let the words carry the meaning' },
  { re: /[A-Za-z)]!(?!=)/, why: 'exclamation point' },
  { re: /\s&\s/, why: 'ampersand; write "and"' },
  { re: /\.\.\.(?![\w$\[])/, why: 'three periods; use the ellipsis character, and only for work in progress' },
  { re: /\bplease\b/i, why: '"please"' },
  { re: /\bclick here\b|\blearn more\b/i, why: 'vague link text' },
  { re: /\b(illegal|noncompliant)\b/i, why: 'use "break the rules"' },
  { re: /\bMonte Carlo\b/, why: 'use "simulated run"' },
  { re: /\b(e\.g\.|i\.e\.|etc\.)/, why: 'abbreviation; write it out' },
  { re: /\bTBD\b/, why: 'write "not known yet"' },
  { re: /#1\b/, why: 'use "No. 1"' },
  { re: /\boops\b/i, why: '"oops"' },
  { re: /\bdropdown\b/i, why: 'use "drop-down" (adjective) or "list"' },
]

// Lines that hold code rather than copy.
const SKIP = [/^\s*(import|export \* from|\/\/|\*|\/\*)/, /console\.(log|warn|error)/, /new Error\(/, /\bthrow\b/]

function strings(line, markup) {
  const out = []
  for (const m of line.matchAll(/'([^'\\]*(?:\\.[^'\\]*)*)'|"([^"\\]*(?:\\.[^"\\]*)*)"|`([^`]*)`/g)) out.push(m[1] ?? m[2] ?? m[3] ?? '')
  if (markup) for (const m of line.matchAll(/>([^<>{}]+)</g)) out.push(m[1])
  return out.filter((s) => /[A-Za-z]{2}/.test(s) && /\s/.test(s.trim()) || /[—–→!]/.test(s))
}

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name.startsWith('.')) continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, files)
    else if (/\.(svelte|ts)$/.test(name) && !/\.test\.ts$/.test(name)) files.push(p)
  }
  return files
}

let count = 0
for (const root of process.argv.slice(2).length ? process.argv.slice(2) : ['src']) {
  for (const file of walk(root)) {
    const source = readFileSync(file, 'utf8')
    // A file whose text never reaches the screen as written can opt out with a
    // comment that says why: "ui-text-check: ignore-file (reason)".
    if (/ui-text-check: ignore-file/.test(source)) continue
    const lines = source.split('\n')
    let inStyle = false
    lines.forEach((line, i) => {
      if (/<style/.test(line)) inStyle = true
      if (/<\/style>/.test(line)) inStyle = false
      if (inStyle || SKIP.some((r) => r.test(line))) return
      for (const text of strings(line, file.endsWith('.svelte'))) {
        for (const rule of RULES) {
          if (rule.re.test(text)) {
            count++
            console.log(`${relative(process.cwd(), file)}:${i + 1}  ${rule.why}\n    ${text.trim().slice(0, 100)}`)
          }
        }
      }
    })
  }
}
console.log(count ? `\n${count} possible problems. Check each against UI-TEXT.md.` : 'No pattern problems found.')
process.exitCode = count ? 1 : 0
