/** Project signature: n points on a circle, chords i → i·k mod n. */
export function signature(n: number, k: number) {
  const c = 50, r = 44
  const pt = (i: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return [c + Math.cos(a) * r, c + Math.sin(a) * r] as const
  }
  let d = ''
  for (let i = 1; i < n; i++) {
    const A = pt(i), B = pt((i * k) % n)
    d += 'M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + 'L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1)
  }
  const points: { x: string; y: string; first: boolean }[] = []
  for (let j = 0; j < n; j += 6) {
    const P = pt(j)
    points.push({ x: P[0].toFixed(1), y: P[1].toFixed(1), first: j === 0 })
  }
  return { d, points }
}
