import { useId, useRef, useState, type KeyboardEvent } from 'react'
import type { FaqItem } from '../../types'
import { cn } from '../../utils/dom'

interface AccordionProps {
  items: FaqItem[]
  /** Item opened on first render. */
  defaultOpenId?: string | null
}

/**
 * Single-open accordion following the WAI-ARIA pattern: buttons inside headings,
 * aria-expanded/aria-controls, and Arrow/Home/End keys to move between items.
 * Closed panels stay in the DOM (good for SEO) but are hidden from focus and
 * assistive technology through `visibility`.
 */
export function Accordion({ items, defaultOpenId = null }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId)
  const baseId = useId()
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = items.length - 1
    const targets: Record<string, number> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    const target = targets[event.key]
    if (target === undefined) return
    event.preventDefault()
    buttonsRef.current[target]?.focus()
  }

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const isOpen = openId === item.id
        const buttonId = `${baseId}-button-${item.id}`
        const panelId = `${baseId}-panel-${item.id}`

        return (
          <div key={item.id} className="group">
            <h3 className="font-sans">
              <button
                ref={(element) => {
                  buttonsRef.current[index] = element
                }}
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-[1.0625rem] font-semibold text-ink transition-colors hover:text-brand md:text-lg"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'relative grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ease-out-expo',
                    isOpen ? 'border-brand bg-brand text-white' : 'border-line text-brand group-hover:border-brand/40',
                  )}
                >
                  <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
                  <span
                    className={cn(
                      'absolute h-3.5 w-0.5 rounded-full bg-current transition-transform duration-300 ease-out-expo',
                      isOpen && 'scale-y-0',
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              className={cn(
                'grid transition-[grid-template-rows,visibility] duration-400 ease-out-expo',
                isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
              )}
            >
              {/*
                min-h-0 is what lets the 0fr row collapse: a grid item's automatic minimum
                height is its content unless it is a scroll container. overflow: clip is not
                one (on purpose), so the minimum has to be reset explicitly.
              */}
              <div className="min-h-0 overflow-clip-safe">
                <div className="max-w-2xl pr-12 pb-7">
                  <p className="leading-relaxed text-slate">{item.answer}</p>
                  {item.link && (
                    <a
                      href={item.link.href}
                      className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors after:absolute after:-inset-x-2 after:-inset-y-3 hover:decoration-brand"
                    >
                      {item.link.label}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
