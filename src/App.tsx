import DemoBanner from './components/DemoBanner'
import Header from './components/Header'
import Hero from './components/Hero'
import Reassurance from './components/Reassurance'
import Expertise from './components/Expertise'
import Mediation from './components/Mediation'
import About from './components/About'
import Process from './components/Process'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a
        href="#accueil"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-navy focus:font-semibold"
      >
        Aller au contenu principal
      </a>
      <DemoBanner />
      <Header />
      <main>
        <Hero />
        <Reassurance />
        <Expertise />
        <Mediation />
        <About />
        <Process />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
