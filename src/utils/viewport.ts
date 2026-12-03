/**
 * IntersectionObserver options for one-time reveals ("animate when it scrolls in").
 *
 * The huge top margin extends the observed area far above the screen, so an element
 * that is already ABOVE the viewport counts as seen. Without it, content the visitor
 * scrolled past without an observed frame (a fast fling on a phone, an anchor jump,
 * a reload mid-page, instant scrolling with reduced motion) stayed invisible until it
 * was scrolled back into view, then slid up in the wrong direction.
 * Elements below the screen still animate as they enter, 8% above its bottom edge.
 */
export function revealViewport(amount: number) {
  return { once: true, amount, margin: '100000px 0px -8% 0px' } as const
}
