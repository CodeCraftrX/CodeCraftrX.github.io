import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import type { Diagram } from '../data/types'
import {
  connect,
  connectByRail,
  exchange,
  surround,
  type Box,
  type Connector,
  type Label,
} from './connectors'

const PHONE = '(max-width: 760px)'

interface Props {
  title: string
  diagram: Diagram
}

/** Boxes are laid out by CSS grid; the arrows are drawn from where the boxes land. */
export function ArchitectureDiagram({ title, diagram }: Props) {
  const { nodes, edges, exchanges, boundary, steps } = diagram
  const crowded = Math.max(...nodes.map((node) => node.lane)) > 3
  const container = useRef<HTMLDivElement>(null)
  const boxes = useRef(new Map<string, HTMLDivElement>())
  const [connectors, setConnectors] = useState<Connector[]>([])
  const [labels, setLabels] = useState<Label[]>([])
  const [outline, setOutline] = useState<Box | null>(null)
  const [seen, setSeen] = useState(false)
  const [active, setActive] = useState<number | null>(null)

  useLayoutEffect(() => {
    const element = container.current
    if (!element) return
    const measure = (id: string): Box | null => {
      const box = boxes.current.get(id)
      return box
        ? { x: box.offsetLeft, y: box.offsetTop, width: box.offsetWidth, height: box.offsetHeight }
        : null
    }
    const draw = () => {
      const stacked = window.matchMedia(PHONE).matches
      const style = getComputedStyle(element)
      const gap = parseFloat(stacked ? style.rowGap : style.columnGap)
      const calls = (exchanges ?? []).flatMap(({ from, to, request, response }) => {
        const a = measure(from)
        const b = measure(to)
        return a && b ? [{ from, to, ...exchange(a, b, request, response) }] : []
      })
      setLabels(calls.flatMap((call) => call.labels))
      const inside = (boundary?.nodes ?? []).flatMap((id) => measure(id) ?? [])
      setOutline(inside.length > 0 ? surround(inside, stacked ? 9 : 16, 38) : null)
      // Requests travel along a chain of calls, then the answers come back in reverse.
      const ordered: Connector[] = []
      let waiting: typeof calls = []
      const answer = () => {
        ordered.push(...waiting.map((call) => call.arrows[1]).reverse())
        waiting = []
      }
      for (const call of calls) {
        if (waiting.length > 0 && waiting[waiting.length - 1].to !== call.from) answer()
        ordered.push(call.arrows[0])
        waiting.push(call)
      }
      answer()
      setConnectors([
        ...ordered,
        ...edges.flatMap(([from, to]) => {
          const a = measure(from)
          const b = measure(to)
          if (!a || !b) return []
          if (stacked && crowded) {
            if (edges.filter(([source]) => source === from).length > 1)
              return [connectByRail(a, b, 'left', 6)]
            if (edges.filter(([, target]) => target === to).length > 1)
              return [connectByRail(a, b, 'right', element.offsetWidth - 6)]
          }
          return [connect(a, b, gap, stacked)]
        }),
      ])
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(element)
    const entrance = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        entrance.disconnect()
      },
      { threshold: 0.45 },
    )
    entrance.observe(element)
    return () => {
      observer.disconnect()
      entrance.disconnect()
    }
  }, [edges, exchanges, boundary, crowded])

  const highlighted = active === null ? [] : steps[active].highlights
  const columns = Math.max(...nodes.map((node) => node.column))
  const singleLane = new Set(nodes.map((node) => node.lane)).size === 1

  return (
    <>
      <div
        ref={container}
        className={[
          'arch',
          singleLane && 'single',
          crowded && 'crowded',
          exchanges && 'roomy',
          boundary && !exchanges && 'bounded',
          columns > 4 && 'long',
          seen && 'seen',
        ]
          .filter(Boolean)
          .join(' ')}
        style={{ '--cols': columns } as CSSProperties}
        role="group"
        aria-label={`Architecture of the ${title}`}
      >
        {nodes.map((node) => (
          <div
            key={node.id}
            ref={(element) => {
              if (element) boxes.current.set(node.id, element)
              return () => {
                boxes.current.delete(node.id)
              }
            }}
            className={highlighted.includes(node.id) ? 'n on' : 'n'}
            style={{ '--c': node.column, '--r': node.lane * 2 - 1 } as CSSProperties}
          >
            <b>{node.label}</b>
            {node.detail && <span>{node.detail}</span>}
          </div>
        ))}
        <svg aria-hidden="true">
          {boundary && outline && (
            <>
              <rect className="outline" {...outline} />
              <text className="caption" x={outline.x + 16} y={outline.y + outline.height - 14}>
                {boundary.label}
              </text>
            </>
          )}
          {connectors.map(({ line, head }, index) => (
            <g key={index} style={{ '--delay': `${index * 0.28}s` } as CSSProperties}>
              <path className="line" pathLength={1} d={line} />
              <path className="head" d={head} />
            </g>
          ))}
          {labels.map(({ text, x, y, anchor }) => (
            <text key={`${text}-${x}-${y}`} className="label" x={x} y={y} textAnchor={anchor}>
              {text}
            </text>
          ))}
        </svg>
      </div>
      <ol className="steps" style={{ '--s': steps.length } as CSSProperties}>
        {steps.map((step, index) => (
          <li key={step.label}>
            <button
              type="button"
              className={active === index ? 'on' : undefined}
              aria-pressed={active === index}
              onClick={() => setActive(active === index ? null : index)}
            >
              {step.label}
            </button>
          </li>
        ))}
      </ol>
    </>
  )
}
