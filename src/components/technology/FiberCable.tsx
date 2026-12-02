import { CABLE_LAYERS } from '../../data/technology'

const VIEW_W = 1200
const VIEW_H = 280
const MARKER_Y = 24

/**
 * A fiber optic cable with its layers stripped back, outside → in, ending in
 * the glowing core. On small screens the jacket is cropped so the cable keeps
 * a readable thickness.
 */
export function FiberCable() {
  return (
    <div className="relative -mx-4 overflow-hidden xs:-mx-6 md:mx-0 md:overflow-visible">
      <div className="relative -ml-[30.4%] aspect-[1200/280] w-[130.4%] md:ml-0 md:w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="cable-jacket" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1E3FB8" />
              <stop offset="0.28" stopColor="#2448C8" />
              <stop offset="0.6" stopColor="#082B9E" />
              <stop offset="1" stopColor="#030D33" />
            </linearGradient>
            <linearGradient id="cable-coating" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6F8DFF" />
              <stop offset="0.3" stopColor="#2F5BFF" />
              <stop offset="0.65" stopColor="#0131CD" />
              <stop offset="1" stopColor="#04167A" />
            </linearGradient>
            <linearGradient id="cable-fade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="0.22" stopColor="#FFFFFF" stopOpacity="1" />
            </linearGradient>
            <mask id="cable-fade-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="440" height={VIEW_H}>
              <rect x="0" y="0" width="440" height={VIEW_H} fill="url(#cable-fade)" />
            </mask>
            <radialGradient id="core-burst" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#B9FC01" stopOpacity="0.75" />
              <stop offset="1" stopColor="#B9FC01" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="core-beam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#B9FC01" stopOpacity="0.45" />
              <stop offset="1" stopColor="#B9FC01" stopOpacity="0" />
            </linearGradient>
            <filter id="cable-blur" x="-20%" y="-200%" width="140%" height="500%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          {/* Leader lines from markers to each layer */}
          {CABLE_LAYERS.map((layer) => (
            <line
              key={layer.title}
              x1={layer.markerX}
              x2={layer.markerX}
              y1={MARKER_Y + 16}
              y2={layer.layerTop + 4}
              stroke="#FFFFFF"
              strokeOpacity="0.3"
              strokeDasharray="3 4"
            />
          ))}

          {/* 1. Jacket */}
          <g mask="url(#cable-fade-mask)">
            <rect x="0" y="74" width="440" height="132" fill="url(#cable-jacket)" />
            <rect x="0" y="86" width="440" height="3" fill="#FFFFFF" fillOpacity="0.12" />
          </g>
          <ellipse cx="440" cy="140" rx="20" ry="66" fill="#04103A" stroke="#FFFFFF" strokeOpacity="0.14" />
          <ellipse cx="440" cy="140" rx="13" ry="44" stroke="#FFFFFF" strokeOpacity="0.08" />

          {/* 2. Coating */}
          <rect x="440" y="96" width="260" height="88" fill="url(#cable-coating)" />
          <rect x="440" y="104" width="260" height="2.5" fill="#FFFFFF" fillOpacity="0.22" />
          <ellipse cx="700" cy="140" rx="13" ry="44" fill="#061A57" stroke="#FFFFFF" strokeOpacity="0.18" />

          {/* 4. Core (drawn before the glass cladding so it shows through) */}
          <rect x="700" y="134" width="410" height="12" fill="#B9FC01" filter="url(#cable-blur)" opacity="0.7" />
          <rect x="700" y="134" width="410" height="12" fill="#B9FC01" />

          {/* 3. Cladding: glass */}
          <rect x="700" y="114" width="260" height="52" fill="#FFFFFF" fillOpacity="0.09" />
          <line x1="700" x2="960" y1="114.5" y2="114.5" stroke="#FFFFFF" strokeOpacity="0.4" />
          <line x1="700" x2="960" y1="165.5" y2="165.5" stroke="#FFFFFF" strokeOpacity="0.25" />
          <rect x="704" y="119" width="252" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.22" />
          <ellipse cx="960" cy="140" rx="8" ry="26" fill="#FFFFFF" fillOpacity="0.1" stroke="#FFFFFF" strokeOpacity="0.45" />

          {/* Light leaving the core */}
          <path d="M1110 134 L1200 92 L1200 188 L1110 146 Z" fill="url(#core-beam)" />
          <circle cx="1110" cy="140" r="64" fill="url(#core-burst)" />
          <ellipse cx="1110" cy="140" rx="3" ry="6" fill="#FFFFFF" />

          {/* Pulse of light travelling through the core */}
          <path
            d="M700 140 H1110"
            pathLength={100}
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="12 120"
            className="motion-only animate-fiber"
            style={{ strokeDashoffset: 12 }}
          />
        </svg>

        {CABLE_LAYERS.map((layer, index) => (
          <span
            key={layer.title}
            className="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-lime/60 bg-brand-900 font-display text-xs font-semibold text-lime md:size-8 md:text-sm"
            style={{ left: `${(layer.markerX / VIEW_W) * 100}%`, top: `${(MARKER_Y / VIEW_H) * 100}%` }}
          >
            {index + 1}
          </span>
        ))}
      </div>
    </div>
  )
}
