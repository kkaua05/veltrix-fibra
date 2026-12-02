import type { ReactNode } from 'react'
import { cn } from '../../utils/dom'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  id: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center' | 'split'
  tone?: 'light' | 'dark'
  className?: string
}

/**
 * Section title + supporting text. `split` places the description beside the
 * title on large screens, used to vary the rhythm between sections.
 */
export function SectionHeading({ id, title, description, align = 'left', tone = 'light', className }: SectionHeadingProps) {
  const isDark = tone === 'dark'

  return (
    <Reveal
      className={cn(
        align === 'center' && 'mx-auto max-w-3xl text-center',
        align === 'left' && 'max-w-3xl',
        align === 'split' && 'grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8',
        className,
      )}
    >
      <h2
        id={id}
        className={cn(
          'text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] xs:text-[2.375rem] md:text-5xl lg:text-[3.25rem]',
          isDark ? 'text-white' : 'text-ink',
          align === 'split' && 'lg:col-span-7',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-base leading-relaxed md:text-lg',
            isDark ? 'text-mist' : 'text-slate',
            align === 'split' ? 'max-w-md lg:col-span-4 lg:col-start-9 lg:pb-1.5' : 'mt-5',
            align === 'center' && 'mx-auto max-w-xl',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
