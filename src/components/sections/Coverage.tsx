import { CoverageCard } from '../coverage/CoverageCard'
import { Container } from '../layout/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const STEPS = [
  { title: 'Informe o CEP e o número', description: 'Os mesmos dados que você usaria para receber uma entrega.' },
  { title: 'Aguarde a simulação', description: 'A consulta acontece no seu navegador, sem enviar nada para servidor algum.' },
  { title: 'Veja o resultado', description: 'Endereço atendido? É só escolher o plano ideal para você.' },
]

export function Coverage() {
  return (
    <section id="cobertura" aria-labelledby="coverage-title" className="relative bg-white py-24 md:py-32">
      <Container className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-4">
          <SectionHeading
            id="coverage-title"
            title="Sua região já está conectada?"
            description="Consulte a disponibilidade da VELTRIX FIBRA no seu endereço."
          />

          <ol className="mt-12 space-y-7">
            {STEPS.map((step, index) => (
              <Reveal as="li" key={step.title} delay={0.1 + index * 0.08} className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-brand/20 bg-brand/5 font-display text-sm font-semibold text-brand"
                >
                  {index + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-sans text-base font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-slate">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <CoverageCard />
        </Reveal>
      </Container>
    </section>
  )
}
