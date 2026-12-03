import { AnimatePresence, m } from 'motion/react'
import { PLANS } from '../../data/plans'
import type { Plan, PlanId } from '../../types'
import { cn } from '../../utils/dom'
import {
  GAME_GB,
  HD_MOVIE_GB,
  MBPS_PER_4K_STREAM,
  concurrent4kStreams,
  downloadSeconds,
  formatDuration,
} from '../../utils/streaming'
import { ChoosePlanButton } from '../plans/ChoosePlanButton'

interface PlanSimulatorProps {
  plan: Plan
  isChosen: boolean
  onSimulate: (id: PlanId) => void
  onChoose: (id: PlanId) => void
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function PlanSimulator({ plan, isChosen, onSimulate, onChoose }: PlanSimulatorProps) {
  const streams = concurrent4kStreams(plan.speedMbps)
  const movie = formatDuration(downloadSeconds(HD_MOVIE_GB, plan.speedMbps))
  const game = formatDuration(downloadSeconds(GAME_GB, plan.speedMbps))

  const metrics = [
    { label: 'Telas em 4K ao mesmo tempo', value: `até ${streams}` },
    { label: `Baixar um filme em HD (${HD_MOVIE_GB}\u00a0GB)`, value: movie },
    { label: `Baixar um jogo de ${GAME_GB}\u00a0GB`, value: game },
  ]

  return (
    <div>
      <fieldset>
        <legend className="text-sm font-semibold text-white/60">Simule com um plano</legend>
        <div className="mt-3 grid w-full max-w-sm grid-cols-3 gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
          {PLANS.map((option) => {
            const checked = option.id === plan.id
            return (
              <label key={option.id} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="streaming-plan"
                  value={option.id}
                  checked={checked}
                  onChange={() => onSimulate(option.id)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    'flex items-baseline justify-center gap-1.5 rounded-full px-2 py-2.5 text-sm font-semibold pointer-coarse:py-3 transition-[background-color,color] duration-300 ease-out-expo',
                    'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime',
                    checked ? 'bg-lime text-ink' : 'text-white/75 hover:bg-white/[0.07] hover:text-white',
                  )}
                >
                  {option.name}
                  {/* Below 360px the speed is read by screen readers only, so the three options fit. */}
                  <span
                    className={cn('text-xs font-medium max-[22.5rem]:sr-only', checked ? 'text-ink/70' : 'text-white/55')}
                  >
                    {option.speedMbps}
                  </span>
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <dl className="mt-8 divide-y divide-white/8 border-y border-white/8">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex items-center justify-between gap-6 py-4">
            <dt className="text-[0.9375rem] text-mist">{metric.label}</dt>
            <dd className="relative h-8 shrink-0 overflow-clip-safe text-right">
              {/* Invisible copy sizes the column; the animated value slides on top of it. */}
              <span aria-hidden="true" className="invisible font-display text-2xl leading-8 font-semibold tracking-tight whitespace-nowrap">
                {metric.value}
              </span>
              <AnimatePresence mode="popLayout" initial={false}>
                <m.span
                  key={metric.value}
                  className="absolute inset-y-0 right-0 font-display text-2xl leading-8 font-semibold tracking-tight whitespace-nowrap text-lime"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                >
                  {metric.value}
                </m.span>
              </AnimatePresence>
            </dd>
          </div>
        ))}
      </dl>

      {/* Announces the new numbers when the plan changes */}
      <output className="sr-only">
        {`Plano ${plan.name}: até ${streams} telas em 4K ao mesmo tempo, filme em HD em ${movie} e jogo de ${GAME_GB} GB em ${game}.`}
      </output>

      <div className="mt-8 flex flex-col gap-4 xs:flex-row xs:items-center">
        <ChoosePlanButton planName={plan.name} selected={isChosen} onChoose={() => onChoose(plan.id)} size="lg" />
      </div>

      <p className="mt-6 text-xs leading-relaxed text-white/60">
        Estimativas teóricas com a velocidade contratada, considerando cerca de {MBPS_PER_4K_STREAM}&nbsp;Mbps por tela em
        4K. O resultado real varia conforme o Wi-Fi, os aparelhos e os servidores de cada serviço.
      </p>
    </div>
  )
}
