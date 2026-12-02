/** Layers of a fiber optic cable, from the outside in. */
export interface CableLayer {
  title: string
  description: string
  /** Marker position in the 1200×280 viewBox. */
  markerX: number
  layerTop: number
}

export const CABLE_LAYERS: CableLayer[] = [
  {
    title: 'Capa protetora',
    description: 'Protege o cabo contra impactos, umidade e sol.',
    markerX: 340,
    layerTop: 74,
  },
  {
    title: 'Revestimento',
    description: 'Amortece e preserva a fibra de vidro.',
    markerX: 570,
    layerTop: 96,
  },
  {
    title: 'Casca de vidro',
    description: 'Reflete a luz de volta para o centro do fio.',
    markerX: 830,
    layerTop: 114,
  },
  {
    title: 'Núcleo',
    description: 'Um fio de vidro mais fino que um cabelo, por onde a luz viaja.',
    markerX: 1035,
    layerTop: 134,
  },
]
