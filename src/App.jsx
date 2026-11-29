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

  return (
    <>
      <Loader />
      <CustomCursor />

      {/* Navbar + Hero share the hero-bg image */}
      <div
        className="relative overflow-hidden rounded-xl mt-5 max-w-[98%] mx-auto"
        style={{ backgroundImage: "url('/hero-bg.png')", backgroundSize: 'cover', backgroundPosition: 'center top' }}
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
