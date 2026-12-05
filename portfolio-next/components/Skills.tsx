import { skills, statuses, type Status } from '@/content/site'
import { EdgeNext, Section } from './Section'

const order: Status[] = ['used', 'practising', 'studying', 'exploring']

export default function Skills() {
  return (
    <Section id="skills" index={2}>
      <h2 id="skills-title">{skills.title}</h2>
      <p className="lede">{skills.lede}</p>
      <div className="sec__body">
        <ul className="legend mono" aria-label="Status key">
          {order.map((s) => (
            <li key={s}><i className={`st ${statuses[s].className}`} aria-hidden="true" />{statuses[s].label}</li>
          ))}
        </ul>
        <div className="bus">
          {skills.categories.map((c) => (
            <div className="skill" key={c.name}>
              <h3>{c.name}</h3>
              <ul>
                {c.items.map((it) => (
                  <li key={it.name}>
                    <i className={`st ${statuses[it.status].className}`} aria-hidden="true" />
                    {it.name}
                    <span className="sr-only">: {statuses[it.status].label.toLowerCase()}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="note">{skills.note}</p>
      </div>
      <EdgeNext href="#projects" label="Projects" />
    </Section>
  )
}
