import { countAvailable, depositByCategory, depositsOnLoan } from './catalog.js'
import { formatDeposit } from './format.js'

// The lines of the overview for the counter. The function only builds them, so tests can check them.
export function overviewLines(items) {
  const available = countAvailable(items)
  const lines = [
    `${available} [%von|of%] ${items.length} [%Dingen sind da.|things are in.%]`,
    `[%Für die|For the%] ${items.length - available} [%ausgeliehenen Dinge liegen|things on loan, the cash box holds%] ${formatDeposit(depositsOnLoan(items))} [%Pfand in der Kasse.|in deposits.%]`,
    '',
    '[%Pfand der ausgeliehenen Dinge pro Kategorie|Deposits of the things on loan per category%]',
  ]
  for (const [category, sum] of Object.entries(depositByCategory(items))) {
    lines.push(`  ${category} ${formatDeposit(sum)}`)
  }
  return lines
}
