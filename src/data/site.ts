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
