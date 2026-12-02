import { useEffect, useState } from 'react'

/**
 * Returns the id of the last section whose top has crossed a reading line
 * placed at `lineRatio` of the viewport height. Sections between tracked ids
 * keep the previous id active, which is the expected behavior for a menu.
 */
export function useActiveSection<T extends string>(ids: readonly T[], lineRatio = 0.35): T {
  const [active, setActive] = useState<T>(ids[0])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * lineRatio
      let current = ids[0]
      for (const id of ids) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= line) current = id
      }
      // At the very bottom the last section may never reach the line.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? ids[ids.length - 1] : current)
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ids, lineRatio])

  return active
}
