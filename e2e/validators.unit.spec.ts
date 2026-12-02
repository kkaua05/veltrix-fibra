import { expect, test } from '@playwright/test'
import { formatPrice, splitPrice } from '../src/utils/format.ts'
import {
  formatCep,
  sanitizeAddressNumber,
  validateAddressNumber,
  validateCep,
} from '../src/utils/validators.ts'

test.describe('formatCep', () => {
  test('aplica a máscara 00000-000 e descarta o excesso', () => {
    expect(formatCep('01310100')).toBe('01310-100')
    expect(formatCep('01310-100')).toBe('01310-100')
    expect(formatCep('013')).toBe('013')
    expect(formatCep('013101')).toBe('01310-1')
    expect(formatCep('0131010099')).toBe('01310-100')
    expect(formatCep('ab01.310/100')).toBe('01310-100')
  })
})

test.describe('validateCep', () => {
  test('exige o campo', () => {
    expect(validateCep('')).toBe('Informe o CEP do endereço.')
  })
  test('exige 8 dígitos', () => {
    expect(validateCep('01310')).toMatch(/8 dígitos/)
  })
  test('recusa sequências repetidas', () => {
    expect(validateCep('00000-000')).toMatch(/não existe/)
    expect(validateCep('11111111')).toMatch(/não existe/)
  })
  test('aceita CEP válido com ou sem máscara', () => {
    expect(validateCep('01310-100')).toBeNull()
    expect(validateCep('01310100')).toBeNull()
  })
})

test.describe('número do endereço', () => {
  test('sanitiza letras, símbolos e tamanho', () => {
    expect(sanitizeAddressNumber('12-a')).toBe('12A')
    expect(sanitizeAddressNumber('1234567')).toBe('123456')
  })
  test('valida obrigatoriedade e formato', () => {
    expect(validateAddressNumber('', false)).toMatch(/Informe o número/)
    expect(validateAddressNumber('', true)).toBeNull()
    expect(validateAddressNumber('120', false)).toBeNull()
    expect(validateAddressNumber('45A', false)).toBeNull()
    expect(validateAddressNumber('A45', false)).toMatch(/apenas números/)
  })
})

test.describe('preços', () => {
  test('divide e formata em reais', () => {
    expect(splitPrice(7990)).toEqual({ integer: '79', cents: '90' })
    expect(splitPrice(12990)).toEqual({ integer: '129', cents: '90' })
    expect(splitPrice(500)).toEqual({ integer: '5', cents: '00' })
    expect(formatPrice(9990).replace(/\s/g, ' ')).toBe('R$ 99,90')
  })
})
