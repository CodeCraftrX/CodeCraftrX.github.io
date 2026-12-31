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

export interface Label {
  text: string
  x: number
  y: number
  anchor: 'start' | 'middle' | 'end'
}

/** Two parallel arrows between neighbouring boxes: the call going out and the answer coming back. */
export function exchange(from: Box, to: Box, request: string, response: string) {
  const stacked = overlaps(from.x, from.width, to.x, to.width)
  const apart = 9
  const arrow = (a: Box, b: Box, offset: number): Connector => {
    const forward = stacked ? b.y > a.y : b.x > a.x
    const sign = forward ? 1 : -1
    const along = (box: Box) => (stacked ? [box.y, box.height] : [box.x, box.width])
    const across = (stacked ? a.x + a.width / 2 : a.y + a.height / 2) + offset
    const point = (p: number, q: number) => (stacked ? `${q} ${p}` : `${p} ${q}`)
    const [aStart, aSize] = along(a)
    const [bStart, bSize] = along(b)
    const start = forward ? aStart + aSize : aStart
    const end = forward ? bStart : bStart + bSize
    const back = end - sign * HEAD
    return {
      line: `M${point(start, across)}L${point(end, across)}`,
      head: `M${point(back, across - HEAD * 0.75)}L${point(end, across)}L${point(back, across + HEAD * 0.75)}`,
    }
  }
  const labels: Label[] = []
  const space = stacked
    ? Math.abs(to.y - from.y) - from.height
    : Math.abs(to.x - from.x) - from.width
  if (space < 30) return { arrows: [arrow(from, to, -apart), arrow(to, from, apart)], labels }
  if (stacked) {
    const x = from.x + from.width / 2
    const y = (from.y + from.height + to.y) / 2 + 4
    labels.push({ text: request, x: x - apart - 8, y, anchor: 'end' })
    labels.push({ text: response, x: x + apart + 8, y, anchor: 'start' })
  } else {
    const x = (from.x + from.width + to.x) / 2
    const y = from.y + from.height / 2
    labels.push({ text: request, x, y: y - apart - 9, anchor: 'middle' })
    labels.push({ text: response, x, y: y + apart + 20, anchor: 'middle' })
  }
  return { arrows: [arrow(from, to, -apart), arrow(to, from, apart)], labels }
}

/** The rectangle around a set of boxes, with room for a caption underneath. */
export function surround(boxes: Box[], padding: number, caption: number): Box {
  const left = Math.min(...boxes.map((box) => box.x)) - padding
  const top = Math.min(...boxes.map((box) => box.y)) - padding
  const right = Math.max(...boxes.map((box) => box.x + box.width)) + padding
  const bottom = Math.max(...boxes.map((box) => box.y + box.height)) + caption
  return { x: left, y: top, width: right - left, height: bottom - top }
}
