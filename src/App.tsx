import { useLanguage } from './i18n/useLanguage'
import { useScrollReveal } from './hooks/useScrollReveal'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { SectionDivider } from './components/SectionDivider'
import { About } from './components/About'
import { WhyUs } from './components/WhyUs'
import { HowItWorks } from './components/HowItWorks'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import './App.css'

function App() {
  const { t } = useLanguage()
  useScrollReveal()

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t.nav.skipLink}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Services />
        <SectionDivider />
        <About />
        <SectionDivider />
        <WhyUs />
        <SectionDivider />
        <HowItWorks />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

export default App
