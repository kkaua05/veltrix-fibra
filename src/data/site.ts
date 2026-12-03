import zynkLogo192 from '../assets/brand/zynk-logo-192.webp?no-inline'
import zynkLogo96 from '../assets/brand/zynk-logo-96.webp?no-inline'

/**
 * Brand information. Every contact below is explicitly demonstrative:
 * VELTRIX FIBRA is a fictional brand created for a portfolio.
 */
export const SITE = {
  name: 'VELTRIX FIBRA',
  slogan: 'Uma conexão. Infinitas possibilidades.',
  description: 'Internet 100% fibra óptica para casas e empresas que não querem esperar a página carregar.',
  demoPhone: '(00) 0000-0000',
  demoEmail: 'atendimento@veltrixfibra.example',
} as const

export type SocialNetwork = 'instagram' | 'youtube' | 'linkedin'

export const SOCIAL_NETWORKS: { id: SocialNetwork; label: string }[] = [
  { id: 'instagram', label: 'Instagram' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'linkedin', label: 'LinkedIn' },
]

/** Studio that designed and built this project (real, unlike the fictional brand). */
export const STUDIO_CREDIT = {
  name: 'ZYNK',
  descriptor: 'Soluções Digitais',
  handle: '@zynk.solutions',
  url: 'https://www.instagram.com/zynk.solutions/',
  logo: { src: zynkLogo96, src2x: zynkLogo192 },
} as const
