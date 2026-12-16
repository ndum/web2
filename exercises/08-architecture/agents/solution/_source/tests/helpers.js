import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

import { vi } from 'vitest'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = join(ROOT, 'src')

// A file of the project, with its path from the folder of the project such as AGENTS.md
export const readFile = (path) => readFileSync(join(ROOT, path), 'utf8')

export const readPackage = () => JSON.parse(readFile('package.json'))

// Every file below src with its path relative to src, such as components/DueDate.vue
export function sourceFiles(dir = SRC) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? sourceFiles(join(dir, entry.name)) : [relative(SRC, join(dir, entry.name)).replaceAll('\\', '/')],
  )
}

export const readSource = (file) => readFileSync(join(SRC, file), 'utf8')

// The loans of the team, as public/loans.json delivers them
export const loans = JSON.parse(readFile('public/loans.json'))

// fetch answers with the loans, so a component that still calls it never reaches the network
export function stubLoans() {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(loans))))
}

// The lines below the heading ## of a Markdown text up to the next heading, null without the heading
export function section(markdown, heading) {
  const lines = markdown.split(/\r?\n/)
  const start = lines.findIndex((line) => line.trim() === `## ${heading}`)
  if (start === -1) return null
  const rest = lines.slice(start + 1)
  const end = rest.findIndex((line) => /^#{1,6}\s/.test(line))
  return end === -1 ? rest : rest.slice(0, end)
}

// The front matter starts in the first line with --- and ends at the next line ---. Its fields are
// lines key: value, the instructions follow below it.
export function frontMatter(text) {
  const lines = text.split(/\r?\n/)
  const end = lines.findIndex((line, index) => index > 0 && line.trim() === '---')
  if (lines[0].trim() !== '---' || end === -1) return { fields: {}, body: text }
  const fields = {}
  for (const line of lines.slice(1, end)) {
    const match = /^([\w-]+):\s*(.*)$/.exec(line)
    if (match) fields[match[1]] = match[2].trim().replace(/^(['"])(.*)\1$/, '$2')
  }
  return { fields, body: lines.slice(end + 1).join('\n') }
}
