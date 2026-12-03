import { Check, LoaderCircle, Search } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from 'react'
import { COVERAGE_FIRST_FIELD_ID } from '../../context/PlanSelectionProvider'
import type { Plan } from '../../types'
import {
  formatCep,
  sanitizeAddressNumber,
  validateAddressNumber,
  validateCep,
} from '../../utils/validators'
import { Button } from '../ui/Button'
import { TextField } from '../ui/TextField'

interface CoverageFormProps {
  loading: boolean
  selectedPlan: Plan | null
  /** Focus the CEP field on mount (used after "Fazer nova consulta"). */
  focusOnMount?: boolean
  onSubmit: (cep: string, number: string) => void
}

interface FieldErrors {
  cep: string | null
  number: string | null
}

const NO_ERRORS: FieldErrors = { cep: null, number: null }

export function CoverageForm({ loading, selectedPlan, focusOnMount = false, onSubmit }: CoverageFormProps) {
  const [cep, setCep] = useState('')
  const [number, setNumber] = useState('')
  const [noNumber, setNoNumber] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>(NO_ERRORS)
  const cepRef = useRef<HTMLInputElement>(null)
  const numberRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (focusOnMount) cepRef.current?.focus({ preventScroll: true })
  }, [focusOnMount])

  const onCepChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = formatCep(event.target.value)
    setCep(value)
    // Once an error is shown, re-validate live so it disappears as soon as it is fixed.
    if (errors.cep) setErrors((current) => ({ ...current, cep: validateCep(value) }))
  }

  // Enter (or the keyboard's "next" key) on a valid CEP moves on to the number
  // instead of submitting a half-filled form and flagging the field the user has
  // not reached yet. With the number already filled, Enter submits as usual.
  const onCepKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
    if (noNumber || number.trim() || validateCep(cep)) return
    event.preventDefault()
    numberRef.current?.focus()
  }

  const onNumberChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = sanitizeAddressNumber(event.target.value)
    setNumber(value)
    if (errors.number) setErrors((current) => ({ ...current, number: validateAddressNumber(value, noNumber) }))
  }

  const onNoNumberChange = (event: ChangeEvent<HTMLInputElement>) => {
    const checked = event.target.checked
    setNoNumber(checked)
    if (checked) {
      setNumber('')
      setErrors((current) => ({ ...current, number: null }))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return

    const nextErrors: FieldErrors = {
      cep: validateCep(cep),
      number: validateAddressNumber(number, noNumber),
    }
    setErrors(nextErrors)

    if (nextErrors.cep) return cepRef.current?.focus()
    if (nextErrors.number) return numberRef.current?.focus()
    onSubmit(cep, noNumber ? 'S/N' : number.trim())
  }

  return (
    <form noValidate onSubmit={handleSubmit} aria-busy={loading} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <TextField
          ref={cepRef}
          id={COVERAGE_FIRST_FIELD_ID}
          label="CEP"
          name="cep"
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="00000-000"
          maxLength={9}
          value={cep}
          enterKeyHint="next"
          onChange={onCepChange}
          onKeyDown={onCepKeyDown}
          onBlur={() => cep && setErrors((current) => ({ ...current, cep: validateCep(cep) }))}
          error={errors.cep}
          required
          readOnly={loading}
        />
        <TextField
          ref={numberRef}
          id="coverage-number"
          label="Número"
          name="numero"
          inputMode="text"
          autoComplete="off"
          placeholder={noNumber ? 'Sem número' : 'Ex.: 120'}
          enterKeyHint="search"
          value={number}
          onChange={onNumberChange}
          onBlur={() => number && setErrors((current) => ({ ...current, number: validateAddressNumber(number, noNumber) }))}
          error={errors.number}
          disabled={noNumber}
          required={!noNumber}
          readOnly={loading}
        />
      </div>

      <label className="flex min-h-11 w-fit cursor-pointer items-center gap-3 text-sm text-white/80 select-none">
        <span className="relative grid size-5 shrink-0 place-items-center">
          <input
            type="checkbox"
            checked={noNumber}
            onChange={onNoNumberChange}
            disabled={loading}
            className="peer size-5 cursor-pointer appearance-none rounded-md border border-white/30 bg-white/[0.06] transition-colors hover:border-white/55 checked:border-lime checked:bg-lime disabled:cursor-not-allowed disabled:opacity-50"
          />
          <Check
            aria-hidden="true"
            strokeWidth={3.5}
            className="pointer-events-none absolute size-3.5 text-ink opacity-0 transition-opacity peer-checked:opacity-100"
          />
        </span>
        Endereço sem número
      </label>

      {selectedPlan && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm">
          <span className="text-white/70">
            Plano escolhido:{' '}
            <strong className="font-semibold text-white">
              {selectedPlan.name}, {selectedPlan.speedMbps} Mega
            </strong>
          </span>
          <a
            href="#planos"
            className="relative rounded-sm font-semibold text-lime underline-offset-4 after:absolute after:-inset-x-2 after:-inset-y-3 hover:underline"
          >
            Trocar plano
          </a>
        </div>
      )}

      <Button type="submit" size="lg" fullWidth icon={loading ? LoaderCircle : Search} disabled={loading} className={loading ? '[&_svg]:animate-spin' : undefined}>
        {loading ? 'Consultando disponibilidade…' : 'Consultar disponibilidade'}
      </Button>
    </form>
  )
}
