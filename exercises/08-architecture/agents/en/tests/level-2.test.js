import { describe, expect, it } from 'vitest'

import { frontMatter, readFile } from './helpers.js'

const FOLDER = 'vue-conventions'
const skill = () => frontMatter(readFile(`.github/skills/${FOLDER}/SKILL.md`))

describe('Going further, a skill that the agent loads', () => {
  it('is named like its folder, with lowercase letters, digits and hyphens', () => {
    const { name } = skill().fields
    expect(name).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(name.length).toBeLessThanOrEqual(64)
    expect(name).toBe(FOLDER)
  })

  it('has a description of at most 1024 characters', () => {
    const { description } = skill().fields
    expect(description).toBeTruthy()
    expect(description.length).toBeLessThanOrEqual(1024)
  })

  it('says in the description when the skill applies', () => {
    expect(skill().fields.description ?? '').toMatch(/\bwhen\b/i)
  })

  it('has instructions of fewer than 500 lines below the front matter', () => {
    const { body } = skill()
    expect(body.trim()).not.toBe('')
    expect(body.split('\n').length).toBeLessThan(500)
  })
})
