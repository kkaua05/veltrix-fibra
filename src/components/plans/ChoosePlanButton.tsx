import { Check } from 'lucide-react'
import { Button, type ButtonSize, type ButtonVariant } from '../ui/Button'

interface ChoosePlanButtonProps {
  planName: string
  selected: boolean
  onChoose: () => void
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
}

/**
 * The "choose plan" action, shared by the plan cards and the streaming simulator
 * so the same action always has the same name and behavior. The visible label is
 * always part of the accessible name (WCAG 2.5.3).
 */
export function ChoosePlanButton({ planName, selected, onChoose, ...buttonProps }: ChoosePlanButtonProps) {
  return (
    <Button {...buttonProps} onClick={onChoose} icon={selected ? Check : undefined}>
      {selected ? (
        <>
          Plano escolhido<span className="sr-only"> ({planName}), ver resumo</span>
        </>
      ) : (
        `Escolher ${planName}`
      )}
    </Button>
  )
}
