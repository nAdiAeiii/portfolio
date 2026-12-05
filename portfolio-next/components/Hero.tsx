import { graph, hero, site } from '@/content/site'
import Diagram from './Diagram'
import { ArrowRight } from './icons'
import { NodeLabel } from './Section'

export default function Hero() {
  return (
    <section className="hero" id="intro" aria-labelledby="intro-title">
      <div className="wrap"><div className="spine">
        <NodeLabel path={hero.node} note={hero.nodeNote} />
        <div className="hero__grid grid12">
          <div className="hero__text">
            <h1 id="intro-title">{site.name}</h1>
            <p className="hero__lead">{hero.lead}</p>
            <p className="hero__sub">{hero.sub}</p>
            <div className="ctas">
              <a className="btn btn--primary" href={hero.cta.href}>{hero.cta.label} <ArrowRight /></a>
            </div>
          </div>

          <Diagram hubs={graph.hubs} core={graph.core} caption={graph.caption} />

          <dl className="strip">
            {hero.strip.map((s) => (
              <div key={s.term}><dt className="mono">{s.term}</dt><dd>{s.value}</dd></div>
            ))}
          </dl>
        </div>
      </div></div>
    </section>
  )
}
