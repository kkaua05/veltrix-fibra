import { Info } from 'lucide-react'
import { PLANS } from '../../data/plans'
import { usePlanSelection } from '../../context/plan-selection'
import { Container } from '../layout/Container'
import { PlanCard } from '../plans/PlanCard'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Plans() {
  const { selectedPlanId, choosePlan } = usePlanSelection()

  return (
    <section id="planos" aria-labelledby="plans-title" className="relative bg-cloud py-24 md:py-32">
      <Container>
        <SectionHeading
          id="plans-title"
          align="center"
          title="Encontre a velocidade ideal para você."
          description="Planos pensados para acompanhar cada momento da sua vida."
        />

        <ul className="mx-auto mt-16 grid max-w-md gap-8 md:mt-20 md:max-w-none md:grid-cols-3 md:gap-4 lg:items-center lg:gap-6">
          {PLANS.map((plan, index) => (
            <Reveal as="li" key={plan.id} delay={index * 0.08} className="h-full lg:h-auto">
              <PlanCard plan={plan} selected={selectedPlanId === plan.id} onChoose={() => choosePlan(plan.id)} />
            </Reveal>
          ))}
        </ul>

        <p className="mx-auto mt-12 flex w-fit max-w-3xl items-start gap-2 text-sm leading-relaxed text-slate">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
          <span>Preços e características demonstrativos, criados para este portfólio. Nenhuma contratação real é feita.</span>
        </p>
      </Container>
    </section>
  )
}
