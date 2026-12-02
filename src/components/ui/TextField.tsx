import { CircleAlert } from 'lucide-react'
import type { InputHTMLAttributes, Ref } from 'react'
import { cn } from '../../utils/dom'

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id: string
  label: string
  error?: string | null
  hint?: string
  ref?: Ref<HTMLInputElement>
}

/** Labeled input for dark surfaces with inline, announced error messages. */
export function TextField({ id, label, error, hint, className, ref, ...inputProps }: TextFieldProps) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-white">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'h-13 w-full rounded-xl border bg-white/[0.06] px-4 text-base text-white placeholder:text-white/35',
          'transition-[border-color,background-color,box-shadow] duration-200',
          'hover:bg-white/[0.09] focus:bg-white/[0.09] focus:outline-none focus-visible:outline-none',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error
            ? 'border-danger focus:shadow-[0_0_0_3px_rgb(255_155_155/0.25)]'
            : 'border-white/15 focus:border-lime focus:shadow-[0_0_0_3px_rgb(185_252_1/0.2)]',
        )}
        {...inputProps}
      />
      {hint && !error && (
        <p id={hintId} className="mt-2 text-xs text-white/55">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-sm text-danger">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}
