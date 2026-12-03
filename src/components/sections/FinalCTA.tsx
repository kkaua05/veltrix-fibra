import { MapPin } from 'lucide-react'
import { PeopleStage } from '../cta/PeopleStage'
import { Container } from '../layout/Container'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

/** Strands entering from both edges and converging toward the message. */
const LEFT_STRANDS = [70, 190, 300, 410, 530]

function ConvergingFibers() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 600"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      fill="none"
    >
      <defs>
        <linearGradient id="cta-strand-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cta-strand-right" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="cta-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3D63FF" stopOpacity="0.85" />
          <stop offset="1" stopColor="#3D63FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="720" cy="300" rx="560" ry="280" fill="url(#cta-glow)" />
      {LEFT_STRANDS.map((y, index) => {
        const left = `M-20 ${y} C 220 ${y}, 300 300, 470 300`
        const right = `M1460 ${600 - y} C 1220 ${600 - y}, 1140 300, 970 300`
        return (
          <g key={y}>
            <path d={left} stroke="url(#cta-strand-left)" strokeWidth="1.5" />
            <path d={right} stroke="url(#cta-strand-right)" strokeWidth="1.5" />
            <path
              d={left}
              pathLength={100}
              stroke="#B9FC01"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="12 120"
              className="motion-only animate-fiber"
              style={{ animationDelay: `${index * 0.45}s`, animationDuration: '4.2s', strokeDashoffset: 12 }}
            />
            <path
              d={right}
              pathLength={100}
              stroke="#B9FC01"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="12 120"
              className="motion-only animate-fiber"
              style={{ animationDelay: `${0.2 + index * 0.45}s`, animationDuration: '4.2s', strokeDashoffset: 12 }}
            />
          </g>
        )
      })}
    </svg>
  )
}

/**
 * Closing call to action. The message stays centered (as the brief asks) and two
 * people enjoying the connection frame it, resting on the section's bottom edge.
 */
export function FinalCTA() {
  return (
    <section
      aria-labelledby="cta-title"
      className="theme-dark relative isolate overflow-clip-safe bg-brand pt-24 text-white md:pt-32 xl:pt-0"
    >
      <ConvergingFibers />
      <Container className="relative xl:flex xl:min-h-[42rem] xl:items-center">
        <Reveal className="relative z-10 mx-auto text-center xl:max-w-[40rem] xl:py-28">
          <h2
            id="cta-title"
            className="mx-auto max-w-4xl text-[2.375rem] leading-[1.04] font-bold tracking-[-0.045em] xs:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[3.75rem]"
          >
            Pronto para experimentar uma nova conexão?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
            Escolha seu plano e descubra uma nova forma de estar conectado.
          </p>
          <div className="mt-11 flex flex-col justify-center gap-3 xs:flex-row">
            <Button href="#planos" size="lg">
              Escolher meu plano
            </Button>
            <Button href="#cobertura" size="lg" variant="outline-light" icon={MapPin}>
              Consultar cobertura
            </Button>
          </div>
        </Reveal>

        <PeopleStage />
      </Container>
    </section>
  )
}
