import { m } from 'motion/react'
import { BriefcaseBusiness, Gamepad2, Gauge, House, Tv, Video, type LucideIcon } from 'lucide-react'

/**
 * "Uma conexão. Infinitas possibilidades." drawn literally: a single lime
 * fiber enters the router and splits into strands that reach everyday uses.
 * Coordinates live in a 640×560 viewBox; HTML nodes are positioned in % of
 * the same box so text and icons stay crisp at every size.
 */

const VIEW_W = 640
const VIEW_H = 560
const SPLIT = { x: 306, y: 262 }
const STRAND_END_X = 468

interface Destination {
  label: string
  icon: LucideIcon
  y: number
}

const DESTINATIONS: Destination[] = [
  { label: 'Streaming', icon: Tv, y: 84 },
  { label: 'Jogos online', icon: Gamepad2, y: 173 },
  { label: 'Home office', icon: BriefcaseBusiness, y: 262 },
  { label: 'Videochamadas', icon: Video, y: 351 },
  { label: 'Casa conectada', icon: House, y: 440 },
]

const strandPath = (y: number) =>
  `M${SPLIT.x} ${SPLIT.y} C ${SPLIT.x + 78} ${SPLIT.y}, ${STRAND_END_X - 86} ${y}, ${STRAND_END_X} ${y}`

