import { describe, expect, it } from 'vitest'

import { frontMatter, readFile } from './helpers.js'

const FOLDER = 'vue-conventions'
const skill = () => frontMatter(readFile(`.github/skills/${FOLDER}/SKILL.md`))

describe('Vertiefung, ein Skill, den der Agent lädt', () => {
  it('heisst wie sein Ordner, mit Kleinbuchstaben, Ziffern und Bindestrichen', () => {
    const { name } = skill().fields
    expect(name).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(name.length).toBeLessThanOrEqual(64)
    expect(name).toBe(FOLDER)
  })

  it('hat eine Beschreibung mit höchstens 1024 Zeichen', () => {
    const { description } = skill().fields
    expect(description).toBeTruthy()
    expect(description.length).toBeLessThanOrEqual(1024)
  })

  it('sagt in der Beschreibung, wann der Skill passt', () => {
    expect(skill().fields.description ?? '').toMatch(/\bwenn\b/i)
  })

  it('hat unter dem Front Matter Anweisungen mit weniger als 500 Zeilen', () => {
    const { body } = skill()
    expect(body.trim()).not.toBe('')
    expect(body.split('\n').length).toBeLessThan(500)
  })
})
