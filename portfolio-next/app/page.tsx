import About from '@/components/About'
import Contact from '@/components/Contact'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Notes from '@/components/Notes'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import { site } from '@/content/site'

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <div className="wrap">
          <About />
          <Skills />
          <Projects />
          <Notes />
          <Contact />
        </div>
      </main>
      <footer className="footer">
        <div className="wrap mono"><span>{site.name}</span><span>{site.footerRight}</span></div>
      </footer>
    </>
  )
}
