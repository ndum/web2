// @vitest-environment node
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'
import { parse } from 'yaml'

import { ROOT } from './helpers.js'

const workflow = parse(readFileSync(join(ROOT, '.github', 'workflows', 'deploy.yml'), 'utf8'))
const jobs = Object.values(workflow.jobs)
const steps = jobs.flatMap((job) => job.steps ?? [])
const commands = steps.map((step) => step.run).filter(Boolean)
const using = (action) => steps.find((step) => step.uses?.startsWith(`${action}@`))
const jobUsing = (action) => jobs.find((job) => job.steps?.some((step) => step.uses?.startsWith(`${action}@`)))
// Conditions that are false for a pull request and true for a push to main
const SKIPS_PULL_REQUESTS = /github\.event_name\s*!=\s*'pull_request'|github\.event_name\s*==\s*'push'|github\.ref\s*==\s*'refs\/heads\/main'/

describe('[%Knobelei, Tests für jeden Pull Request|Challenge, tests for every pull request%]', () => {
  it('[%startet bei jedem Push und jedem Pull Request auf main|starts on every push and every pull request to main%]', () => {
    expect(workflow.on.push.branches).toContain('main')
    expect(Object.keys(workflow.on)).toContain('pull_request')
    const branches = workflow.on.pull_request?.branches
    if (branches) expect(branches).toContain('main')
  })

  it('[%installiert, testet und baut in dieser Reihenfolge|installs, tests and builds in this order%]', () => {
    const order = ['npm ci', 'npm test', 'npm run build'].map((command) => commands.indexOf(command))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect(order).toEqual([...order].sort((a, b) => a - b))
  })

  it('[%lädt dist hoch und veröffentlicht es in einem eigenen Job|uploads dist and publishes it in a job of its own%]', () => {
    expect(using('actions/upload-pages-artifact').with.path).toMatch(/^(\.\/)?dist\/?$/)
    const deploy = jobUsing('actions/deploy-pages')
    const build = Object.entries(workflow.jobs).find(([, job]) => job === jobUsing('actions/upload-pages-artifact'))[0]
    expect(deploy.needs).toContain(build)
    expect(deploy.environment.name).toBe('github-pages')
  })

  it('[%darf Pages schreiben und sich ausweisen|may write to Pages and identify itself%]', () => {
    const deploy = jobUsing('actions/deploy-pages')
    expect({ ...workflow.permissions, ...deploy.permissions }).toMatchObject({ pages: 'write', 'id-token': 'write' })
  })

  it('[%veröffentlicht nie für einen Pull Request|never publishes for a pull request%]', () => {
    expect(String(jobUsing('actions/deploy-pages').if ?? '')).toMatch(SKIPS_PULL_REQUESTS)
  })
})
