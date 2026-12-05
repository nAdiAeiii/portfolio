import { about } from '@/content/site'
import { PrincipleIcon } from './icons'
import { EdgeNext, Section } from './Section'

export default function About() {
  return (
    <Section id="about" index={1}>
      <h2 id="about-title">{about.title}</h2>
      <div className="about grid12 sec__body">
        <div className="about__main">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <ul className="principles">
            {about.principles.map((p) => (
              <li key={p.title}>
                <PrincipleIcon name={p.icon} />
                <div><h3>{p.title}</h3><p>{p.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="about__path">
          <p className="mono mut" id="path-title">{about.areasLabel}</p>
          <ul className="path" aria-labelledby="path-title">
            {about.areas.map((a) => (
              <li key={a.title} className={a.now ? 'is-now' : undefined}>
                <span className="path__n" aria-hidden="true" />
                <div><h3>{a.title}</h3><p>{a.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <EdgeNext href="#skills" label="Skills" />
    </Section>
  )
}
