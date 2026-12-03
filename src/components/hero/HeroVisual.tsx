import { m } from 'motion/react'
import type { CSSProperties } from 'react'
import { BriefcaseBusiness, Gamepad2, Gauge, House, Tv, Video, type LucideIcon } from 'lucide-react'
import router346 from '../../assets/router/router-346.webp?no-inline'
import router693 from '../../assets/router/router-693.webp'

/**
 * "Uma conexão. Infinitas possibilidades." drawn literally: a single lime
 * fiber reaches the router and splits into strands that reach everyday uses.
 * Coordinates live in a 640×560 viewBox; the router photo and the HTML nodes
 * are positioned in % of the same box, so everything stays aligned and crisp.
 */

const VIEW_W = 640
const VIEW_H = 560
const STRAND_END_X = 468

/** Router photo (transparent cut-out, 693×484) placed in viewBox units. */
const ROUTER = { x: 0, y: 150, width: 430, height: (430 * 484) / 693 }

/**
 * Points measured on the cut-out, as fractions of its box. Strands start at a
 * point hidden behind the body, so they emerge from the back like real cables.
 */
const ROUTER_ANCHORS = {
  base: { x: 0.5563, y: 0.9917 },
  split: { x: 0.7, y: 0.6 },
  leds: [
    { x: 0.1694, y: 0.7481 },
    { x: 0.1944, y: 0.7592 },
    { x: 0.22, y: 0.7717 },
    { x: 0.247, y: 0.7831 },
    { x: 0.2724, y: 0.7959 },
  ],
}

const onRouter = ({ x, y }: { x: number; y: number }) => ({
  x: ROUTER.x + x * ROUTER.width,
  y: ROUTER.y + y * ROUTER.height,
})

const SPLIT = onRouter(ROUTER_ANCHORS.split)
const BASE = onRouter(ROUTER_ANCHORS.base)
/** Visual center of the router, used for the glow and the signal rings. */
const HALO = { x: 214, y: 316 }
/** Wi-Fi symbol, between the two middle antenna tips. */
const WIFI = { x: 236, y: 126 }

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
  `M${SPLIT.x} ${SPLIT.y} C ${SPLIT.x + 104} ${SPLIT.y}, ${STRAND_END_X - 80} ${y}, ${STRAND_END_X} ${y}`

// Ends just inside the router's front corner, so the fiber plugs in from below.
const INCOMING_PATH = `M-60 548 C 90 548, ${BASE.x} 540, ${BASE.x} ${BASE.y - 14}`
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

/**
 * Below `sm` the labels are hidden, so the drawing ends at the node icons
 * (STRAND_END_X + 2rem) and the last quarter of the box would sit empty, pushing
 * the scene to the left. There the box grows until router + icons span the
 * column (capped at the 36rem used from `sm`) and is centered by that content,
 * not by its own edges. Percentages in width and margin both resolve against
 * the grid column, so the math holds at any phone width.
 */
const MOBILE_FIT: CSSProperties & Record<`--${string}`, number> = { '--content-ratio': STRAND_END_X / VIEW_W }
const MOBILE_FIT_CLASSES =
  'max-sm:-mt-6 max-sm:max-w-none max-sm:[--fit-w:min(calc((100%-2rem)/var(--content-ratio)),36rem)] max-sm:w-(--fit-w) max-sm:ml-[calc((100%-var(--content-ratio)*var(--fit-w)-2rem)/2)]'

const pct = (value: number, total: number) => `${(value / total) * 100}%`

