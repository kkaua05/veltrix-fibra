import { Activity, Headset, Lightbulb, Zap } from 'lucide-react'
import type { IconItem } from '../types'

export type BenefitArt = 'speed' | 'stability' | 'fiber' | 'support'

export interface Benefit extends IconItem {
  art: BenefitArt
}

export const BENEFITS: Benefit[] = [
  {
    icon: Zap,
    art: 'speed',
    title: 'Velocidade de verdade',
    description:
      'Velocidade para baixar arquivos, assistir em alta definição e jogar online sem ficar olhando a barra carregar.',
  },
  {
    icon: Activity,
    art: 'stability',
    title: 'Conexão estável',
    description:
      'A fibra óptica sofre menos interferência do que cabos metálicos, então sua conexão se mantém constante ao longo do dia.',
  },
  {
    icon: Lightbulb,
    art: 'fiber',
    title: 'Tecnologia em fibra óptica',
    description: 'Seus dados viajam como pulsos de luz por fios de vidro, da rede até dentro da sua casa.',
  },
  {
    icon: Headset,
    art: 'support',
    title: 'Atendimento especializado',
    description: 'Uma equipe que entende de conexão e explica sem complicar, da instalação ao suporte do dia a dia.',
  },
]
