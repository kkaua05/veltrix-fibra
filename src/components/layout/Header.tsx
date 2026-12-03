import { MapPin } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { NAV_ITEMS } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useScrolled } from '../../hooks/useScrolled'
import type { SectionId } from '../../types'
import { cn, scrollToSection } from '../../utils/dom'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { Container } from './Container'
import { MobileMenu } from './MobileMenu'

const NAV_IDS = NAV_ITEMS.map((item) => item.id)
export const BRAND_LINK_ID = 'brand-link'

export function Header() {
  const scrolled = useScrolled(16)
  const activeId = useActiveSection(NAV_IDS)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useLockBodyScroll(menuOpen)
  useFocusTrap(headerRef, menuOpen, { onEscape: closeMenu, moveFocus: false })

  // The mobile menu makes no sense on large screens: close it if the viewport grows.
  useEffect(() => {
    if (!menuOpen) return
    const media = window.matchMedia('(min-width: 64rem)')
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [menuOpen])

  const navigateFromMenu = useCallback((id: SectionId) => {
    setMenuOpen(false)
    // Let the scroll lock release before scrolling.
    window.setTimeout(() => scrollToSection(id), 30)
  }, [])

  const solid = scrolled || menuOpen

  return (
    <header ref={headerRef} data-solid={solid} className="theme-dark fixed inset-x-0 top-0 z-50 isolate">
      {/* Kept on its own layer: a backdrop-filter on <header> would become the containing
          block of the fixed mobile menu and collapse it to the header height. */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 -z-10 border-b border-white/10 bg-brand-950/85 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-500 ease-out-expo',
          solid ? 'opacity-100' : 'opacity-0',
        )}
      />
      <Container className="flex h-(--header-height) items-center justify-between gap-4">
        <a id={BRAND_LINK_ID} href="#inicio" className="-m-1 block rounded-lg p-1 pointer-coarse:py-1.5" aria-label="VELTRIX FIBRA, ir para o início">
          <Logo />
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative inline-flex h-10 items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-300 xl:px-4 pointer-coarse:h-11',
                      isActive ? 'text-white' : 'text-white/70 hover:text-white',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-3.5 bottom-0.5 h-0.5 origin-left rounded-full bg-lime transition-transform duration-500 ease-out-expo xl:inset-x-4',
                        isActive ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <Button href="#cobertura" variant="ghost-light" size="sm" icon={MapPin}>
              Consultar cobertura
            </Button>
          </div>
          <div className="hidden sm:block">
            <Button href="#planos" size="sm">
              Assine agora
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="relative grid size-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span
                className={cn(
                  'absolute left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-out-expo',
                  menuOpen ? 'top-1.5 rotate-45' : 'top-0',
                )}
              />
              <span
                className={cn(
                  'absolute top-1.5 left-0 h-0.5 rounded-full bg-current transition-[opacity,width] duration-300',
                  menuOpen ? 'w-0 opacity-0' : 'w-3.5 opacity-100',
                )}
              />
              <span
                className={cn(
                  'absolute left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-out-expo',
                  menuOpen ? 'top-1.5 -rotate-45' : 'top-3',
                )}
              />
            </span>
          </button>
        </div>
      </Container>

      <MobileMenu open={menuOpen} activeId={activeId} onNavigate={navigateFromMenu} />
    </header>
  )
}
