import { ArrowUpRight } from 'lucide-react'
import { STUDIO_CREDIT } from '../../data/site'

/**
 * "Design e desenvolvimento" signature linking to the studio's Instagram.
 * The visible text is part of the link's accessible name (WCAG 2.5.3); the
 * destination and the new tab are announced through screen-reader-only text.
 */
export function StudioCredit() {
  const { name, descriptor, handle, url, logo } = STUDIO_CREDIT

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <span className="text-xs text-white/55">Design e desenvolvimento</span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-3 rounded-full border border-white/20 py-1.5 pr-4 pl-1.5 text-white transition-[background-color,border-color,color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-ink"
      >
        <img
          src={logo.src}
          srcSet={`${logo.src} 1x, ${logo.src2x} 2x`}
          alt=""
          width={36}
          height={36}
          loading="lazy"
          decoding="async"
          className="size-9 shrink-0 rounded-full"
        />
        <span className="grid gap-1 leading-none">
          <span className="font-display text-base font-bold tracking-[0.06em]">{name}</span>{' '}
          <span className="text-[0.6875rem] font-semibold tracking-[0.1em] uppercase opacity-75">{descriptor}</span>
        </span>{' '}
        {/* On very narrow screens the handle is dropped so the pill never wraps. */}
        <span className="border-l border-white/20 pl-3 text-xs font-semibold transition-colors duration-300 group-hover:border-ink/25 max-[22.5rem]:hidden">
          {handle}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
        <span className="sr-only"> no Instagram (abre em nova aba)</span>
      </a>
    </div>
  )
}