export function HeroVisual() {
  return (
    <div
      className={`relative mx-auto aspect-[640/560] w-full max-w-[36rem] lg:max-w-none ${MOBILE_FIT_CLASSES}`}
      style={MOBILE_FIT}
      aria-hidden="true"
    >
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <defs>
          <radialGradient id="hero-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#3D63FF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#3D63FF" stopOpacity="0" />
          </radialGradient>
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
          <filter id="floor-blur" x="-50%" y="-150%" width="200%" height="400%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        {/* Ambient glow and signal rings */}
        <circle cx={HALO.x} cy={HALO.y} r="270" fill="url(#hero-glow)" />
        <circle cx={HALO.x} cy={HALO.y} r="165" stroke="#FFFFFF" strokeOpacity="0.07" />
        <circle cx={HALO.x} cy={HALO.y} r="232" stroke="#FFFFFF" strokeOpacity="0.05" strokeDasharray="2 8" />
        {[0, 2, 4].map((delay) => (
          <circle
            key={delay}
            cx={HALO.x}
            cy={HALO.y}
            r="185"
            stroke="#B9FC01"
            strokeOpacity="0.35"
            className="motion-only animate-ring"
            style={{ transformBox: 'fill-box', transformOrigin: 'center', animationDelay: `${delay}s`, opacity: 0 }}
          />
        ))}

        {/* Contact shadow under the router (the photo's own floor was removed with the background) */}
        <ellipse
          cx="200"
          cy="410"
          rx="190"
          ry="32"
          fill="#020822"
          opacity="0.6"
          filter="url(#floor-blur)"
          transform="rotate(12 200 410)"
        />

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

        {/* Wi-Fi arcs */}
        {[18, 32, 46].map((radius, index) => {
          const dx = radius * Math.SQRT1_2
          return (
            <path
              key={radius}
              d={`M${WIFI.x - dx} ${WIFI.y - dx} A ${radius} ${radius} 0 0 1 ${WIFI.x + dx} ${WIFI.y - dx}`}
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="3"
              strokeLinecap="round"
              className="animate-led"
              style={{ animationDelay: `${index * 0.25}s` }}
            />
          )
        })}
        <circle cx={WIFI.x} cy={WIFI.y} r="3.5" fill="#FFFFFF" fillOpacity="0.8" />
      </svg>

      {/*
        Router photo. It is often the largest element of the first fold, so it only
        rises into place and never starts transparent: an opacity fade would push
        Largest Contentful Paint to the end of the animation.
      */}
      <m.div
        className="absolute"
        style={{ left: pct(ROUTER.x, VIEW_W), top: pct(ROUTER.y, VIEW_H), width: pct(ROUTER.width, VIEW_W) }}
        initial={{ y: 22 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: 0.1 }}
      >
        <img
          src={router693}
          srcSet={`${router346} 346w, ${router693} 693w`}
          sizes="(min-width: 64rem) 27rem, (min-width: 30rem) 24.25rem, calc(92vw - 3.25rem)"
          width={693}
          height={484}
          alt=""
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className="block h-auto w-full select-none [filter:drop-shadow(0_26px_30px_rgb(2_8_34/0.55))_drop-shadow(0_0_26px_rgb(61_99_255/0.4))]"
        />
        {/* Status LEDs lit in the brand color; the last one blinks like network activity */}
        {ROUTER_ANCHORS.leds.map((led, index) => (
          <span
            key={led.x}
            className={`absolute size-[1.1%] min-h-1 min-w-1 -translate-1/2 rounded-full bg-lime shadow-[0_0_6px_2px_rgb(185_252_1/0.65)] ${index === ROUTER_ANCHORS.leds.length - 1 ? 'animate-led' : ''}`}
            style={{ left: `${led.x * 100}%`, top: `${led.y * 100}%` }}
          />
        ))}
      </m.div>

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

      {/* Floating speed chip: low enough that its float (-10px) never reaches the last node,
          and a bit further left on phones so its fixed width still fits a 320px screen */}
      <m.div
        className="absolute top-[92%] left-[40%] sm:top-[88%] sm:left-[43%] xl:top-[87%]"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.9 }}
      >
        <div className="animate-float flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-2.5 pr-4 shadow-[0_20px_40px_-16px_rgb(4_16_58/0.8)] backdrop-blur-md xl:p-3 xl:pr-5">
          <span className="grid size-8 place-items-center rounded-xl bg-lime text-ink xl:size-10">
            <Gauge className="size-4 xl:size-5" strokeWidth={2} />
          </span>
          <span className="leading-tight">
            <span className="block text-xs text-white/65">Planos de até</span>
            <span className="block font-display text-sm font-semibold text-white xl:text-base">900 Mega</span>
          </span>
        </div>
      </m.div>
    </div>
  )
}
