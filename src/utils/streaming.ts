/**
 * Theoretical usage estimates for a given plan speed. They use the nominal
 * speed and ignore Wi-Fi, device and server limits, and the UI says so.
 */

/** Bandwidth commonly recommended by streaming services for one 4K stream. */
export const MBPS_PER_4K_STREAM = 25
/** Typical size of a full HD movie download. */
export const HD_MOVIE_GB = 4
/** Typical size of a modern console/PC game. */
export const GAME_GB = 50

const MEGABITS_PER_GIGABYTE = 8000

export function concurrent4kStreams(speedMbps: number): number {
  return Math.floor(speedMbps / MBPS_PER_4K_STREAM)
}

export function downloadSeconds(sizeGB: number, speedMbps: number): number {
  if (speedMbps <= 0) throw new RangeError('A velocidade precisa ser maior que zero.')
  return (sizeGB * MEGABITS_PER_GIGABYTE) / speedMbps
}

/**
 * Glanceable duration in pt-BR, precise enough for an estimate:
 * under a minute → "53 s"; under an hour → "7 min"; otherwise → "1 h 5 min".
 */
export function formatDuration(totalSeconds: number): string {
  const seconds = Math.max(1, Math.round(totalSeconds))
  if (seconds < 60) return `${seconds} s`

  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const restMinutes = minutes % 60
  return restMinutes === 0 ? `${hours} h` : `${hours} h ${restMinutes} min`
}
