import { countAvailable, depositByCategory, depositsOnLoan } from './catalog.js'
import { formatDeposit } from './format.js'

// The lines of the overview for the counter. The function only builds them, so tests can check them.
export function overviewLines(items) {
  const available = countAvailable(items)
  const lines = [
    `${available} of ${items.length} things are in.`,
    `For the ${items.length - available} things on loan, the cash box holds ${formatDeposit(depositsOnLoan(items))} in deposits.`,
    '',
    'Deposits of the things on loan per category',
  ]
  for (const [category, sum] of Object.entries(depositByCategory(items))) {
    lines.push(`  ${category} ${formatDeposit(sum)}`)
  }
  return lines
}
