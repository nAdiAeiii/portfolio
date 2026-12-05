import type { ReactNode } from 'react'
import { ArrowDown } from './icons'

/** "/about · node 1 of 5" label at the top of each section. */
export function NodeLabel({ path, note }: { path: string; note: string }) {
  return <p className="node mono">{path} <b>{note}</b></p>
}

/** "↓ next node Skills" link at the end of a section. */
export function EdgeNext({ href, label }: { href: string; label: string }) {
  return (
    <a className="edge-next mono" href={href}>
      <ArrowDown />next node <em>{label}</em>
    </a>
  )
}

/** A body section on the spine: /id · node n of 5. */
export function Section({ id, index, children }: { id: string; index: number; children: ReactNode }) {
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-title`}>
      <div className="spine">
        <NodeLabel path={`/${id}`} note={`· node ${index} of 5`} />
        {children}
      </div>
    </section>
  )
}
