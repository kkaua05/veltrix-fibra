import { AnimatePresence, m } from 'motion/react'
import { Info, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ToastContext } from './toast'

const TOAST_DURATION_MS = 4500

interface ToastMessage {
  id: number
  text: string
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const nextId = useRef(0)

  const notify = useCallback((text: string) => {
    nextId.current += 1
    setToast({ id: nextId.current, text })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), TOAST_DURATION_MS)
    return () => window.clearTimeout(timer)
  }, [toast])

  const value = useMemo(() => ({ notify }), [notify])

  return (
    <ToastContext value={value}>
      {children}
      {/* The live region stays mounted so screen readers announce new messages. */}
      <output
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-20 z-[70] flex justify-center px-4 sm:bottom-6"
      >
        <AnimatePresence>
          {toast && (
            <m.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="theme-dark pointer-events-auto flex max-w-md items-start gap-3 rounded-2xl border border-white/10 bg-surface/95 py-3 pr-2 pl-4 text-sm text-white shadow-2xl backdrop-blur-md"
            >
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-lime" />
              <p className="leading-relaxed text-white/90">{toast.text}</p>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="relative -my-1 grid size-8 shrink-0 place-items-center rounded-full after:absolute after:-inset-1.5 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Fechar aviso"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </m.div>
          )}
        </AnimatePresence>
      </output>
    </ToastContext>
  )
}
