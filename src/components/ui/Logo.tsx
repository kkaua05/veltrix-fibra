import { cn } from '../../utils/dom'

interface LogoProps {
  tone?: 'on-dark' | 'on-light'
  className?: string
}

/**
 * VELTRIX FIBRA lockup. The mark is a "V" whose right stroke continues as a
 * fiber strand, with light (lime) shining at its tip.
 */
export function Logo({ tone = 'on-dark', className }: LogoProps) {
  const onDark = tone === 'on-dark'

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className={cn('size-8 shrink-0', onDark ? 'text-white' : 'text-brand')} />
      <span className="flex items-baseline gap-1.5 font-display leading-none">
        <span className={cn('text-[1.0625rem] font-bold tracking-[0.08em]', onDark ? 'text-white' : 'text-ink')}>
          VELTRIX
        </span>{' '}
        <span className={cn('text-[0.6875rem] font-medium tracking-[0.3em]', onDark ? 'text-white/60' : 'text-slate')}>
          FIBRA
        </span>
      </span>
    </span>
  )
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5.5 8 15 25.5 24.5 9"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="26.6" cy="5.4" r="5" fill="#B9FC01" opacity="0.22" />
      <circle cx="26.6" cy="5.4" r="2.9" fill="#B9FC01" />
    </svg>
  )
}
