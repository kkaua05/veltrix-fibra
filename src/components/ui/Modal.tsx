import { AnimatePresence, m } from 'motion/react'
import { X } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { cn } from '../../utils/dom'

interface ModalProps {
  open: boolean
  onClose: () => void
  labelledBy: string
  describedBy?: string
  /** Use `on-dark` when the dialog starts with a dark header. */
  closeTone?: 'on-light' | 'on-dark'
  children: ReactNode
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

/** Accessible dialog: focus trap, Escape to close, scroll lock and focus restoration. */
export function Modal({
  open,
  onClose,
  labelledBy,
  describedBy,
  closeTone = 'on-light',
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDialogElement>(null)

  useLockBodyScroll(open)
  useFocusTrap(panelRef, open, { onEscape: onClose })

  return createPortal(
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-3 xs:p-4 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div aria-hidden="true" className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} />
          <m.dialog
            ref={panelRef}
            open
            aria-modal="true"
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
            tabIndex={-1}
            className="relative m-0 max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-[1.75rem] border-0 bg-white p-0 text-ink shadow-lift outline-none"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            <button
              type="button"
              onClick={onClose}
              className={cn(
                'absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full transition-colors pointer-coarse:size-11',
                closeTone === 'on-dark'
                  ? 'text-white/80 [--ring:var(--color-lime)] hover:bg-white/15 hover:text-white'
                  : 'text-slate hover:bg-cloud hover:text-ink',
              )}
              aria-label="Fechar"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
            {children}
          </m.dialog>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
