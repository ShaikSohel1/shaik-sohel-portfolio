import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutStatement from './components/AboutStatement'
import WhyMe from './components/WhyMe'
import ProjectsShowcase from './components/ProjectsShowcase'
import ExperienceCards from './components/ExperienceCards'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname)
    }

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href || href.length <= 1) return

      const target = document.getElementById(href.slice(1))
      if (!target) return

      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth' })
    }

    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [])

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#141414]">
      <Navbar />
      <main>
        <Hero />
        <AboutStatement />
        <WhyMe />
        <ProjectsShowcase />
        <ExperienceCards />
        <FaqSection />
      </main>
      <Footer />
    </div>
  )
}
