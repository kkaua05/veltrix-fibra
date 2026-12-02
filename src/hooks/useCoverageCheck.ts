import { useCallback, useEffect, useRef, useState } from 'react'
import type { CoverageResult } from '../types'
import { simulateCoverageCheck } from '../utils/coverage'

export type CoverageState =
  | { phase: 'idle' }
  | { phase: 'loading' }
  | { phase: 'done'; result: CoverageResult }

/** Runs the local coverage simulation, cancelling it if the component unmounts. */
export function useCoverageCheck() {
  const [state, setState] = useState<CoverageState>({ phase: 'idle' })
  const controllerRef = useRef<AbortController | null>(null)

  useEffect(() => () => controllerRef.current?.abort(), [])

  const check = useCallback(async (cep: string, number: string) => {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller
    setState({ phase: 'loading' })

    try {
      const result = await simulateCoverageCheck(cep, number, controller.signal)
      setState({ phase: 'done', result })
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) throw error
    }
  }, [])

  const reset = useCallback(() => {
    controllerRef.current?.abort()
    setState({ phase: 'idle' })
  }, [])

  return { state, check, reset }
}
