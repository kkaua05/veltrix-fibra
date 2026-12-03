import { Container } from '../layout/Container'
import { CABLE_LAYERS } from '../../data/technology'
import { FiberCable } from '../technology/FiberCable'
import { Reveal } from '../ui/Reveal'

export function Technology() {
  return (
    <section
      id="tecnologia"
      aria-labelledby="technology-title"
      className="theme-dark relative isolate overflow-clip-safe bg-brand-900 py-24 text-white md:py-32"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]" />
        <div className="absolute right-0 bottom-0 h-[36rem] w-[48rem] translate-x-1/4 translate-y-1/4 bg-[radial-gradient(closest-side,rgb(1_49_205/0.7),transparent)]" />
      </div>

      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-9">
            <h2
              id="technology-title"
              className="text-[2.25rem] leading-[1.04] font-bold tracking-[-0.04em] xs:text-[2.75rem] md:text-6xl lg:text-[4.25rem]"
            >
              A tecnologia que conecta você <span className="text-lime">ao futuro.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <p className="text-base leading-relaxed text-mist md:text-lg">
              Uma infraestrutura desenvolvida para proporcionar uma experiência de conexão moderna, rápida e preparada
              para acompanhar suas necessidades.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16 md:mt-20">
          <p className="mb-6 text-sm text-white/60 md:mb-8">
            Por dentro de um cabo de fibra óptica, da camada externa até o núcleo:
          </p>
          <FiberCable />
        </Reveal>

        <ol className="mt-12 grid gap-x-8 gap-y-8 xs:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {CABLE_LAYERS.map((layer, index) => (
            <Reveal as="li" key={layer.title} delay={index * 0.07} className="flex gap-4 border-t border-white/12 pt-6">
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-full border border-lime/60 font-display text-xs font-semibold text-lime"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="font-sans text-base font-semibold">{layer.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mist">{layer.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
