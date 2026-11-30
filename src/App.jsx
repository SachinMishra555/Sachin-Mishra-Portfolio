import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Process from './components/Process'
import Skills from './components/Skills'
import Footer from './components/Footer'
import Loader from './components/Loader'
import BackToTop from './components/BackToTop'
import CustomCursor from './components/CustomCursor'
import SalesCoachCaseStudy from './components/case-studies/SalesCoachCaseStudy'
import TamimiCheckoutCaseStudy from './components/case-studies/TamimiCheckoutCaseStudy'
import NimbusCaseStudy from './components/case-studies/NimbusCaseStudy'
import OmariedenCaseStudy from './components/case-studies/OmariedenCaseStudy'
import useScrollReveal from './hooks/useScrollReveal'
import useSmoothScroll from './hooks/useSmoothScroll'

export default function App() {
  const [route, setRoute] = useState(() => window.location.pathname)

  useScrollReveal(route)
  useSmoothScroll()

  useEffect(() => {
    const onPopState = () => setRoute(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
      setRoute(path)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  if (route === '/work/salescoach') {
    return (
      <>
        <CustomCursor />
        <SalesCoachCaseStudy onBack={() => navigate('/')} />
        <BackToTop />
      </>
    )
  }

  if (route === '/work/tamimi-checkout') {
    return (
      <>
        <CustomCursor />
        <TamimiCheckoutCaseStudy onBack={() => navigate('/')} />
        <BackToTop />
      </>
    )
  }

  if (route === '/work/nimbus') {
    return (
      <>
        <CustomCursor />
        <NimbusCaseStudy onBack={() => navigate('/')} />
        <BackToTop />
      </>
    )
  }

  if (route === '/work/omarieden') {
    return (
      <>
        <CustomCursor />
        <OmariedenCaseStudy onBack={() => navigate('/')} />
        <BackToTop />
      </>
    )
  }

  return (
    <>
      <Loader />
      <CustomCursor />

      {/* Navbar + Hero share the architectural 32px grid + vignette */}
      <div
        className="relative overflow-hidden bg-[#0E1015] border-b border-white/10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 65% 45%, rgba(248, 207, 37, 0.06), transparent 55%), linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 32px 32px, 32px 32px',
        }}
      >
        <Navbar />
        <Hero />
      </div>

      <main>
        <About />
        <Work onOpenCaseStudy={navigate} />
        <Process />
        <Skills />
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}
