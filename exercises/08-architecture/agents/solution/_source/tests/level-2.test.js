import { describe, expect, it } from 'vitest'

import { frontMatter, readFile } from './helpers.js'

const FOLDER = 'vue-conventions'
const skill = () => frontMatter(readFile(`.github/skills/${FOLDER}/SKILL.md`))

describe('[%Vertiefung, ein Skill, den der Agent lädt|Going further, a skill that the agent loads%]', () => {
  it('[%heisst wie sein Ordner, mit Kleinbuchstaben, Ziffern und Bindestrichen|is named like its folder, with lowercase letters, digits and hyphens%]', () => {
    const { name } = skill().fields
    expect(name).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(name.length).toBeLessThanOrEqual(64)
    expect(name).toBe(FOLDER)
  })

  it('[%hat eine Beschreibung mit höchstens 1024 Zeichen|has a description of at most 1024 characters%]', () => {
    const { description } = skill().fields
    expect(description).toBeTruthy()
    expect(description.length).toBeLessThanOrEqual(1024)
  })

  it('[%sagt in der Beschreibung, wann der Skill passt|says in the description when the skill applies%]', () => {
    expect(skill().fields.description ?? '').toMatch(/\b[%wenn|when%]\b/i)
  })

  it('[%hat unter dem Front Matter Anweisungen mit weniger als 500 Zeilen|has instructions of fewer than 500 lines below the front matter%]', () => {
    const { body } = skill()
    expect(body.trim()).not.toBe('')
    expect(body.split('\n').length).toBeLessThan(500)
  })
})
