import { m, type Variants } from 'motion/react'
import { Building2, Cable, MapPin, Users } from 'lucide-react'
import { Container } from '../layout/Container'
import { HeroVisual } from '../hero/HeroVisual'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'

const HERO_POINTS = [
  { icon: Cable, label: 'Tecnologia em fibra óptica' },
  { icon: Users, label: 'Conexão para toda a família' },
  { icon: Building2, label: 'Planos residenciais e empresariais' },
]

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

const sequence: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}

const rise: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT_EXPO } },
}

/**
 * The headline is the LCP element: it moves but never starts invisible, so the
 * browser can count it on the first paint instead of at the end of a fade.
 */
const settle: Variants = {
  hidden: { y: 18 },
  show: { y: 0, transition: { duration: 1.1, ease: EASE_OUT_EXPO } },
}

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="theme-dark relative isolate overflow-clip-safe bg-brand-900 text-white">
      {/* Backdrop: brand light field + technical grid */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_78%_38%,#0131CD_0%,rgb(1_49_205/0)_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_10%_100%,rgb(1_49_205/0.45)_0%,rgb(1_49_205/0)_70%)]" />
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(70%_60%_at_60%_40%,#000_20%,transparent_75%)]" />
        {/* Blend into the highlights band so there is no seam on tall screens */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-brand-900" />
      </div>

      <Container className="grid grid-cols-1 items-center gap-8 pt-28 pb-10 sm:pt-32 lg:min-h-[min(100svh,58rem)] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-12 xl:gap-4 lg:pt-32 lg:pb-12">
        <m.div variants={sequence} initial="hidden" animate="show" className="max-w-2xl">
          <m.div variants={rise}>
            <Badge dot>INTERNET 100% FIBRA ÓPTICA</Badge>
          </m.div>

          <m.h1
            variants={settle}
            id="hero-title"
            className="mt-7 text-[2.5rem] leading-[1.02] font-bold tracking-[-0.045em] xs:text-[3.25rem] sm:text-6xl xl:text-[4.6rem]"
          >
            Seu mundo merece uma conexão <span className="text-lime">sem limites.</span>
          </m.h1>

          <m.p variants={rise} className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-white/75 sm:text-xl sm:leading-relaxed">
            Mais velocidade para trabalhar, jogar, assistir e viver tudo o que a internet pode oferecer. Descubra uma
            conexão feita para acompanhar seu ritmo.
          </m.p>

          <m.div variants={rise} className="mt-9 flex flex-col gap-3 xs:flex-row">
            <Button href="#planos" size="lg">
              Conhecer planos
            </Button>
            <Button href="#cobertura" size="lg" variant="outline-light" icon={MapPin}>
              Ver cobertura
            </Button>
          </m.div>

          <m.ul variants={rise} className="mt-10 flex flex-col gap-3 text-sm text-white/75 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {HERO_POINTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5">
                <span className="grid size-7 place-items-center rounded-full bg-white/[0.07] text-lime">
                  <Icon aria-hidden="true" className="size-3.5" strokeWidth={2.25} />
                </span>
                {label}
              </li>
            ))}
          </m.ul>
        </m.div>

        <HeroVisual />
      </Container>
    </section>
  )
}
