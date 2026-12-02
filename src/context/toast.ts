import { createContext, useContext } from 'react'

export interface ToastValue {
  notify: (message: string) => void
}

export const ToastContext = createContext<ToastValue | null>(null)

export function useToast(): ToastValue {
  const value = useContext(ToastContext)
  if (!value) throw new Error('useToast precisa estar dentro de <ToastProvider>.')
  return value
}
