export const CEP_LENGTH = 8
export const ADDRESS_NUMBER_MAX_LENGTH = 6

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '')
}

/** Formats any input into the Brazilian CEP mask `00000-000`. */
export function formatCep(value: string): string {
  const digits = onlyDigits(value).slice(0, CEP_LENGTH)
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits
}

/** Returns an error message, or `null` when the CEP is valid. */
export function validateCep(value: string): string | null {
  const digits = onlyDigits(value)
  if (digits.length === 0) return 'Informe o CEP do endereço.'
  if (digits.length !== CEP_LENGTH) return 'O CEP precisa ter 8 dígitos, no formato 00000-000.'
  if (/^(\d)\1{7}$/.test(digits)) return 'Esse CEP não existe. Confira os números e tente de novo.'
  return null
}

/** Keeps only characters that make sense in an address number (e.g. `120`, `45A`). */
export function sanitizeAddressNumber(value: string): string {
  return value
    .replace(/[^0-9a-zA-Z]/g, '')
    .toUpperCase()
    .slice(0, ADDRESS_NUMBER_MAX_LENGTH)
}

export function validateAddressNumber(value: string, hasNoNumber: boolean): string | null {
  if (hasNoNumber) return null
  const trimmed = value.trim()
  if (trimmed.length === 0) return 'Informe o número ou marque “Endereço sem número”.'
  if (!/^\d{1,5}[A-Z]?$/.test(trimmed)) return 'Use apenas números e, se houver, uma letra no final (ex.: 45A).'
  return null
}
