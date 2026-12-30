export interface Box {
  x: number
  y: number
  width: number
  height: number
}

export interface Connector {
  line: string
  head: string
}

const RADIUS = 10
const HEAD = 6

const overlaps = (a: number, aSize: number, b: number, bSize: number) =>
  Math.min(a + aSize, b + bSize) - Math.max(a, b) > 1

/**
 * Joins two boxes, centre to centre, with straight lines and one rounded bend.
 * The bend sits in the middle of the gap just before the target, so lines
 * meeting at the same box always line up.
 */
export function connect(from: Box, to: Box, gap: number, stacked: boolean): Connector {
  const sameColumn = overlaps(from.x, from.width, to.x, to.width)
  const sameRow = overlaps(from.y, from.height, to.y, to.height)
  const vertical = sameColumn === sameRow ? stacked : sameColumn

  // Work along the direction of travel, then swap the axes back for vertical lines.
  const along = (box: Box) => (vertical ? [box.y, box.height] : [box.x, box.width])
  const across = (box: Box) => (vertical ? box.x + box.width / 2 : box.y + box.height / 2)
  const point = (a: number, c: number) => (vertical ? `${c} ${a}` : `${a} ${c}`)

  const [fromStart, fromSize] = along(from)
  const [toStart, toSize] = along(to)
  const forward = toStart > fromStart ? 1 : -1
  const start = forward > 0 ? fromStart + fromSize : fromStart
  const end = forward > 0 ? toStart : toStart + toSize
  const a = across(from)
  const b = across(to)
  const side = b > a ? 1 : -1
  const bend = end - (forward * gap) / 2
  const radius = Math.min(RADIUS, Math.abs(b - a) / 2, gap / 2)

  const line =
    Math.abs(b - a) < 1
      ? `M${point(start, b)}L${point(end, b)}`
      : `M${point(start, a)}L${point(bend - forward * radius, a)}` +
        `Q${point(bend, a)} ${point(bend, a + side * radius)}` +
        `L${point(bend, b - side * radius)}` +
        `Q${point(bend, b)} ${point(bend + forward * radius, b)}L${point(end, b)}`
  const back = end - forward * HEAD
  return {
    line,
    head: `M${point(back, b - HEAD * 0.75)}L${point(end, b)}L${point(back, b + HEAD * 0.75)}`,
  }
}

/**
 * For phone diagrams with too many boxes to sit side by side: the boxes stack,
 * and the arrow runs down a rail beside them.
 */
export function connectByRail(
  from: Box,
  to: Box,
  side: 'left' | 'right',
  railX: number,
): Connector {
  const out = side === 'left' ? -1 : 1
  const edge = (box: Box) => (side === 'left' ? box.x : box.x + box.width)
  const startY = from.y + from.height / 2
  const endY = to.y + to.height / 2
  const inner = railX - out * RADIUS
  const end = edge(to)
  return {
    line:
      `M${edge(from)} ${startY}L${inner} ${startY}Q${railX} ${startY} ${railX} ${startY + RADIUS}` +
      `L${railX} ${endY - RADIUS}Q${railX} ${endY} ${inner} ${endY}L${end} ${endY}`,
    head: `M${end + out * HEAD} ${endY - HEAD * 0.75}L${end} ${endY}L${end + out * HEAD} ${endY + HEAD * 0.75}`,
  }
}