const INCOMING_PATH = 'M-60 548 C 110 548, 250 536, 250 392'
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const
const pct = (value: number, total: number) => `${(value / total) * 100}%`

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[640/560] w-full max-w-[36rem] lg:max-w-none" aria-hidden="true">
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <defs>
          <radialGradient id="hero-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#3D63FF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#3D63FF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="router-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2F5BFF" />
            <stop offset="0.45" stopColor="#0131CD" />
            <stop offset="1" stopColor="#061A57" />
          </linearGradient>
          <linearGradient id="router-sheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="0.35" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="strand" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="incoming-fade" gradientUnits="userSpaceOnUse" x1="-40" y1="0" x2="190" y2="0">
            <stop offset="0" stopColor="#B9FC01" stopOpacity="0" />
            <stop offset="1" stopColor="#B9FC01" stopOpacity="1" />
          </linearGradient>
          <filter id="soft-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="led-glow" x="-200%" y="-400%" width="500%" height="900%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        {/* Ambient glow and signal rings */}
        <circle cx="250" cy="262" r="250" fill="url(#hero-glow)" />
        <circle cx="250" cy="262" r="150" stroke="#FFFFFF" strokeOpacity="0.07" />
        <circle cx="250" cy="262" r="215" stroke="#FFFFFF" strokeOpacity="0.05" strokeDasharray="2 8" />
        {[0, 2, 4].map((delay) => (
          <circle
            key={delay}
            cx="250"
            cy="262"
            r="170"
            stroke="#B9FC01"
            strokeOpacity="0.35"
            className="motion-only animate-ring"
            style={{ transformBox: 'fill-box', transformOrigin: 'center', animationDelay: `${delay}s`, opacity: 0 }}
          />
        ))}

        {/* Incoming fiber: one strand of light */}
        <m.path
          d={INCOMING_PATH}
          stroke="url(#incoming-fade)"
          strokeOpacity="0.45"
          strokeWidth="10"
          strokeLinecap="round"
          filter="url(#soft-blur)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: 0.35 }}
        />
        <m.path
          d={INCOMING_PATH}
          stroke="url(#incoming-fade)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: 0.35 }}
        />
        <path
          d={INCOMING_PATH}
          pathLength={100}
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="12 120"
          className="motion-only animate-fiber"
          style={{ animationDelay: '1.6s', strokeDashoffset: 12 }}
        />

        {/* Strands fanning out */}
        {DESTINATIONS.map((destination, index) => (
          <g key={destination.label}>
            <m.path
              d={strandPath(destination.y)}
              stroke="url(#strand)"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 1.05 + index * 0.07 }}
            />
            <path
              d={strandPath(destination.y)}
              pathLength={100}
              stroke="#B9FC01"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="12 120"
              className="motion-only animate-fiber"
              style={{ animationDelay: `${2.1 + index * 0.22}s`, strokeDashoffset: 12 }}
            />
          </g>
        ))}

        {/* Router */}
        <m.g
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: 0.15 }}
        >
          <ellipse cx="250" cy="398" rx="78" ry="11" fill="#04103A" opacity="0.7" filter="url(#soft-blur)" />
          <rect x="196" y="140" width="108" height="250" rx="46" fill="url(#router-body)" />
          <rect x="196" y="140" width="108" height="250" rx="46" fill="url(#router-sheen)" />
          <rect x="196.5" y="140.5" width="107" height="249" rx="45.5" stroke="#FFFFFF" strokeOpacity="0.22" />
          {/* Vents */}
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={226 + col * 12 + (row % 2) * 6}
                cy={178 + row * 10}
                r="1.6"
                fill="#FFFFFF"
                fillOpacity="0.28"
              />
            )),
          )}
          {/* Engraved mark */}
          <path
            d="M236 254 250 280 264 256"
            stroke="#FFFFFF"
            strokeOpacity="0.32"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Status LED */}
          <rect x="236" y="350" width="28" height="4" rx="2" fill="#B9FC01" filter="url(#led-glow)" />
          <rect x="236" y="350" width="28" height="4" rx="2" fill="#B9FC01" className="animate-led" />
          {/* Splitter port */}
          <circle cx={SPLIT.x} cy={SPLIT.y} r="5" fill="#061A57" stroke="#FFFFFF" strokeOpacity="0.5" />
          <circle cx={SPLIT.x} cy={SPLIT.y} r="2" fill="#B9FC01" />
        </m.g>

        {/* Wi-Fi arcs */}
        {[18, 32, 46].map((radius, index) => {
          const dx = radius * Math.SQRT1_2
          return (
            <path
              key={radius}
              d={`M${250 - dx} ${118 - dx} A ${radius} ${radius} 0 0 1 ${250 + dx} ${118 - dx}`}
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="3"
              strokeLinecap="round"
              className="animate-led"
              style={{ animationDelay: `${index * 0.25}s` }}
            />
          )
        })}
        <circle cx="250" cy="118" r="3.5" fill="#FFFFFF" fillOpacity="0.8" />
      </svg>

      {/* Destinations (HTML for crisp icons and text) */}
      {DESTINATIONS.map((destination, index) => {
        const Icon = destination.icon
        return (
          <m.div
            key={destination.label}
            className="absolute flex -translate-y-1/2 items-center gap-2.5"
            style={{ left: pct(STRAND_END_X, VIEW_W), top: pct(destination.y, VIEW_H) }}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 1.45 + index * 0.07 }}
          >
            <span className="grid size-8 place-items-center rounded-full border border-white/20 bg-brand-950/70 text-white shadow-[0_0_0_4px_rgb(255_255_255/0.03)] backdrop-blur-sm sm:size-10">
              <Icon className="size-4 sm:size-[1.125rem]" strokeWidth={1.75} />
            </span>
            <span className="hidden text-sm font-medium whitespace-nowrap text-white/80 sm:inline lg:hidden xl:inline">{destination.label}</span>
          </m.div>
        )
      })}

      {/* Floating speed chip */}
      <m.div
        className="absolute top-[84%] left-[43%]"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.9 }}
      >
        <div className="animate-float flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-2.5 pr-4 shadow-[0_20px_40px_-16px_rgb(4_16_58/0.8)] backdrop-blur-md xl:p-3 xl:pr-5">
          <span className="grid size-8 place-items-center rounded-xl bg-lime text-ink xl:size-10">
            <Gauge className="size-4 xl:size-5" strokeWidth={2} />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.6875rem] text-white/65 xl:text-xs">Planos de até</span>
            <span className="block font-display text-sm font-semibold text-white xl:text-base">900 Mega</span>
          </span>
        </div>
      </m.div>
    </div>
  )
}
