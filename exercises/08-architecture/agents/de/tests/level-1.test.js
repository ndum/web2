import { describe, expect, it } from 'vitest'

import { readFile, readPackage, section } from './helpers.js'

const agents = () => readFile('AGENTS.md')
// The items of a Markdown list, lines that start with -, * or a number
const listItems = (lines) => lines.filter((line) => /^([-*+]|\d+[.)])\s+\S/.test(line))

describe('Einstieg, Befehle und Regeln für den Agenten', () => {
  it('nennt nur Skripte, die es in package.json gibt', () => {
    const scripts = Object.keys(readPackage().scripts)
    const named = [...agents().matchAll(/npm run ([\w:.-]+)/g)].map((match) => match[1])
    expect(named.filter((name) => !scripts.includes(name))).toEqual([])
  })

  it('nennt die Befehle, mit denen der Agent seine Arbeit prüft', () => {
    expect(agents()).toMatch(/npm (run )?test\b/)
    expect(agents()).toMatch(/npm run build\b/)
  })

  it('hat einen Abschnitt «Regeln» mit mindestens drei Regeln', () => {
    const rules = section(agents(), 'Regeln')
    expect(rules).not.toBeNull()
    expect(listItems(rules).length).toBeGreaterThanOrEqual(3)
  })
})
