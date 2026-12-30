import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import type { Diagram } from '../data/types'
import { connect, connectByRail, type Box, type Connector } from './connectors'

const PHONE = '(max-width: 760px)'

interface Props {
  title: string
  diagram: Diagram
}

/** Boxes are laid out by CSS grid; the arrows are drawn from where the boxes land. */
export function ArchitectureDiagram({ title, diagram }: Props) {
  const { nodes, edges, steps } = diagram
  const crowded = Math.max(...nodes.map((node) => node.lane)) > 3
  const container = useRef<HTMLDivElement>(null)
  const boxes = useRef(new Map<string, HTMLDivElement>())
  const [connectors, setConnectors] = useState<Connector[]>([])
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
      setConnectors(
        edges.flatMap(([from, to]) => {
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
      )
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
  }, [edges, crowded])

  const highlighted = active === null ? [] : steps[active].highlights
  const columns = Math.max(...nodes.map((node) => node.column))
  const singleLane = new Set(nodes.map((node) => node.lane)).size === 1

  return (
    <>
      <div
        ref={container}
        className={['arch', singleLane && 'single', crowded && 'crowded', seen && 'seen']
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
          {connectors.map(({ line, head }, index) => (
            <g key={index} style={{ '--delay': `${index * 0.28}s` } as CSSProperties}>
              <path className="line" pathLength={1} d={line} />
              <path className="head" d={head} />
            </g>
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
