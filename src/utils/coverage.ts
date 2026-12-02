import type { CoverageResult, CoverageStatus } from '../types'
import { formatCep, onlyDigits } from './validators'

export const SIMULATION_DELAY_MS = 1400

/**
 * Demonstrative rule: the result depends only on the CEP digits, so the same
 * CEP always gives the same answer. It does not reflect any real coverage.
 */
export function getSimulatedStatus(cep: string): CoverageStatus {
  const sum = onlyDigits(cep)
    .split('')
    .reduce((total, digit) => total + Number(digit), 0)
  return sum % 4 === 0 ? 'unavailable' : 'available'
}

/**
 * Simulates a coverage lookup entirely in the browser.
 * No request is made and nothing is stored.
 */
export function simulateCoverageCheck(cep: string, number: string, signal: AbortSignal): Promise<CoverageResult> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      resolve({ status: getSimulatedStatus(cep), cep: formatCep(cep), number })
    }, SIMULATION_DELAY_MS)

    signal.addEventListener('abort', () => {
      window.clearTimeout(timer)
      reject(new DOMException('Consulta cancelada', 'AbortError'))
    })
  })
}
