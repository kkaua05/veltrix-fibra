import { CircleCheck, MapPinOff, RotateCcw } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { CoverageResult, Plan } from '../../types'
import { cn } from '../../utils/dom'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'

interface CoverageResultViewProps {
  result: CoverageResult
  selectedPlan: Plan | null
  onReset: () => void
}

export function CoverageResultView({ result, selectedPlan, onReset }: CoverageResultViewProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const available = result.status === 'available'
  const address = (
    <>
      CEP <strong className="font-semibold whitespace-nowrap text-white">{result.cep}</strong>, número{' '}
      <strong className="font-semibold text-white">{result.number}</strong>
    </>
  )

  // Move focus to the result so keyboard and screen reader users land on it.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  const Icon = available ? CircleCheck : MapPinOff

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <span
          className={cn(
            'grid size-14 place-items-center rounded-2xl',
            available ? 'bg-lime text-ink shadow-glow' : 'border border-white/15 bg-white/[0.06] text-white',
          )}
        >
          <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
        </span>
        <Badge tone="muted-light">RESULTADO SIMULADO</Badge>
      </div>

      <h4
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 rounded-md font-display text-2xl leading-tight font-semibold tracking-tight outline-none sm:text-[1.75rem]"
      >
        {available ? 'Boa notícia: endereço atendido na simulação' : 'Endereço fora da área nesta simulação'}
      </h4>

      {available ? (
        <div className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-mist">
          <p>Nesta demonstração, o {address} aparece dentro da área de cobertura da VELTRIX FIBRA.</p>
          {selectedPlan ? (
            <p>
              O plano <strong className="font-semibold text-white">{selectedPlan.name}</strong> ({selectedPlan.speedMbps}{' '}
              Mega) estaria disponível neste endereço. Num site real, você seguiria para a contratação; aqui a
              demonstração termina.
            </p>
          ) : (
            <p>Agora é só escolher o plano com a velocidade ideal para a sua casa.</p>
          )}
        </div>
      ) : (
        <div className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-mist">
          <p>Nesta demonstração, o {address} aparece fora da área de cobertura.</p>
          <p>
            Como a VELTRIX FIBRA é uma marca fictícia, nenhum endereço tem cobertura real. Teste outro CEP para ver como o
            resultado positivo aparece.
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 xs:flex-row">
        {available && !selectedPlan && (
          <Button href="#planos" size="lg">
            Ver planos
          </Button>
        )}
        {available && selectedPlan && (
          <Button href="#planos" size="lg" variant="outline-light">
            Trocar de plano
          </Button>
        )}
        <Button
          onClick={onReset}
          size="lg"
          icon={RotateCcw}
          variant={available ? 'outline-light' : 'primary'}
        >
          Fazer nova consulta
        </Button>
      </div>
    </div>
  )
}
