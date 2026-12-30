import { useLayoutEffect, useRef } from 'react'
import { taper, threadPath } from './thread'

const WIDTH = 3
// Where the tie meets the bottom edge of the portrait, as a share of its width.
const TIE = { centre: 0.441, width: 0.079 }

/** Draws the thread down the page as the visitor scrolls. */
export function Thread() {
  const svg = useRef<SVGSVGElement>(null)
  const guide = useRef<SVGPathElement>(null)
  const drawn = useRef<SVGPathElement>(null)
  const tie = useRef<SVGPathElement>(null)

  useLayoutEffect(() => {
    const root = svg.current?.parentElement
    const line = drawn.current
    if (!root || !line || !guide.current || !tie.current) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let total = 0
    let depths: number[] = []
    let frame = 0

    const reveal = () => {
      frame = 0
      const target = window.innerHeight * 0.74 - root.getBoundingClientRect().top
      const reached = depths.findIndex((depth) => depth > target)
      const share = still || reached === -1 ? 1 : reached / depths.length
      line.style.strokeDashoffset = String(total * (1 - share))
    }

    const layout = () => {
      const origin = root.getBoundingClientRect()
      const top = (element: Element) => element.getBoundingClientRect().top - origin.top
      const portrait = root.querySelector('[data-portrait]')!.getBoundingClientRect()
      const spine = root.querySelector('[data-spine]')!.getBoundingClientRect()
      const loops = [...root.querySelectorAll('[data-loop]')].map((element) => top(element) + 24)
      const path = threadPath(
        { x: portrait.left + portrait.width * TIE.centre, y: portrait.bottom - origin.top - 1 },
        spine.left,
        spine.top - origin.top,
        loops,
        origin.height + 2,
        window.innerWidth <= 760 ? 19 : 34,
      )
      guide.current!.setAttribute('d', path)
      line.setAttribute('d', path)
      total = line.getTotalLength()
      line.style.strokeDasharray = String(total)
      const samples = Math.ceil(total / 24)
      let deepest = 0
      depths = Array.from({ length: samples }, (_, i) => {
        deepest = Math.max(deepest, line.getPointAtLength((i / samples) * total).y)
        return deepest
      })
      tie.current!.setAttribute('d', taper(line, portrait.width * TIE.width, WIDTH, 210))
      reveal()
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(reveal)
    }
    layout()
    const observer = new ResizeObserver(layout)
    observer.observe(root)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <svg ref={svg} className="thread" aria-hidden="true">
      <path ref={guide} className="guide" strokeWidth={WIDTH} />
      <path ref={drawn} strokeWidth={WIDTH} />
      <path ref={tie} className="tie" />
    </svg>
  )
}
