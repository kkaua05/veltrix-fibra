import { AnimatePresence, m } from 'motion/react'
import { ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { getPlan } from '../../data/plans'
import { usePlanSelection } from '../../context/plan-selection'
import { useCoverageCheck } from '../../hooks/useCoverageCheck'
import { Badge } from '../ui/Badge'
import { CoverageForm } from './CoverageForm'
import { CoverageResultView } from './CoverageResultView'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function CoverageCard() {
  const { state, check, reset } = useCoverageCheck()
  const { selectedPlanId } = usePlanSelection()
  const [hasReset, setHasReset] = useState(false)
  const selectedPlan = selectedPlanId ? getPlan(selectedPlanId) : null

  const handleReset = () => {
    setHasReset(true)
    reset()
  }

  return (
    <div className="theme-dark relative isolate overflow-clip-safe rounded-panel bg-brand-900 p-5 text-white shadow-[0_40px_80px_-32px_rgb(6_26_87/0.6)] xs:p-8 sm:p-10">
      {/* Decorative fiber lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -right-32 size-80 rounded-full bg-[radial-gradient(circle,rgb(1_49_205/0.9),transparent_65%)]" />
        <svg viewBox="0 0 400 200" className="absolute top-0 right-0 w-3/4 max-w-sm" fill="none">
          <path d="M400 24 C 300 24, 280 96, 160 96" stroke="#FFFFFF" strokeOpacity="0.12" />
          <path d="M400 52 C 310 52, 300 132, 210 132" stroke="#B9FC01" strokeOpacity="0.35" />
          <path d="M400 80 C 330 80, 320 160, 260 160" stroke="#FFFFFF" strokeOpacity="0.08" />
        </svg>
      </div>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold tracking-tight">Consulta de cobertura</h3>
        <Badge tone="muted-light">DEMONSTRAÇÃO</Badge>
      </div>

      <output className="sr-only">{state.phase === 'loading' ? 'Consultando disponibilidade…' : ''}</output>

      <div>
        <AnimatePresence mode="wait" initial={false}>
          {state.phase === 'done' ? (
            <m.div
              key="result"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            >
              <CoverageResultView result={state.result} selectedPlan={selectedPlan} onReset={handleReset} />
            </m.div>
          ) : (
            <m.div
              key="form"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            >
              <CoverageForm
                loading={state.phase === 'loading'}
                selectedPlan={selectedPlan}
                focusOnMount={hasReset}
                onSubmit={check}
              />
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <p className="mt-8 flex items-start gap-2.5 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/60">
        <ShieldCheck aria-hidden="true" className="mt-px size-4 shrink-0 text-lime" />
        Consulta demonstrativa: o resultado é simulado no seu navegador. Nenhum dado é enviado ou armazenado, e nenhum
        endereço tem cobertura real.
      </p>
    </div>
  )
}
