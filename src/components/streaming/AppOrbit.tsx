import { AnimatePresence, m, type Variants } from 'motion/react'
import type { CSSProperties } from 'react'
import { STREAMING_APPS } from '../../data/streaming'
import { cn } from '../../utils/dom'
import { revealViewport } from '../../utils/viewport'

/**
 * One fiber reaches the VELTRIX hub and branches into a spoke per app, the
 * same "one connection, endless possibilities" motif as the hero. Geometry lives
 * in a 600×420 viewBox; the icons are HTML positioned in % of the same box.
 * Apps sit on an ellipse at 22.5° + k·45°, so the incoming fiber passes between
 * two icons instead of through one.
 */

const VIEW_W = 600
const VIEW_H = 420
const CENTER = { x: 300, y: 210 }
const ORBIT = { rx: 215, ry: 150 }
const HUB_RADIUS = 46
const TILE_SIZE = 76
// Straight along the hub's axis: exactly halfway between the two left icons.
const INCOMING_PATH = `M0 ${CENTER.y} H ${CENTER.x - HUB_RADIUS}`
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

const pct = (value: number, total: number) => `${(value / total) * 100}%`

const NODES = STREAMING_APPS.map((app, index) => {
  const angle = ((22.5 + index * 45) * Math.PI) / 180
  const x = CENTER.x + ORBIT.rx * Math.cos(angle)
  const y = CENTER.y + ORBIT.ry * Math.sin(angle)
  // Spokes start at the hub edge, not at its center.
  const length = Math.hypot(x - CENTER.x, y - CENTER.y)
  const startX = CENTER.x + ((x - CENTER.x) / length) * HUB_RADIUS
  const startY = CENTER.y + ((y - CENTER.y) / length) * HUB_RADIUS
  return { app, index, x, y, spoke: `M${startX.toFixed(1)} ${startY.toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)}` }
})

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (index: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.25 + index * 0.06 },
  }),
}

const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (index: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.55 + index * 0.06 },
  }),
}

type CSSVariables = CSSProperties & Record<`--${string}`, string>

interface AppOrbitProps {
  speedMbps: number
}

/** Pulse period: faster plans pulse faster, on a square-root curve so Ultra stays calm. */
function pulseDuration(speedMbps: number): number {
  return Number((3.2 * Math.sqrt(300 / speedMbps)).toFixed(2))
}

