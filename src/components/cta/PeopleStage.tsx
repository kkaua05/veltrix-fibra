import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { LIFESTYLE_SCENES } from '../../data/lifestyle'
import type { LifestyleScene } from '../../types'
import { cn } from '../../utils/dom'
import { revealViewport } from '../../utils/viewport'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

const CHIP_VISIBILITY = {
  // On phones the scene is narrow: the people tell the story without labels.
  sm: 'hidden sm:block',
  // Below xl the two people sit side by side and both chips would collide.
  xl: 'hidden xl:block',
} as const

interface SceneChipProps {
  chip: LifestyleScene['chip']
  indicator: ReactNode
  visibleFrom: keyof typeof CHIP_VISIBILITY
  className: string
  floatDelay: string
}

/** Glass status chip, same visual language as the hero speed chip. */
function SceneChip({ chip, indicator, visibleFrom, className, floatDelay }: SceneChipProps) {
  const Icon = chip.icon
  return (
    <div className={cn('absolute z-20', CHIP_VISIBILITY[visibleFrom], className)}>
      <div
        className="animate-float flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] p-2.5 pr-4 shadow-[0_20px_40px_-16px_rgb(4_16_58/0.8)] backdrop-blur-md"
        style={{ animationDelay: floatDelay }}
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-lime text-ink">
          <Icon className="size-[1.125rem]" strokeWidth={2} />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.6875rem] text-white/70">{chip.title}</span>
          <span className="block font-display text-sm font-semibold whitespace-nowrap text-white">{chip.detail}</span>
        </span>
        {indicator}
      </div>
    </div>
  )
}

function LiveDot() {
  return (
    <span className="relative ml-1 flex size-2.5 shrink-0">
      <span className="motion-only absolute inset-0 animate-ping rounded-full bg-lime/70" />
      <span className="relative size-2.5 rounded-full bg-lime" />
    </span>
  )
}

function Equalizer() {
  return (
    <span className="ml-1 flex h-4 shrink-0 items-end gap-[3px]">
      {[0, 0.25, 0.5, 0.15].map((delay) => (
        <span
          key={delay}
          className="animate-eq h-full w-[3px] origin-bottom rounded-full bg-lime motion-reduce:animate-none"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </span>
  )
}

interface CutoutProps {
  scene: LifestyleScene
  className: string
  imageClassName: string
  glowClassName: string
  delay: number
  children?: ReactNode
}

/** A transparent cut-out that rises from the section's bottom edge into view. */
function Cutout({ scene, className, imageClassName, glowClassName, delay, children }: CutoutProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 56 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport(0.25)}
      transition={{ duration: 1, ease: EASE_OUT_EXPO, delay }}
    >
      <div
        className={cn(
          'absolute -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(61_99_255/0.9),rgb(61_99_255/0))]',
          glowClassName,
        )}
      />
      <img
        src={scene.image}
        alt=""
        width={scene.width}
        height={scene.height}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={cn('block select-none', imageClassName)}
      />
      {children}
    </m.div>
  )
}

/**
 * Two people enjoying the connection, framing the final message.
 *
 * Below xl: an in-flow duo under the buttons. Each person takes a share of the
 * width and their height follows the photo's own ratio, so both share the same
 * floor line, heads end up at similar heights and the scene is exactly as tall
 * as its tallest photo (no fixed heights, no empty band). The man sits in front;
 * only the tip of his sneaker meets her sleeve, like a group photo.
 *
 * From xl: the same nodes become an absolute layer behind the centered message,
 * one person in each bottom corner. Purely decorative: hidden from assistive tech.
 */
export function PeopleStage() {
  const { homeOffice, music } = LIFESTYLE_SCENES

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -mx-4 mt-12 flex items-end justify-between xs:-mx-6 sm:mx-auto sm:max-w-[44rem] xl:absolute xl:inset-0 xl:mt-0 xl:block xl:max-w-none"
    >
      {/* Right edge: up to 3rem past the container, but never past the viewport (keeps the phone visible). */}
      <Cutout
        scene={music}
        delay={0.1}
        className="relative order-2 w-[48%] shrink-0 xl:absolute xl:right-[max(-3rem,calc((78rem-100vw)/2+0.5rem))] xl:bottom-0 xl:z-10 xl:h-[26rem] xl:w-auto min-[90rem]:h-[28rem]"
        imageClassName="h-auto w-full xl:h-full xl:w-auto"
        glowClassName="inset-[-8%_-14%_-4%_-14%]"
      >
        <SceneChip
          chip={music.chip}
          indicator={<Equalizer />}
          visibleFrom="xl"
          floatDelay="-3.5s"
          className="bottom-[9%] left-[-46%]"
        />
      </Cutout>

      <Cutout
        scene={homeOffice}
        delay={0.25}
        className="relative z-10 order-1 -mr-[8%] w-[60%] shrink-0 xl:absolute xl:bottom-0 xl:left-[-1rem] xl:z-auto xl:mr-0 xl:w-[27rem] min-[90rem]:w-[30rem]"
        imageClassName="h-auto w-full"
        glowClassName="inset-[-30%_-10%_-6%_-10%]"
      >
        {/* Contact shadow: the bean bag rests on the section's bottom edge */}
        <div className="absolute inset-x-[4%] -bottom-3 -z-10 h-8 rounded-[50%] bg-ink/55 blur-xl" />
        <SceneChip
          chip={homeOffice.chip}
          indicator={<LiveDot />}
          visibleFrom="sm"
          floatDelay="0s"
          className="top-[-20%] left-[18%] min-[90rem]:left-[4%]"
        />
      </Cutout>
    </div>
  )
}
