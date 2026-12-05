'use client'

import { useEffect, useState } from 'react'
import type { Note } from '@/content/site'

/** Notes with topic filters. The filters appear only once JavaScript runs. */
export default function NotesList({ items }: { items: Note[] }) {
  const [mounted, setMounted] = useState(false)
  const [cur, setCur] = useState('All')
  useEffect(() => setMounted(true), [])
  const topics = ['All', ...Array.from(new Set(items.map((n) => n.topic)))]
  const visible = items.filter((n) => cur === 'All' || n.topic === cur)
  return (
    <>
      {mounted && (
        <div className="filters" role="group" aria-label="Filter notes by topic">
          {topics.map((t) => (
            <button key={t} type="button" aria-pressed={t === cur} onClick={() => setCur(t)}>
              {t}{t === 'All' && <> <small>{items.length}</small></>}
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {mounted && cur !== 'All' ? `Showing ${visible.length} of ${items.length} notes in ${cur}` : ''}
      </p>
      <ul className="notes">
        {items.map((n) => (
          <li key={n.title} data-topic={n.topic} hidden={!visible.includes(n)}>
            <article className="note-item">
              <p className="mono">{n.topic}</p>
              <h3>{n.href ? <a href={n.href}>{n.title}</a> : n.title}</h3>
              <p className="meta mono">{n.meta}</p>
            </article>
          </li>
        ))}
      </ul>
    </>
  )
}
