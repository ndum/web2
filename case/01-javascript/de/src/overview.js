import { countAvailable, depositByCategory, depositsOnLoan } from './catalog.js'
import { formatDeposit } from './format.js'

// The lines of the overview for the counter. The function only builds them, so tests can check them.
export function overviewLines(items) {
  const available = countAvailable(items)
  const lines = [
    `${available} von ${items.length} Dingen sind da.`,
    `Für die ${items.length - available} ausgeliehenen Dinge liegen ${formatDeposit(depositsOnLoan(items))} Pfand in der Kasse.`,
    '',
    'Pfand der ausgeliehenen Dinge pro Kategorie',
  ]
  for (const [category, sum] of Object.entries(depositByCategory(items))) {
    lines.push(`  ${category} ${formatDeposit(sum)}`)
  }
  return lines
}
