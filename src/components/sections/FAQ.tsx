import { MessageCircle } from 'lucide-react'
import { FAQ_ITEMS } from '../../data/faq'
import { Container } from '../layout/Container'
import { Accordion } from '../ui/Accordion'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-24 md:py-32">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="faq-title"
              title="Tire suas dúvidas."
              description="Respostas rápidas sobre instalação, planos e atendimento."
            />
            <Reveal delay={0.1} className="mt-10 hidden rounded-card bg-cloud p-6 lg:block">
              <MessageCircle aria-hidden="true" className="size-6 text-brand" strokeWidth={1.75} />
              <p className="mt-4 font-semibold text-ink">Ficou com alguma dúvida?</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate">
                Os canais de atendimento desta demonstração estão no rodapé.
              </p>
              <Button href="#atendimento" variant="outline-brand" size="sm" className="mt-5">
                Ver canais de atendimento
              </Button>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.05} className="lg:col-span-8">
          <Accordion items={FAQ_ITEMS} defaultOpenId={FAQ_ITEMS[0].id} />
        </Reveal>
      </Container>
    </section>
  )
}
