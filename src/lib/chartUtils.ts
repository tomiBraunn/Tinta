export function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

export function describeArc(cx: number, cy: number, r: number, start: number, end: number) {
  if (end - start >= 360) {
    const p0 = polarToCartesian(cx, cy, r, start)
    const p180 = polarToCartesian(cx, cy, r, start + 180)
    return `M ${p0.x} ${p0.y} A ${r} ${r} 0 1 1 ${p180.x} ${p180.y} A ${r} ${r} 0 1 1 ${p0.x} ${p0.y}`
  }
  const startP = polarToCartesian(cx, cy, r, start)
  const endP = polarToCartesian(cx, cy, r, end)
  const largeArc = end - start > 180 ? 1 : 0
  return `M ${cx} ${cy} L ${startP.x} ${startP.y} A ${r} ${r} 0 ${largeArc} 1 ${endP.x} ${endP.y} Z`
}
