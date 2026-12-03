import type { LucideIcon } from 'lucide-react'

export type SectionId = 'inicio' | 'planos' | 'beneficios' | 'tecnologia' | 'cobertura' | 'depoimentos' | 'faq'

export interface NavItem {
  id: SectionId
  label: string
}

export type PlanId = 'start' | 'pro' | 'ultra'

export interface Plan {
  id: PlanId
  name: string
  speedMbps: number
  tagline: string
  features: string[]
  /** Monthly price in cents, avoids floating point issues. */
  priceCents: number
  featured?: boolean
}

export interface IconItem {
  icon: LucideIcon
  title: string
  description: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  link?: { label: string; href: `#${SectionId}` }
}

export interface Testimonial {
  id: string
  name: string
  city: string
  quote: string
  rating: 1 | 2 | 3 | 4 | 5
  context: string
}

export interface StreamingApp {
  id: string
  name: string
  category: string
  /** URL of the optimized logo, resolved by Vite. */
  logo: string
}

export interface LifestyleScene {
  /** URL of the transparent WebP cut-out, resolved by Vite. */
  image: string
  width: number
  height: number
  chip: { icon: LucideIcon; title: string; detail: string }
}

export type CoverageStatus = 'available' | 'unavailable'

export interface CoverageResult {
  status: CoverageStatus
  cep: string
  number: string
}
