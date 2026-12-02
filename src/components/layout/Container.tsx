import type { ReactNode } from 'react'
import { cn } from '../../utils/dom'

interface ContainerProps {
  className?: string
  children: ReactNode
}

/** Page width and side gutters shared by every section. */
export function Container({ className, children }: ContainerProps) {
  return <div className={cn('mx-auto w-full max-w-[78rem] px-4 xs:px-6 lg:px-8', className)}>{children}</div>
}
