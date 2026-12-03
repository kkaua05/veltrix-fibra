import deezer from '../assets/apps/deezer.webp?no-inline'
import disney from '../assets/apps/disney.webp?no-inline'
import globo from '../assets/apps/globo.webp?no-inline'
import hbo from '../assets/apps/hbo.webp?no-inline'
import netflix from '../assets/apps/netflix.webp?no-inline'
import paramount from '../assets/apps/paramount.webp?no-inline'
import prime from '../assets/apps/prime.webp?no-inline'
import spotify from '../assets/apps/spotify.webp?no-inline'
import type { StreamingApp } from '../types'

// `?no-inline`: always emit files. Small icons would otherwise be inlined as base64
// into the main bundle, slowing the first load for images that sit below the fold.

/**
 * Popular apps used to illustrate what the connection is for. Third-party brands
 * belong to their owners; the fictional VELTRIX FIBRA has no partnership with them.
 * Order alternates dark and colorful icons so the orbit stays visually balanced.
 */
export const STREAMING_APPS: StreamingApp[] = [
  { id: 'netflix', name: 'Netflix', category: 'Séries e filmes', logo: netflix },
  { id: 'globoplay', name: 'Globoplay', category: 'TV, novelas e esportes', logo: globo },
  { id: 'spotify', name: 'Spotify', category: 'Música e podcasts', logo: spotify },
  { id: 'prime-video', name: 'Prime Video', category: 'Séries e filmes', logo: prime },
  { id: 'max', name: 'HBO Max', category: 'Séries e filmes', logo: hbo },
  { id: 'paramount-plus', name: 'Paramount+', category: 'Filmes e esportes', logo: paramount },
  { id: 'deezer', name: 'Deezer', category: 'Música', logo: deezer },
  { id: 'disney-plus', name: 'Disney+', category: 'Filmes e séries', logo: disney },
]
