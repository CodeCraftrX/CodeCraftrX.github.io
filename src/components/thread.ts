export interface Point {
  x: number
  y: number
}

/**
 * The page's single line: it leaves the tie, crosses to the left margin,
 * then runs down it, making a small loop beside each project.
 */
export function threadPath(
  tie: Point,
  spineX: number,
  entryY: number,
  loops: number[],
  end: number,
  loopSize: number,
) {
  const drop = entryY - tie.y
  const size = loopSize
  let path = `M${tie.x} ${tie.y}C${tie.x} ${tie.y + drop * 0.95} ${spineX} ${tie.y + drop * 0.1} ${spineX} ${entryY}`
  for (const y of loops) {
    path += `V${y - size * 0.8}`
    path += `C${spineX} ${y + size * 0.6} ${spineX + size} ${y + size * 0.75} ${spineX + size} ${y}`
    path += `S${spineX} ${y - size * 0.6} ${spineX} ${y + size * 0.8}`
  }
  return `${path}V${end}`
}

/** A strip that starts as wide as the tie and narrows to the thread. */
export function taper(line: SVGPathElement, from: number, to: number, length: number) {
  const left: string[] = []
  const right: string[] = []
  for (let i = 0; i <= 40; i++) {
    const t = i / 40
    const at = line.getPointAtLength(t * length)
    const ahead = line.getPointAtLength(t * length + 1)
    const angle = Math.atan2(ahead.y - at.y, ahead.x - at.x)
    const half = (to + (from - to) * (1 - t) ** 2.4) / 2
    const dx = Math.sin(angle) * half
    const dy = -Math.cos(angle) * half
    left.push(`${at.x + dx} ${at.y + dy}`)
    right.unshift(`${at.x - dx} ${at.y - dy}`)
  }
  return `M${[...left, ...right].join('L')}Z`
}
