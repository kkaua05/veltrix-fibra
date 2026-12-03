import { BENEFITS, type Benefit } from '../../data/benefits'
import { cn } from '../../utils/dom'
import { BenefitArt } from '../benefits/BenefitArt'
import { Container } from '../layout/Container'
import { StreamingShowcase } from '../streaming/StreamingShowcase'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Bento layout, by position:
 *  lg: [ speed (2 cols) ][ stability ]
 *      [ fiber ][ support ][ (tall)  ]
 *  md: speed and support span both columns.
 */
const LAYOUT: Record<Benefit['art'], { cell: string; art: string }> = {
  speed: {
    cell: 'md:col-span-2 lg:col-start-1 lg:row-start-1',
    art: 'absolute top-8 right-7 w-1/2 sm:right-8 lg:w-[55%]',
  },
  stability: {
    cell: 'lg:col-start-3 lg:row-span-2 lg:row-start-1',
    // In flow: the artwork takes the free height of the tall card.
    art: 'relative -mx-4 flex flex-1 items-center py-4 sm:-mx-5',
  },
  fiber: {
    cell: 'lg:col-start-1 lg:row-start-2',
    art: 'absolute -top-6 -right-6 size-40',
  },
  support: {
    cell: 'md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-2',
    art: 'absolute top-7 right-7 w-44 sm:right-8 sm:w-52 lg:w-44 xl:w-52',
  },
}

export function Benefits() {
  return (
    <section
      id="beneficios"
      aria-labelledby="benefits-title"
      className="theme-dark relative isolate overflow-clip-safe bg-ink py-24 text-white md:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(1_49_205/0.28),transparent)]"
      />
      <Container>
        <SectionHeading
          id="benefits-title"
          tone="dark"
          align="split"
          title="Mais do que internet. Uma experiência completa."
          description="Velocidade é só o começo. Cuidamos de cada parte da sua conexão, do cabo que chega à sua casa ao atendimento quando você precisa."
        />

        <ul className="mt-14 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon
            const layout = LAYOUT[benefit.art]
            const isTall = benefit.art === 'stability'
            return (
              <Reveal as="li" key={benefit.title} delay={index * 0.08} className={layout.cell}>
                <article
                  className={cn(
                    'group relative flex h-full flex-col overflow-clip-safe rounded-card border border-white/8 bg-surface p-7 transition-[border-color,background-color] duration-500 ease-out-expo hover:border-white/20 hover:bg-surface-2 sm:p-8',
                    isTall ? 'min-h-[26rem] lg:min-h-full' : 'min-h-[19rem]',
                  )}
                >
                  <BenefitArt art={benefit.art} className={layout.art} />
                  <div className={cn('relative', isTall ? 'pt-2' : 'mt-auto pt-24')}>
                    <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-lime transition-[background-color,color,border-color,transform] duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                      <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight sm:text-[1.375rem]">{benefit.title}</h3>
                    <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-mist">{benefit.description}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ul>

        <StreamingShowcase />
      </Container>
    </section>
  )
}