export function AppOrbit({ speedMbps }: AppOrbitProps) {
  const style: CSSVariables = { '--pulse-duration': `${pulseDuration(speedMbps)}s` }

  return (
    <m.div
      className="@container relative mx-auto aspect-[600/420] w-full max-w-[40rem]"
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport(0.35)}
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        <defs>
          <radialGradient id="orbit-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#3D63FF" stopOpacity="0.5" />
            <stop offset="1" stopColor="#3D63FF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="orbit-hub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2F5BFF" />
            <stop offset="1" stopColor="#061A57" />
          </linearGradient>
          <linearGradient id="orbit-incoming" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="130" y2="0">
            <stop offset="0" stopColor="#B9FC01" stopOpacity="0" />
            <stop offset="1" stopColor="#B9FC01" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="orbit-incoming-pulse" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="130" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="1" />
          </linearGradient>
          <filter id="orbit-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* Ambient glow, orbit track and signal rings */}
        <ellipse cx={CENTER.x} cy={CENTER.y} rx="260" ry="200" fill="url(#orbit-glow)" />
        <ellipse
          cx={CENTER.x}
          cy={CENTER.y}
          rx={ORBIT.rx}
          ry={ORBIT.ry}
          stroke="#FFFFFF"
          strokeOpacity="0.09"
          strokeDasharray="2 7"
        />
        <circle cx={CENTER.x} cy={CENTER.y} r="82" stroke="#FFFFFF" strokeOpacity="0.07" />
        {[0, 2, 4].map((delay) => (
          <circle
            key={delay}
            cx={CENTER.x}
            cy={CENTER.y}
            r="96"
            stroke="#B9FC01"
            strokeOpacity="0.3"
            className="motion-only animate-ring"
            style={{ transformBox: 'fill-box', transformOrigin: 'center', animationDelay: `${delay}s`, opacity: 0 }}
          />
        ))}

        {/* Incoming fiber */}
        <path d={INCOMING_PATH} stroke="url(#orbit-incoming)" strokeOpacity="0.45" strokeWidth="10" filter="url(#orbit-blur)" />
        <path d={INCOMING_PATH} stroke="url(#orbit-incoming)" strokeWidth="3" strokeLinecap="round" />
        <path
          d={INCOMING_PATH}
          pathLength={100}
          stroke="url(#orbit-incoming-pulse)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="12 120"
          className="motion-only animate-fiber"
          style={{ animationDuration: 'var(--pulse-duration)', strokeDashoffset: 12 }}
        />

        {/* One spoke per app, pulses sweeping around the orbit */}
        {NODES.map(({ app, index, spoke }) => (
          <g key={app.id}>
            <m.path d={spoke} stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.5" variants={draw} custom={index} />
            <path
              d={spoke}
              pathLength={100}
              stroke="#B9FC01"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="14 120"
              className="motion-only animate-fiber"
              style={{
                animationDuration: 'var(--pulse-duration)',
                animationDelay: `calc(var(--pulse-duration) * ${(index / NODES.length).toFixed(3)})`,
                strokeDashoffset: 14,
              }}
            />
          </g>
        ))}

        {/* Hub */}
        <circle cx={CENTER.x} cy={CENTER.y} r={HUB_RADIUS + 8} stroke="#B9FC01" strokeOpacity="0.45" />
        <circle cx={CENTER.x} cy={CENTER.y} r={HUB_RADIUS} fill="url(#orbit-hub)" />
        <circle cx={CENTER.x} cy={CENTER.y} r={HUB_RADIUS - 0.5} stroke="#FFFFFF" strokeOpacity="0.25" />
      </svg>

      {/* Live speed readout inside the hub */}
      <div
        aria-hidden="true"
        className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center leading-none"
        style={{ left: pct(CENTER.x, VIEW_W), top: pct(CENTER.y, VIEW_H) }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={speedMbps}
            className="font-display text-[max(13px,3.4cqw)] font-bold tracking-tight text-white"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          >
            {speedMbps}
          </m.span>
        </AnimatePresence>
        <span className="mt-[0.4cqw] text-[max(7px,1.6cqw)] font-semibold tracking-[0.12em] text-lime">MEGA</span>
      </div>

      {/* App icons */}
      <ul aria-label="Apps de streaming e música" className="absolute inset-0">
        {NODES.map(({ app, index, x, y }) => {
          const tooltipBelow = y < CENTER.y
          return (
            <m.li
              key={app.id}
              className="group absolute -translate-x-1/2 -translate-y-1/2 hover:z-20"
              style={{ left: pct(x, VIEW_W), top: pct(y, VIEW_H), width: pct(TILE_SIZE, VIEW_W) }}
              variants={popIn}
              custom={index}
            >
              <img
                src={app.logo}
                alt={app.name}
                width={192}
                height={192}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full rounded-[24%] shadow-[0_14px_30px_-10px_rgb(0_0_0/0.7)] ring-1 ring-white/15 transition-[scale,box-shadow] duration-300 ease-out-expo group-hover:scale-110 group-hover:shadow-[0_0_0_3px_rgb(185_252_1/0.5),0_18px_40px_-12px_rgb(0_0_0/0.8)]"
              />
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-lg border border-white/10 bg-ink/90 px-2.5 py-1.5 text-center text-xs whitespace-nowrap opacity-0 shadow-lg backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100',
                  tooltipBelow ? 'top-full mt-2' : 'bottom-full mb-2',
                )}
              >
                <span className="block font-semibold text-white">{app.name}</span>
                <span className="block text-[0.6875rem] text-white/60">{app.category}</span>
              </span>
            </m.li>
          )
        })}
      </ul>
    </m.div>
  )
}
