import { HIGHLIGHTS } from '../../data/highlights'
import { Container } from '../layout/Container'
import { Reveal } from '../ui/Reveal'

/** Four-point band closing the hero. A pulse of light runs along its fiber line. */
export function Highlights() {
  return (
    <section aria-labelledby="highlights-title" className="theme-dark relative bg-brand-900 pb-16 text-white sm:pb-20">
      <h2 id="highlights-title" className="sr-only">
        Diferenciais da VELTRIX FIBRA
      </h2>
      <Container>
        <div className="relative">
          <div aria-hidden="true" className="relative h-px overflow-clip-safe bg-white/12">
            <span className="motion-only animate-scan absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-transparent via-lime to-transparent" />
          </div>
          <ul className="grid gap-x-8 gap-y-8 pt-10 xs:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {HIGHLIGHTS.map(({ icon: Icon, title, description }, index) => (
              <Reveal
                as="li"
                key={title}
                delay={index * 0.07}
                className="flex gap-4 lg:border-l lg:border-white/10 lg:px-7 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.05] text-lime">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-sans text-[0.9375rem] font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-mist">{description}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
