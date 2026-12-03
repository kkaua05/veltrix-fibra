import { Headphones, Video } from 'lucide-react'
import homeOffice from '../assets/people/home-office.webp?no-inline'
import music from '../assets/people/music.webp?no-inline'
import type { LifestyleScene } from '../types'

/**
 * Lifestyle cut-outs for the final call to action. Backgrounds were removed with
 * an AI segmentation pipeline; the photos are decorative and are never presented
 * as customers or attached to testimonials.
 */
export const LIFESTYLE_SCENES = {
  homeOffice: {
    image: homeOffice,
    width: 522,
    height: 397,
    chip: { icon: Video, title: 'Home office', detail: 'Videochamada sem travar' },
  },
  music: {
    image: music,
    width: 485,
    height: 562,
    chip: { icon: Headphones, title: 'Música e streaming', detail: 'Sem pausas para carregar' },
  },
} satisfies Record<string, LifestyleScene>
