import { useState } from 'react'
import { getPlan } from '../../data/plans'
import { usePlanSelection } from '../../context/plan-selection'
import type { PlanId } from '../../types'
import { Reveal } from '../ui/Reveal'
import { AppOrbit } from './AppOrbit'
import { PlanSimulator } from './PlanSimulator'

const DEFAULT_SIMULATED_PLAN: PlanId = 'pro'

/**
 * Wide closing card of the benefits bento: the apps people already use, plus a
 * simulator showing what each plan handles. Simulating never changes the chosen
 * plan; only the "Escolher" button does.
 */
export function StreamingShowcase() {
  const { selectedPlanId, choosePlan } = usePlanSelection()
  const [simulatedId, setSimulatedId] = useState<PlanId>(selectedPlanId ?? DEFAULT_SIMULATED_PLAN)

  // Follow the visitor's choice made elsewhere on the page (adjusting state while rendering).
  const [lastSelection, setLastSelection] = useState(selectedPlanId)
  if (selectedPlanId !== lastSelection) {
    setLastSelection(selectedPlanId)
    if (selectedPlanId) setSimulatedId(selectedPlanId)
  }

  const plan = getPlan(simulatedId)

  return (
    <Reveal className="mt-4 lg:mt-5">
      <article
        aria-labelledby="streaming-title"
        className="relative isolate overflow-clip-safe rounded-card border border-white/8 bg-surface"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-1/2 right-0 h-[46rem] w-[46rem] translate-x-1/4 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(1_49_205/0.55),transparent)]" />
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(60%_70%_at_70%_50%,#000_10%,transparent_75%)]" />
        </div>

        <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10 lg:p-12">
          <div className="lg:col-span-5">
            <h3
              id="streaming-title"
              className="text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-4xl lg:text-[2.5rem]"
            >
              Seus apps favoritos, <span className="text-lime">sem travar.</span>
            </h3>
            <p className="mt-4 max-w-md text-base leading-relaxed text-mist">
              Séries, filmes, música e esportes ao vivo pedem uma conexão que não engasga. Escolha um plano e veja
              quanto ele aguenta ao mesmo tempo.
            </p>
          </div>

          <div className="-mx-4 sm:-mx-6 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:self-center">
            <AppOrbit speedMbps={plan.speedMbps} />
          </div>

          <div className="lg:col-span-5 lg:row-start-2">
            <PlanSimulator
              plan={plan}
              isChosen={selectedPlanId === plan.id}
              onSimulate={setSimulatedId}
              onChoose={choosePlan}
            />
          </div>
        </div>

        <p className="border-t border-white/8 px-7 py-4 text-xs leading-relaxed text-white/60 sm:px-10 lg:px-12">
          Marcas exibidas apenas para ilustrar serviços que funcionam com qualquer conexão de internet. Elas pertencem
          aos seus respectivos donos, e a VELTRIX FIBRA, marca fictícia, não tem parceria com esses serviços.
        </p>
      </article>
    </Reveal>
  )
}
