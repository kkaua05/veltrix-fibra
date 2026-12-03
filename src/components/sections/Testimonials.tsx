import { TESTIMONIALS } from '../../data/testimonials'
import type { Testimonial } from '../../types'
import { cn } from '../../utils/dom'
import { Container } from '../layout/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { StarRating } from '../ui/StarRating'

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
}

function TestimonialCard({ testimonial, featured }: { testimonial: Testimonial; featured: boolean }) {
  return (
    <figure
      className={cn(
        'relative flex h-full flex-col overflow-clip-safe',
        featured
          ? 'theme-dark rounded-panel bg-brand p-8 text-white sm:p-12'
          : 'rounded-card border border-line bg-white p-7 shadow-card sm:p-8',
      )}
    >
      {featured && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -bottom-24 size-80 rounded-full bg-[radial-gradient(circle,rgb(61_99_255/0.9),transparent_65%)]" />
          <svg viewBox="0 0 400 240" className="absolute right-0 bottom-0 w-4/5 max-w-md" fill="none">
            <path d="M400 80 C 300 80, 280 200, 120 200" stroke="#FFFFFF" strokeOpacity="0.14" />
            <path d="M400 120 C 320 120, 300 220, 180 220" stroke="#B9FC01" strokeOpacity="0.35" />
          </svg>
        </div>
      )}

      <div className="relative flex items-center justify-between gap-4">
        <StarRating
          rating={testimonial.rating}
          filledClassName={featured ? 'fill-lime text-lime' : undefined}
          emptyClassName={featured ? 'fill-transparent text-white/30' : undefined}
        />
        <span className={cn('text-xs font-medium', featured ? 'text-white/65' : 'text-slate')}>{testimonial.context}</span>
      </div>

      <blockquote
        className={cn(
          'relative mt-6 flex-1',
          featured
            ? 'font-display text-xl leading-snug font-medium tracking-tight sm:text-2xl lg:text-[1.75rem] lg:leading-[1.35]'
            : 'text-base leading-relaxed text-ink/85',
        )}
      >
        <p>“{testimonial.quote}”</p>
      </blockquote>

      <figcaption className="relative mt-8 flex items-center gap-3.5">
        <span
          aria-hidden="true"
          className={cn(
            'grid size-11 place-items-center rounded-full font-display text-sm font-semibold',
            featured ? 'bg-lime text-ink' : 'bg-brand/8 text-brand',
          )}
        >
          {initials(testimonial.name)}
        </span>
        <span>
          <span className={cn('block font-semibold', featured ? 'text-white' : 'text-ink')}>{testimonial.name}</span>
          <span className={cn('block text-sm', featured ? 'text-white/70' : 'text-slate')}>{testimonial.city}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export function Testimonials() {
  const [featured, ...others] = TESTIMONIALS

  return (
    <section id="depoimentos" aria-labelledby="testimonials-title" className="bg-cloud py-24 md:py-32">
      <Container>
        <SectionHeading
          id="testimonials-title"
          align="split"
          title="Quem se conecta, sente a diferença."
          description="Histórias do dia a dia de quem trocou a espera pela velocidade da fibra."
        />

        <div className="mt-14 grid gap-5 md:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <TestimonialCard testimonial={featured} featured />
          </Reveal>
          {others.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={0.08 * (index + 1)} className="lg:col-span-5">
              <TestimonialCard testimonial={testimonial} featured={false} />
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-sm text-slate">
          Depoimentos fictícios, criados para demonstração. Nomes e cidades não correspondem a pessoas ou lugares reais.
        </p>
      </Container>
    </section>
  )
}
