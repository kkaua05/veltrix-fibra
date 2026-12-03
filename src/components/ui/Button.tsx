import type { LucideIcon } from 'lucide-react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/dom'

export type ButtonVariant = 'primary' | 'brand' | 'outline-light' | 'outline-brand' | 'ghost-light'
export type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-lime text-ink hover:bg-lime-300 hover:shadow-glow',
  brand: 'bg-brand text-white hover:bg-brand-600 hover:shadow-lift',
  'outline-light': 'border border-white/25 text-white hover:border-white/50 hover:bg-white/8',
  'outline-brand': 'border border-brand/30 text-brand hover:border-brand hover:bg-brand hover:text-white',
  'ghost-light': 'text-white/80 hover:bg-white/8 hover:text-white',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-10 gap-2 px-4 py-2 text-sm pointer-coarse:min-h-11',
  md: 'min-h-12 gap-2 px-6 py-2.5 text-[0.9375rem]',
  lg: 'min-h-14 gap-2.5 px-7 py-3 text-base',
}

interface BaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: LucideIcon
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

type AsButton = BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { href?: undefined }
type AsLink = BaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & { href: string }

export type ButtonProps = AsButton | AsLink

function buttonClasses({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: Pick<BaseProps, 'variant' | 'size' | 'fullWidth' | 'className'> = {}): string {
  return cn(
    'group/button inline-flex items-center justify-center rounded-full leading-tight font-semibold select-none',
    'transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out-expo',
    'hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]',
    'disabled:pointer-events-none disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    fullWidth ? 'w-full text-center text-balance' : 'whitespace-nowrap',
    className,
  )
}

export function Button(props: ButtonProps) {
  const { variant, size, icon: Icon, fullWidth, className, children, ...rest } = props
  const classes = buttonClasses({ variant, size, fullWidth, className })
  const content = (
    <>
      {Icon && (
        <Icon
          aria-hidden="true"
          className="size-[1.15em] shrink-0 transition-transform duration-300 ease-out-expo group-hover/button:-translate-y-px"
        />
      )}
      <span>{children}</span>
    </>
  )

  if (rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    )
  }

  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  )
}
