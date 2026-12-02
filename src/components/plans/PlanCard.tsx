import { m } from 'motion/react'
import { Check } from 'lucide-react'
import { MAX_SPEED_MBPS } from '../../data/plans'
import type { Plan } from '../../types'
import { cn } from '../../utils/dom'
import { formatPrice, splitPrice } from '../../utils/format'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'

interface PlanCardProps {
  plan: Plan
  selected: boolean
  onChoose: () => void
}

export function PlanCard({ plan, selected, onChoose }: PlanCardProps) {
  const { id, name, speedMbps, tagline, features, priceCents, featured = false } = plan
  const price = splitPrice(priceCents)
  const titleId = `plan-${id}-title`

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        'relative flex h-full flex-col rounded-[1.75rem] p-7 transition-[transform,box-shadow,border-color] duration-500 ease-out-expo hover:-translate-y-1.5 xs:p-8 md:p-6 xl:p-9',
        featured
          ? 'theme-dark bg-brand text-white shadow-[0_32px_64px_-24px_rgb(1_49_205/0.6)] hover:shadow-[0_40px_80px_-24px_rgb(1_49_205/0.7)] lg:py-11'
          : 'border border-line bg-white text-ink shadow-card hover:border-brand/25 hover:shadow-lift',
        selected && 'ring-2 ring-offset-4 ring-offset-cloud',
        selected && (featured ? 'ring-lime' : 'ring-brand'),
      )}
    >
      {featured && (
        <div className="absolute inset-x-0 -top-3.5 flex justify-center">
          <Badge tone="lime" className="shadow-glow">
            MAIS ESCOLHIDO
          </Badge>
        </div>
      )}

      {/* Decorative fiber glint on the featured card */}
      {featured && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem]">
          <div className="absolute -top-24 -right-24 size-64 rounded-full bg-[radial-gradient(circle,rgb(61_99_255/0.9),transparent_65%)]" />
          <svg viewBox="0 0 300 200" className="absolute top-0 right-0 w-3/4 opacity-50" fill="none">
            <path d="M300 30 C 220 30, 200 90, 120 90" stroke="#FFFFFF" strokeOpacity="0.25" />
            <path d="M300 60 C 230 60, 210 120, 150 120" stroke="#B9FC01" strokeOpacity="0.45" />
          </svg>
        </div>
      )}

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <h3 id={titleId} className="text-2xl font-semibold tracking-tight">
            {name}
          </h3>
          <p className={cn('mt-1.5 text-sm', featured ? 'text-white/75' : 'text-slate')}>{tagline}</p>
        </div>
        {selected && (
          <span
            className={cn(
              'inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
              featured ? 'bg-lime text-ink' : 'bg-brand text-white',
            )}
          >
            <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
            Escolhido
          </span>
        )}
      </div>

      <p className="relative mt-8 flex items-baseline gap-2 font-display">
        <span className="text-[3.75rem] leading-none font-bold tracking-[-0.05em] md:text-5xl xl:text-[4.25rem]">
          {speedMbps}
        </span>
        <span className={cn('text-lg font-semibold', featured ? 'text-lime' : 'text-brand')}>Mega</span>
      </p>

      {/* Relative speed, compared with the fastest plan */}
      <m.div
        aria-hidden="true"
        className={cn('relative mt-5 h-1.5 overflow-hidden rounded-full', featured ? 'bg-white/15' : 'bg-cloud')}
        initial="empty"
        whileInView="filled"
        viewport={{ once: true, amount: 0.5 }}
      >
        <m.div
          className={cn('h-full origin-left rounded-full', featured ? 'bg-lime' : 'bg-brand')}
          style={{ width: `${(speedMbps / MAX_SPEED_MBPS) * 100}%` }}
          variants={{ empty: { scaleX: 0 }, filled: { scaleX: 1 } }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
        />
      </m.div>

      <ul className={cn('relative mt-8 space-y-3.5 border-t pt-7', featured ? 'border-white/15' : 'border-line')}>
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-[0.9375rem]">
            <span
              className={cn(
                'mt-0.5 grid size-5 shrink-0 place-items-center rounded-full',
                featured ? 'bg-lime/15 text-lime' : 'bg-brand/8 text-brand',
              )}
            >
              <Check aria-hidden="true" className="size-3" strokeWidth={3} />
            </span>
            <span className={featured ? 'text-white/90' : 'text-ink/85'}>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-10">
        <p aria-hidden="true" className="flex items-start font-display">
          <span className="mt-1.5 mr-1 text-base font-semibold">R$</span>
          <span className="text-5xl leading-none font-bold tracking-[-0.04em] md:text-[2.5rem] xl:text-5xl">
            {price.integer}
          </span>
          <span className="mt-1 text-xl font-bold">,{price.cents}</span>
          <span className={cn('mb-1 ml-1.5 self-end text-sm', featured ? 'text-white/70' : 'text-slate')}>/mês</span>
        </p>
        <p className="sr-only">{formatPrice(priceCents)} por mês</p>

        <Button
          onClick={onChoose}
          size="lg"
          fullWidth
          variant={featured ? 'primary' : 'outline-brand'}
          icon={selected ? Check : undefined}
          className="mt-6 md:min-h-12 md:text-[0.9375rem] xl:min-h-14 xl:text-base"
        >
          {selected ? (
            <>
              Plano escolhido<span className="sr-only"> ({name}), ver resumo</span>
            </>
          ) : (
            `Escolher ${name}`
          )}
        </Button>
      </div>
    </article>
  )
}
