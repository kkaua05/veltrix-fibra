import { useCallback, useMemo, useState, type ReactNode } from 'react'
import type { PlanId } from '../types'
import { scrollToSection } from '../utils/dom'
import { PlanSelectionContext, type PlanSelectionValue } from './plan-selection'

export const COVERAGE_FIRST_FIELD_ID = 'coverage-cep'

export function PlanSelectionProvider({ children }: { children: ReactNode }) {
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId | null>(null)
  const [dialogPlanId, setDialogPlanId] = useState<PlanId | null>(null)

  const choosePlan = useCallback((id: PlanId) => {
    setSelectedPlanId(id)
    setDialogPlanId(id)
  }, [])

  const closeDialog = useCallback(() => setDialogPlanId(null), [])
  const clearSelection = useCallback(() => setSelectedPlanId(null), [])

  const goToCoverage = useCallback(() => {
    setDialogPlanId(null)
    // Wait for the dialog to release focus and scroll lock before moving on.
    window.setTimeout(() => {
      scrollToSection('cobertura')
      document.getElementById(COVERAGE_FIRST_FIELD_ID)?.focus({ preventScroll: true })
    }, 80)
  }, [])

  const value = useMemo<PlanSelectionValue>(
    () => ({ selectedPlanId, dialogPlanId, choosePlan, closeDialog, clearSelection, goToCoverage }),
    [selectedPlanId, dialogPlanId, choosePlan, closeDialog, clearSelection, goToCoverage],
  )

  return <PlanSelectionContext value={value}>{children}</PlanSelectionContext>
}
