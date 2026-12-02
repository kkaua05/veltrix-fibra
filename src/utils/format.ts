export interface PriceParts {
  integer: string
  cents: string
}

/** Splits a price in cents into Brazilian formatted parts: 7990 → { integer: '79', cents: '90' }. */
export function splitPrice(priceCents: number): PriceParts {
  const integer = Math.floor(priceCents / 100).toLocaleString('pt-BR')
  const cents = String(priceCents % 100).padStart(2, '0')
  return { integer, cents }
}

export function formatPrice(priceCents: number): string {
  return (priceCents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
