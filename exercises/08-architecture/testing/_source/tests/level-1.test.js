import { describe, it } from 'vitest'

import { validateRequest } from '@/rules.js'

// Write tests that fail as soon as validateRequest makes a mistake. Choose today yourself, for
// example validateRequest({ from: '2026-11-18', to: '2026-11-25' }, '2026-11-02').
describe('[%Einstieg, die Regeln einer Anfrage|Getting started, the rules of a request%]', () => {
  it.todo('[%nimmt eine Anfrage an, deren letzter Tag sieben Tage nach dem ersten liegt|accepts a request whose last day is seven days after the first%]')
  it.todo('[%lehnt eine Anfrage ab, deren letzter Tag acht Tage nach dem ersten liegt|rejects a request whose last day is eight days after the first%]')
  it.todo('[%lehnt einen ersten Tag in der Vergangenheit ab|rejects a first day in the past%]')
  it.todo('[%lehnt einen letzten Tag vor dem ersten ab|rejects a last day before the first%]')
})
