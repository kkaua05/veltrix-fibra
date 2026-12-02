import type { Plan } from '../types'

/**
 * Demonstrative plans created exclusively for this portfolio.
 * Prices and features do not represent a real offer.
 */
export const PLANS: Plan[] = [
  {
    id: 'start',
    name: 'Start',
    speedMbps: 300,
    tagline: 'Ideal para navegar e assistir',
    features: ['100% fibra óptica', 'Conexão para o dia a dia', 'Suporte especializado'],
    priceCents: 7990,
  },
  {
    id: 'pro',
    name: 'Pro',
    speedMbps: 600,
    tagline: 'Ideal para famílias conectadas',
    features: ['100% fibra óptica', 'Streaming e jogos', 'Wi-Fi para vários dispositivos'],
    priceCents: 9990,
    featured: true,
  },
  {
    id: 'ultra',
    name: 'Ultra',
    speedMbps: 900,
    tagline: 'Ideal para quem exige mais',
    features: ['100% fibra óptica', 'Alta velocidade', 'Trabalho, jogos e entretenimento'],
    priceCents: 12990,
  },
]

export const MAX_SPEED_MBPS = Math.max(...PLANS.map((plan) => plan.speedMbps))

export function getPlan(id: Plan['id']): Plan {
  const plan = PLANS.find((item) => item.id === id)
  if (!plan) throw new Error(`Plano desconhecido: ${id}`)
  return plan
}
