import { projects, type Project } from '@/content/site'
import { signature } from '@/lib/signature'
import { EdgeNext, Section } from './Section'

/** Generative signature, computed at render time: no client JavaScript needed. */
function Signature({ n, k }: { n: number; k: number }) {
  const { d, points } = signature(n, k)
  return (
    <svg className="sig" viewBox="0 0 100 100" aria-hidden="true">
      <circle className="sig__rim" cx="50" cy="50" r="44" />
      <path className="sig__chords" d={d} />
      {points.map((p) => (
        <circle key={p.x + p.y} className={p.first ? 'sig__pt0' : 'sig__pt'} cx={p.x} cy={p.y} r={p.first ? 2.6 : 1.8} />
      ))}
    </svg>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const titleId = `${p.id}-title`
  return (
    <article className="project grid12" aria-labelledby={titleId}>
      <div className="project__id">
        <Signature n={p.signature.n} k={p.signature.k} />
        <div>
          <h3 id={titleId}>{p.name}</h3>
          <p className="project__meta mono">
            <span className={p.badge.variant === 'prepared' ? 'badge badge--prepared' : 'badge'}><i aria-hidden="true" />{p.badge.text}</span>
            <span>{`sig · n${p.signature.n} · k${p.signature.k}`}</span>
          </p>
        </div>
      </div>
      <div className="project__info">
        <dl className="facts">
          <div className="w2"><dt className="mono">Overview</dt><dd>{p.overview}</dd></div>
          <div><dt className="mono">Current status</dt><dd className={p.status.placeholder ? 'is-ph' : undefined}>{p.status.text}</dd></div>
          <div className="w2"><dt className="mono">My role</dt><dd>{p.role}</dd></div>
          <div>
            <dt className="mono">Technologies</dt>
            <dd className="chips">
              {p.technologies.map((t) => (
                <span key={t.name} className={t.placeholder ? 'chip mono' : 'chip chip--set mono'}>{t.name}</span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="mono">Links</dt>
            <dd className="links">
              {p.links.map((l) => l.href
                ? <a key={l.label} href={l.href}>{l.label}</a>
                : <span key={l.label} className="is-ph">{l.label}</span>)}
            </dd>
          </div>
        </dl>
        {/* Information-flow diagram hidden until approved (see README). */}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" index={3}>
      <h2 id="projects-title">{projects.title}</h2>
      <p className="lede">{projects.lede}</p>
      <div className="sec__body">
        {projects.items.map((p) => <ProjectCard key={p.id} p={p} />)}
      </div>
      <EdgeNext href="#notes" label="Technical notes" />
    </Section>
  )
}
