import { describe, it, expect } from 'vitest'
import { formatCurrency } from '../../utils/formatCurrency'

describe('formatCurrency', () => {
  it('formats positive numbers correctly', () => {
    expect(formatCurrency(1500).replace(/\u00a0|\u202f/g, ' ')).toBe('1 500,00 ₽')
  })

  it('formats decimals correctly', () => {
    expect(formatCurrency(123.4)).toBe('123,40 ₽')
  })
})