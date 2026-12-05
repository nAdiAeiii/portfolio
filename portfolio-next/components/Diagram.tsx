'use client'

import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import type { Hub } from '@/content/site'
import { buildGraph, rowParts } from '@/lib/graph'
import { LineSample } from './icons'

type Point = { x: number; y: number; a: number }
type Leaf = Point & { n: string; h: number }
type Edge = { a: { x: number; y: number }; b: { x: number; y: number }; h: number[]; cross?: boolean }
type Packet = { c: SVGCircleElement; e: Edge | null; t: number; v: number }

const SVG_NS = 'http://www.w3.org/2000/svg'
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)

/**
 * Hero topology: the SVG graph and the adjacency list come from one hub list.
 * Without JavaScript only the list shows (static rows); with it, rows become
 * toggle buttons kept in sync with the graph (hover, focus, click to pin).
 */
export default function Diagram({ hubs, core, caption }: { hubs: Hub[]; core: string; caption: string }) {
  const G = useMemo(() => buildGraph(hubs), [hubs])
  const [mounted, setMounted] = useState(false)
  const [pinned, setPinned] = useState<number | null>(null)
  const [shown, setShown] = useState<number | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const shownRef = useRef<number | null>(null)
  const paintRef = useRef<(i: number | null) => void>(() => {})

  // Drawing, packets and observers: imperative SVG owned by this effect.
  useEffect(() => {
    setMounted(true)
    const wrap = wrapRef.current!, svg = svgRef.current!
    const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)')
    let edges: Edge[] = [], packets: Packet[] = [], raf = 0, visible = true

    const paint = (i: number | null) => {
      const has = i !== null, nb = has ? G.neighbours(i) : []
      svg.classList.toggle('has-sel', has)
      svg.querySelectorAll<SVGElement>('.g-edge').forEach((l) =>
        l.classList.toggle('is-on', has && (l.dataset.h ?? '').split(' ').includes(String(i))))
      svg.querySelectorAll<SVGElement>('.g-hub').forEach((h) => {
        const j = Number(h.dataset.h)
        h.classList.toggle('is-on', has && j === i)
        h.classList.toggle('is-nb', has && nb.includes(j))
      })
      svg.querySelectorAll<SVGElement>('.g-leaf').forEach((h) => h.classList.toggle('is-on', has && Number(h.dataset.h) === i))
    }
    paintRef.current = paint

    const draw = () => {
      const W = wrap.clientWidth, H = wrap.clientHeight
      if (!W || !H) return
      const small = W < 400, cx = W / 2, cy = H / 2 + 4
      const R = small ? Math.min(W / 2 - 48, H / 2 - 34) : Math.min(W / 2 - 74, H / 2 - 40, 210)
      const hr = small ? 0.78 : 0.64
      const P: Point[] = [], L: Leaf[] = []
      edges = []
      G.hubs.forEach((h, i) => {
        const a = -Math.PI / 2 + i * ((2 * Math.PI) / G.hubs.length)
        P.push({ x: cx + Math.cos(a) * R * hr, y: cy + Math.sin(a) * R * hr, a })
        edges.push({ a: { x: cx, y: cy }, b: P[i], h: [i] })
        if (!small) h.topics.forEach((t, j) => {
          const b = a + 0.3 * (j - (h.topics.length - 1) / 2) * 2
          const p = { x: cx + Math.cos(b) * R, y: cy + Math.sin(b) * R, a: b, n: t, h: i }
          L.push(p)
          edges.push({ a: P[i], b: p, h: [i] })
        })
      })
      G.cross.forEach((c) => edges.push({ a: P[c[0]], b: P[c[1]], h: c, cross: true }))
      const anchor = (a: number) => { const c = Math.cos(a); return c > 0.35 ? 'start' : c < -0.35 ? 'end' : 'middle' }
      const f = (n: number) => n.toFixed(1)
      let s = edges.map((e) =>
        `<line class="g-edge${e.cross ? ' g-edge--cross' : ''}" data-h="${e.h.join(' ')}" x1="${f(e.a.x)}" y1="${f(e.a.y)}" x2="${f(e.b.x)}" y2="${f(e.b.y)}"/>`).join('')
      s += L.map((p) =>
        `<g class="g-leaf" data-h="${p.h}"><circle class="g-node" cx="${f(p.x)}" cy="${f(p.y)}" r="4"/><text class="g-label g-label--leaf" x="${f(p.x + Math.cos(p.a) * 10)}" y="${f(p.y + (Math.sin(p.a) < -0.5 ? -10 : Math.sin(p.a) > 0.5 ? 17 : 4))}" text-anchor="${anchor(p.a)}">${esc(p.n)}</text></g>`).join('')
      s += P.map((p, i) => {
        const h = G.hubs[i], label = small && h.short ? h.short : h.name
        return `<g class="g-hub" data-h="${i}"><circle cx="${f(p.x)}" cy="${f(p.y)}" r="22" fill="transparent"/><circle class="g-node" cx="${f(p.x)}" cy="${f(p.y)}" r="7"/><text class="g-label" x="${f(p.x)}" y="${f(p.y + (Math.sin(p.a) < -0.9 ? -15 : 26))}" text-anchor="middle">${esc(label)}</text></g>`
      }).join('')
      s += `<rect class="g-core" x="${f(cx - 19)}" y="${f(cy - 19)}" width="38" height="38" rx="4"/><text class="g-core-label" x="${f(cx)}" y="${f(cy + 4)}" text-anchor="middle">${esc(core)}</text><g data-packets></g>`
      svg.innerHTML = s
      // A leaf label that would run past the graph's edge moves to sit centred above or below its node.
      svg.querySelectorAll<SVGTextElement>('.g-label--leaf').forEach((t, k) => {
        const bb = t.getBBox(), p = L[k]
        if (bb.x >= 2 && bb.x + bb.width <= W - 2) return
        t.setAttribute('text-anchor', 'middle')
        t.setAttribute('x', f(Math.min(Math.max(p.x, bb.width / 2 + 2), W - bb.width / 2 - 2)))
        t.setAttribute('y', f(p.y + (p.y < P[p.h].y ? -10 : 17))) // the side away from its hub, clear of the edge
      })
      // Packets: decorative motion along edges.
      const g = svg.querySelector('[data-packets]')!
      packets = []
      const count = reduceMQ.matches ? 0 : small ? 3 : 5
      for (let k = 0; k < count; k++) {
        const c = document.createElementNS(SVG_NS, 'circle')
        c.setAttribute('r', '3'); c.setAttribute('class', 'g-packet'); g.appendChild(c)
        packets.push({ c, e: null, t: Math.random(), v: 0.004 + Math.random() * 0.004 })
      }
      paint(shownRef.current)
    }

    const tick = () => {
      raf = 0
      if (!visible || reduceMQ.matches || document.hidden) return
      const sel = shownRef.current
      const pool = sel !== null ? edges.filter((e) => e.h.includes(sel)) : edges
      packets.forEach((p) => {
        if (!p.e || p.t > 1 || !pool.includes(p.e)) { p.t = 0; p.e = pool[Math.floor(Math.random() * pool.length)] }
        p.t += p.v
        const t = Math.min(p.t, 1)
        p.c.setAttribute('cx', (p.e.a.x + (p.e.b.x - p.e.a.x) * t).toFixed(1))
        p.c.setAttribute('cy', (p.e.a.y + (p.e.b.y - p.e.a.y) * t).toFixed(1))
      })
      raf = requestAnimationFrame(tick)
    }
    const start = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const onMotion = () => { draw(); start() }

    const ro = new ResizeObserver(draw); ro.observe(wrap)
    const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) start() }); io.observe(wrap)
    let alive = true
    document.fonts?.ready.then(() => { if (alive) draw() }) // label widths change once web fonts load
    document.addEventListener('visibilitychange', start)
    reduceMQ.addEventListener('change', onMotion)
    draw(); start()
    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      document.removeEventListener('visibilitychange', start)
      reduceMQ.removeEventListener('change', onMotion)
    }
  }, [G, core])

  // Highlight follows `shown`; the packets read it through a ref.
  useEffect(() => { shownRef.current = shown; paintRef.current(shown) }, [shown])

  const hubFrom = (target: EventTarget | null): number | null => {
    const t = (target as Element | null)?.closest<HTMLElement | SVGElement>('.g-hub, .adj__row')
    if (!t) return null
    const v = t.dataset.h ?? t.dataset.i
    return v === undefined ? null : Number(v)
  }
  const handlers = {
    onPointerOver: (e: React.PointerEvent) => { const h = hubFrom(e.target); if (h !== null && e.pointerType === 'mouse') setShown(h) },
    onPointerLeave: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') setShown(pinned) },
    onClick: (e: React.MouseEvent) => {
      const h = hubFrom(e.target); if (h === null) return
      const next = pinned === h ? null : h
      setPinned(next); setShown(next)
    },
  }

  const nb = shown !== null ? G.neighbours(shown) : []

  return (
    <figure className="diagram">
      <figcaption className="diagram__head mono">
        <span>{caption}</span>
        <span>{mounted ? `${G.nodeCount} nodes · ${G.linkCount} links` : ''}</span>
      </figcaption>
      <div className="diagram__body">
        <div className="graph" ref={wrapRef} aria-hidden="true">
          <svg ref={svgRef} {...handlers} />
        </div>
        <div className="adj">
          <div className="adj__head mono">
            <span id="adj-title">adjacency list</span>
            <span className="js-only" data-hint>select a row or a hub</span>
          </div>
          <ul
            className="adj__list"
            aria-labelledby="adj-title"
            ref={listRef}
            {...handlers}
            onFocus={(e) => { const h = hubFrom(e.target); if (h !== null) setShown(h) }}
            onBlur={(e) => { if (!listRef.current?.contains(e.relatedTarget as Node | null)) setShown(pinned) }}
          >
            {G.hubs.map((h, i) => {
              const { to, line2 } = rowParts(G, i)
              const inner = (
                <>
                  <i aria-hidden="true" />
                  <span>
                    <span className="adj__name">{h.name}</span>{' '}
                    <span className="adj__to">
                      {to.length
                        ? <>{'→ '}{to.map((name, k) => (
                            <Fragment key={name}>{k > 0 && ', '}<b>{name}</b></Fragment>
                          ))}</>
                        : '→ centre'}
                    </span>
                  </span>
                  {line2 && <span className="adj__topics">{line2}</span>}
                </>
              )
              const cls = ['adj__row', shown === i && 'is-on', nb.includes(i) && 'is-nb'].filter(Boolean).join(' ')
              return (
                <li key={h.id}>
                  {mounted ? (
                    <button type="button" className={cls} data-i={i} aria-pressed={pinned === i}>{inner}</button>
                  ) : (
                    <div className="adj__row">{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="adj__legend mono">
            <span><LineSample />hub ↔ centre</span>
            <span><LineSample dashed />cross link</span>
          </div>
        </div>
      </div>
    </figure>
  )
}
