import { notes } from '@/content/site'
import NotesList from './NotesList'
import { EdgeNext, Section } from './Section'

export default function Notes() {
  return (
    <Section id="notes" index={4}>
      <h2 id="notes-title">{notes.title}</h2>
      <div className="sec__body">
        {notes.items.length ? (
          <NotesList items={notes.items} />
        ) : (
          <>
            <ul className="notes" />
            <p className="notes-empty">{notes.empty}</p>
          </>
        )}
        <p className="topics-label mono" id="topics-title">{notes.topicsLabel}</p>
        <ul className="topic-list" aria-labelledby="topics-title">
          {notes.topics.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
      <EdgeNext href="#contact" label="Contact" />
    </Section>
  )
}
