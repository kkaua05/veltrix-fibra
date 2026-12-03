import { NAV_ITEMS } from '../../data/navigation'
import { PLANS } from '../../data/plans'
import { SITE, SOCIAL_NETWORKS } from '../../data/site'
import { useToast } from '../../context/toast'
import { Logo } from '../ui/Logo'
import { SocialIcon } from '../ui/SocialIcon'
import { Container } from './Container'
import { StudioCredit } from './StudioCredit'

const CURRENT_YEAR = new Date().getFullYear()

// Touch screens get 44px rows (Apple/Google guideline); mouse users keep the compact list.
const linkClass =
  'inline-flex items-center rounded-sm text-sm text-mist transition-colors duration-200 hover:text-white pointer-coarse:min-h-11 pointer-coarse:min-w-11'
const listClass = 'mt-5 space-y-3.5 pointer-coarse:mt-3 pointer-coarse:space-y-0'

function ColumnTitle({ children, id }: { children: string; id?: string }) {
  return (
    <h2 id={id} className="font-sans text-sm font-semibold text-white">
      {children}
    </h2>
  )
}

export function Footer() {
  const { notify } = useToast()

  return (
    <footer className="theme-dark relative overflow-clip-safe bg-ink text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-400/60 to-transparent"
      />
      {/* Extra bottom space on phones so the floating "back to top" button never covers the studio credit */}
      <Container className="pt-20 pb-24 sm:pb-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a href="#inicio" className="-m-1 inline-flex rounded-lg p-1 pointer-coarse:py-1.5" aria-label="VELTRIX FIBRA, ir para o início">
              <Logo />
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-mist">{SITE.description}</p>
            <p className="mt-4 font-display text-sm font-medium text-white">{SITE.slogan}</p>

            <ul className="mt-8 flex gap-2" aria-label="Redes sociais (demonstrativas)">
              {SOCIAL_NETWORKS.map((network) => (
                <li key={network.id}>
                  <button
                    type="button"
                    onClick={() =>
                      notify(`O ${network.label} da VELTRIX FIBRA é demonstrativo: a marca é fictícia e não tem perfis reais.`)
                    }
                    aria-label={`${network.label} (perfil demonstrativo)`}
                    className="grid size-11 place-items-center rounded-full border border-white/10 text-white/75 transition-[color,border-color,background-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-lime/50 hover:bg-white/5 hover:text-lime"
                  >
                    <SocialIcon network={network.id} className="size-[1.125rem]" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
            <nav aria-labelledby="footer-nav-title">
              <ColumnTitle id="footer-nav-title">Navegação</ColumnTitle>
              <ul className={listClass}>
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-plans-title">
              <ColumnTitle id="footer-plans-title">Planos</ColumnTitle>
              <ul className={listClass}>
                {PLANS.map((plan) => (
                  <li key={plan.id}>
                    <a href="#planos" className={linkClass}>
                      {plan.name} {plan.speedMbps} Mega
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div id="atendimento" className="col-span-2 scroll-mt-28 sm:col-span-1">
              <ColumnTitle>Atendimento</ColumnTitle>
              <ul className={listClass}>
                <li>
                  <a href="#faq" className={linkClass}>
                    Dúvidas frequentes
                  </a>
                </li>
                <li>
                  <a href="#cobertura" className={linkClass}>
                    Consultar cobertura
                  </a>
                </li>
              </ul>
              <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
                <div>
                  <dt className="text-xs text-white/50">Telefone (demonstrativo)</dt>
                  <dd className="mt-0.5 text-mist">{SITE.demoPhone}</dd>
                </div>
                <div>
                  <dt className="text-xs text-white/50">E-mail (demonstrativo)</dt>
                  <dd className="mt-0.5 break-all text-mist">{SITE.demoEmail}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="space-y-2 text-xs leading-relaxed text-white/50">
            <p>© {CURRENT_YEAR} VELTRIX FIBRA. Projeto de portfólio.</p>
            <p className="max-w-xl">
              VELTRIX FIBRA é uma marca fictícia. Planos, preços, depoimentos e contatos desta página são
              demonstrativos e não representam uma empresa, oferta ou pessoa real.
            </p>
          </div>
          <StudioCredit />
        </div>
      </Container>
    </footer>
  )
}
