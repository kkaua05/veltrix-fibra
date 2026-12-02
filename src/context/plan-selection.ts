import { createContext, useContext } from 'react'
import type { PlanId } from '../types'

export interface PlanSelectionValue {
  /** Plan the visitor chose, kept only in memory. */
  selectedPlanId: PlanId | null
  /** Plan currently shown in the summary dialog. */
  dialogPlanId: PlanId | null
  choosePlan: (id: PlanId) => void
  closeDialog: () => void
  clearSelection: () => void
  /** Closes the dialog and takes the visitor to the coverage form. */
  goToCoverage: () => void
}

export const PlanSelectionContext = createContext<PlanSelectionValue | null>(null)

export function usePlanSelection(): PlanSelectionValue {
  const value = useContext(PlanSelectionContext)
  if (!value) throw new Error('usePlanSelection precisa estar dentro de <PlanSelectionProvider>.')
  return value
}
