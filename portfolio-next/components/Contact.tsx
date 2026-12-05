import { contact, type Endpoint } from '@/content/site'
import CopyButton from './CopyButton'

const actions: Record<Endpoint['kind'], string> = { email: '', github: '↗', linkedin: '↗', resume: '↓' }

/** Renders the value, allowing a line break before `breakBefore` on narrow screens. */
function Value({ e }: { e: Endpoint }) {
  if (!e.breakBefore || !e.value.includes(e.breakBefore)) return <>{e.value}</>
  const at = e.value.indexOf(e.breakBefore)
  return <>{e.value.slice(0, at)}<wbr />{e.value.slice(at)}</>
}

export default function Contact() {
  return (
    <section className="sec" id="contact" aria-labelledby="contact-title">
      <div className="spine">
        <p className="node mono">/contact <b>· node 5 of 5</b></p>
        <div className="grid12">
          <div className="contact__intro">
            <h2 id="contact-title">{contact.title}</h2>
            <p className="lede">{contact.lede}</p>
          </div>
          <ul className="ends sec__body">
            {contact.endpoints.map((e) => (
              <li key={e.kind}>
                <span className="mono">{e.kind}</span>
                {e.href
                  ? <a className="ends__val" href={e.href}><Value e={e} /></a>
                  : <span className="ends__val placeholder"><Value e={e} /></span>}
                {e.kind === 'email'
                  ? <span className="ends__act"><CopyButton email={e.value} /></span>
                  : <span className="ends__act mono" aria-hidden="true">{actions[e.kind]}</span>}
              </li>
            ))}
          </ul>
        </div>
        <p className="end-node mono">end of graph · <a href="#intro">back to /intro</a></p>
      </div>
    </section>
  )
}
