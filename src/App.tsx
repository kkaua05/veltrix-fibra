import { LazyMotion, MotionConfig } from 'motion/react'
import { BackToTop } from './components/layout/BackToTop'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { PlanModal } from './components/plans/PlanModal'
import { Benefits } from './components/sections/Benefits'
import { Coverage } from './components/sections/Coverage'
import { FAQ } from './components/sections/FAQ'
import { FinalCTA } from './components/sections/FinalCTA'
import { Hero } from './components/sections/Hero'
import { Highlights } from './components/sections/Highlights'
import { Plans } from './components/sections/Plans'
import { Technology } from './components/sections/Technology'
import { Testimonials } from './components/sections/Testimonials'
import { PlanSelectionProvider } from './context/PlanSelectionProvider'
import { ToastProvider } from './context/ToastProvider'
import { usePauseOffscreenAnimations } from './hooks/usePauseOffscreenAnimations'

const loadMotionFeatures = () => import('./utils/motion-features').then((module) => module.default)

export default function App() {
  usePauseOffscreenAnimations()

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotionFeatures} strict>
        <ToastProvider>
          <PlanSelectionProvider>
            <a
              href="#conteudo"
              className="fixed top-3 left-3 z-[80] -translate-y-24 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink shadow-lg transition-transform focus-visible:translate-y-0"
            >
              Pular para o conteúdo
            </a>
            <Header />
            <main id="conteudo" tabIndex={-1} className="outline-none">
              <Hero />
              <Highlights />
              <Plans />
              <Benefits />
              <Technology />
              <Coverage />
              <Testimonials />
              <FAQ />
              <FinalCTA />
            </main>
            <Footer />
            <BackToTop />
            <PlanModal />
          </PlanSelectionProvider>
        </ToastProvider>
      </LazyMotion>
    </MotionConfig>
  )
}
