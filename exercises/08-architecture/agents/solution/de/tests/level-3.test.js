import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { apiKey } from '@/api'
import DueDate from '@/components/DueDate.vue'

import { readPackage, readSource, sourceFiles, stubLoans } from './helpers.js'

afterEach(() => vi.unstubAllGlobals())

const codeFiles = () => sourceFiles().filter((file) => /\.(js|vue)$/.test(file))

describe('Knobelei, eine Komponente nach den Regeln des Projekts', () => {
  it('zeigt das Datum, das der eingespeiste Adapter liefert', async () => {
    stubLoans()
    const api = { loadLoan: vi.fn(async () => ({ ok: true, status: 200, data: { id: 7, until: '2026-11-03' } })) }
    const wrapper = mount(DueDate, { props: { loanId: 7 }, global: { provide: { [apiKey]: api } } })
    await flushPromises()
    expect(wrapper.text()).toContain('Zurück bis 3.11.2026')
    expect(api.loadLoan).toHaveBeenCalledWith(7)
  })

  it('ruft fetch nur im Adapter auf und importiert dayjs nicht', () => {
    expect(codeFiles().filter((file) => !file.startsWith('api/') && /\bfetch\s*\(/.test(readSource(file)))).toEqual([])
    expect(codeFiles().filter((file) => /['"]dayjs(\/[^'"]*)?['"]/.test(readSource(file)))).toEqual([])
  })

  it('hat nur pinia und vue als Abhängigkeiten', () => {
    expect(Object.keys(readPackage().dependencies).toSorted()).toEqual(['pinia', 'vue'])
  })
})
