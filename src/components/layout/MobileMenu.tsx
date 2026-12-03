import { AnimatePresence, m } from 'motion/react'
import { MapPin } from 'lucide-react'
import type { MouseEvent } from 'react'
import { NAV_ITEMS } from '../../data/navigation'
import type { SectionId } from '../../types'
import { cn } from '../../utils/dom'
import { Button } from '../ui/Button'

interface MobileMenuProps {
  open: boolean
  activeId: SectionId
  onNavigate: (id: SectionId) => void
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function MobileMenu({ open, activeId, onNavigate }: MobileMenuProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault()
    onNavigate(id)
  }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          className="fixed inset-x-0 top-(--header-height) bottom-0 overflow-y-auto overscroll-contain bg-brand-950 lg:hidden"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
        >
          <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto flex min-h-full max-w-xl flex-col px-4 pt-6 pb-10 xs:px-6">
            <nav aria-label="Menu">
              <ul>
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeId === item.id
                  return (
                    <m.li
                      key={item.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: EASE_OUT_EXPO, delay: 0.05 + index * 0.045 }}
                      className="border-b border-white/10"
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => handleClick(event, item.id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={cn(
                          'flex items-center justify-between py-5 font-display text-2xl font-semibold tracking-tight transition-colors',
                          isActive ? 'text-white' : 'text-white/70 hover:text-white',
                        )}
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            'size-2 rounded-full transition-colors',
                            isActive ? 'bg-lime shadow-[0_0_12px_rgb(185_252_1/0.8)]' : 'bg-white/15',
                          )}
                        />
                      </a>
                    </m.li>
                  )
                })}
              </ul>
            </nav>

            <m.div
              className="mt-10 grid gap-3"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO, delay: 0.3 }}
            >
              <Button href="#planos" size="lg" fullWidth onClick={(event) => handleClick(event, 'planos')}>
                Assine agora
              </Button>
              <Button
                href="#cobertura"
                size="lg"
                variant="outline-light"
                icon={MapPin}
                fullWidth
                onClick={(event) => handleClick(event, 'cobertura')}
              >
                Consultar cobertura
              </Button>
            </m.div>

            <p className="mt-auto pt-10 text-xs leading-relaxed text-white/45">
              VELTRIX FIBRA é uma marca fictícia criada para portfólio.
            </p>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
