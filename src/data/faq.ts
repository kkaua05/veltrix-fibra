import type { FaqItem } from '../types'

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'instalacao',
    question: 'Como funciona a instalação?',
    answer:
      'Depois da contratação, um técnico agenda a visita, leva o cabo de fibra até o seu endereço, instala o equipamento e configura o Wi-Fi junto com você. Como este é um projeto demonstrativo, nenhuma instalação real é agendada.',
  },
  {
    id: 'fibra',
    question: 'O que é internet de fibra óptica?',
    answer:
      'É uma conexão em que os dados viajam como pulsos de luz dentro de fios de vidro muito finos. Comparada aos cabos metálicos, a fibra sofre menos interferência e suporta velocidades mais altas.',
  },
  {
    id: 'dispositivos',
    question: 'Posso utilizar vários dispositivos?',
    answer:
      'Sim. Celulares, computadores, TVs, consoles e dispositivos de casa inteligente podem ficar conectados ao mesmo tempo. Quanto mais aparelhos em uso simultâneo, maior a velocidade recomendada.',
  },
  {
    id: 'escolher-plano',
    question: 'Como escolher o melhor plano?',
    answer:
      'Pense em quantas pessoas usam a internet e no que fazem com ela. O Start atende bem quem navega e assiste a vídeos. O Pro foi pensado para famílias com streaming e jogos. O Ultra é para quem trabalha, joga e assiste ao mesmo tempo.',
    link: { label: 'Comparar planos', href: '#planos' },
  },
  {
    id: 'disponibilidade',
    question: 'Como consultar a disponibilidade?',
    answer:
      'Na seção de cobertura, informe o CEP e o número do endereço. Nesta demonstração o resultado é simulado no seu navegador, e nenhum dado é enviado ou armazenado.',
    link: { label: 'Consultar cobertura', href: '#cobertura' },
  },
  {
    id: 'suporte',
    question: 'Como funciona o suporte?',
    answer:
      'O atendimento é feito por especialistas em conexão, que ajudam desde dúvidas sobre o Wi-Fi até visitas técnicas quando necessário. Os canais exibidos no rodapé são demonstrativos.',
  },
]
