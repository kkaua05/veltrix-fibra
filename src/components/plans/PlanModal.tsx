import { Check, Info, MapPin } from 'lucide-react'
import { useState } from 'react'
import { getPlan } from '../../data/plans'
import { usePlanSelection } from '../../context/plan-selection'
import { formatPrice } from '../../utils/format'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

/** Summary shown after choosing a plan. Honest about being a demo: no contract or payment happens. */
export function PlanModal() {
  const { dialogPlanId, closeDialog, goToCoverage } = usePlanSelection()

  // Keep showing the last plan while the dialog animates out.
  const [displayedId, setDisplayedId] = useState(dialogPlanId)
  if (dialogPlanId && dialogPlanId !== displayedId) setDisplayedId(dialogPlanId)

  const plan = displayedId ? getPlan(displayedId) : null

  return (
    <Modal
      open={dialogPlanId !== null}
      onClose={closeDialog}
      labelledBy="plan-dialog-title"
      describedBy="plan-dialog-notice"
      closeTone="on-dark"
    >
      {plan && (
        <>
          <div className="theme-dark relative overflow-clip-safe bg-brand px-6 pt-8 pb-7 text-white xs:px-8">
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-16 size-56 rounded-full bg-[radial-gradient(circle,rgb(61_99_255/0.9),transparent_65%)]"
            />
            <svg aria-hidden="true" viewBox="0 0 300 120" className="absolute right-0 bottom-0 w-2/3 opacity-60" fill="none">
              <path d="M300 20 C 220 20, 200 100, 90 100" stroke="#FFFFFF" strokeOpacity="0.25" />
              <path d="M300 50 C 240 50, 220 110, 140 110" stroke="#B9FC01" strokeOpacity="0.5" />
            </svg>
            <p className="relative text-sm font-medium text-white/75">Você escolheu</p>
            <h2 id="plan-dialog-title" className="relative mt-1 text-3xl font-semibold tracking-tight">
              Plano {plan.name} <span className="text-lime">{plan.speedMbps} Mega</span>
            </h2>
            <p className="relative mt-3 font-display text-lg">
              {formatPrice(plan.priceCents)}
              <span className="text-sm text-white/70">/mês</span>
            </p>
          </div>

          <div className="px-6 pt-7 pb-6 xs:px-8 xs:pb-8">
            <ul className="space-y-3">
              {[plan.tagline, ...plan.features].map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-[0.9375rem] text-ink/85">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/8 text-brand">
                    <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <div id="plan-dialog-notice" className="mt-7 flex gap-3 rounded-2xl bg-cloud p-4 text-sm leading-relaxed text-slate">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
              <p>
                <strong className="font-semibold text-ink">Projeto demonstrativo.</strong> Nenhuma contratação, cobrança
                ou envio de dados acontece aqui. Num site real, o próximo passo seria confirmar a cobertura no seu
                endereço.
              </p>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="outline-brand" onClick={closeDialog}>
                Ver outros planos
              </Button>
              <Button variant="brand" icon={MapPin} onClick={goToCoverage}>
                Verificar cobertura
              </Button>
            </div>
          </div>
        </>
      )}
    </Modal>
  )
}
