import type { BenefitArt as BenefitArtKind } from '../../data/benefits'
import { cn } from '../../utils/dom'

/**
 * Decorative artwork for each benefit card. Every piece reacts to the card
 * hover (`group`) with a small, purposeful change.
 */
export function BenefitArt({ art, className }: { art: BenefitArtKind; className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none', className)}>
      {art === 'speed' && <SpeedArt />}
      {art === 'stability' && <StabilityArt />}
      {art === 'fiber' && <FiberArt />}
      {art === 'support' && <SupportArt />}
    </div>
  )
}

const STREAKS = [
  { width: 'w-full', delay: '-0.2s' },
  { width: 'w-10/12', delay: '-1.1s' },
  { width: 'w-full', delay: '-0.6s' },
  { width: 'w-8/12', delay: '-1.4s' },
  { width: 'w-11/12', delay: '-0.9s' },
  { width: 'w-9/12', delay: '-0.4s' },
]

/** Light streaks that sit still and race when the card is hovered. */
function SpeedArt() {
  return (
    <div className="flex flex-col items-end gap-4">
      {STREAKS.map((streak, index) => (
        <div key={index} className={cn('relative h-px overflow-clip-safe bg-white/[0.08]', streak.width)}>
          <span
            className="animate-streak absolute -inset-y-px left-0 w-2/5 bg-linear-to-r from-transparent via-lime to-transparent [animation-play-state:paused] group-hover:[animation-play-state:running] motion-reduce:animate-none"
            style={{ animationDelay: streak.delay }}
          />
        </div>
      ))}
    </div>
  )
}

/** A steady lime signal over a noisy grey one. */
function StabilityArt() {
  return (
    <svg viewBox="0 0 320 180" fill="none" className="h-auto w-full">
      {[30, 75, 120, 165].map((y) => (
        <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="#FFFFFF" strokeOpacity="0.05" />
      ))}
      <path
        d="M0 112 L20 96 L36 128 L54 84 L72 118 L90 92 L108 134 L126 88 L146 120 L164 98 L182 130 L200 86 L220 116 L240 94 L258 126 L276 90 L296 118 L320 102"
        stroke="#A5AEC2"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M0 76 C 60 74, 100 78, 160 76 S 260 74, 320 76"
        stroke="#B9FC01"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="opacity-80 transition-opacity duration-500 group-hover:opacity-100"
      />
      <path
        d="M0 76 C 60 74, 100 78, 160 76 S 260 74, 320 76"
        stroke="#B9FC01"
        strokeWidth="10"
        strokeLinecap="round"
        className="opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-40"
      />
      <circle cx="304" cy="76" r="5" fill="#B9FC01" />
      <circle
        cx="304"
        cy="76"
        r="5"
        fill="#B9FC01"
        className="motion-only origin-center animate-ping [transform-box:fill-box]"
      />
    </svg>
  )
}

/** Cross-section of a fiber cable: jacket, coating, cladding and core. */
function FiberArt() {
  const rings = [
    { r: 58, className: 'stroke-white/10 fill-white/[0.02]' },
    { r: 43, className: 'stroke-white/15 fill-brand/25' },
    { r: 27, className: 'stroke-white/30 fill-white/[0.06]' },
  ]
  return (
    <svg viewBox="0 0 140 140" fill="none" className="size-full">
      {rings.map((ring, index) => (
        <circle
          key={ring.r}
          cx="70"
          cy="70"
          r={ring.r}
          className={cn(
            ring.className,
            'origin-center transition-transform duration-700 ease-out-expo [transform-box:fill-box] group-hover:scale-[1.06]',
          )}
          style={{ transitionDelay: `${index * 60}ms` }}
        />
      ))}
      <circle cx="70" cy="70" r="16" fill="#B9FC01" opacity="0.25" className="blur-sm" />
      <circle cx="70" cy="70" r="8" fill="#B9FC01" />
    </svg>
  )
}

/** A conversation: question, answer and a typing indicator that animates on hover. */
function SupportArt() {
  return (
    <div className="flex w-full flex-col gap-2.5">
      <div className="w-4/5 rounded-2xl rounded-bl-md border border-white/8 bg-white/[0.05] p-3.5">
        <div className="h-1.5 w-11/12 rounded-full bg-white/20" />
        <div className="mt-2 h-1.5 w-7/12 rounded-full bg-white/12" />
      </div>
      <div className="ml-auto w-3/5 rounded-2xl rounded-br-md bg-brand p-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
        <div className="h-1.5 w-10/12 rounded-full bg-white/50" />
        <div className="mt-2 h-1.5 w-1/2 rounded-full bg-white/30" />
      </div>
      <div className="flex w-fit gap-1 rounded-full border border-white/8 bg-white/[0.05] px-3 py-2.5">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            className="size-1.5 rounded-full bg-lime/80 [animation-play-state:paused] group-hover:animate-bounce group-hover:[animation-play-state:running]"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
