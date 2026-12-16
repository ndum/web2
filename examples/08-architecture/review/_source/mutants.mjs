// The rule of the association allows at most seven days between the first and the last day
const daysBetween = (from, to) => (Date.parse(to) - Date.parse(from)) / 86_400_000
const ruleWith = (maxDays) => (from, to) => daysBetween(from, to) <= maxDays

// Two tests of the rule, each with the answer it expects
const tests = [
  { from: '2026-11-18', to: '2026-11-21', allowed: true },
  { from: '2026-11-18', to: '2026-11-28', allowed: false },
]

// The correct limit of 7 days and three mutants with another limit
for (const maxDays of [7, 6, 9, 10]) {
  const allowed = ruleWith(maxDays)
  const failed = tests.filter((test) => allowed(test.from, test.to) !== test.allowed).length
  console.log(`MAX_DAYS = ${maxDays}: ${failed === 0 ? '[%alle Tests bestehen|all tests pass%]' : `[%${failed} Test scheitert|${failed} test fails%]`}`)
}
