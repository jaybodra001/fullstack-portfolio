import { useState, useEffect } from 'react'
import Lenis from 'lenis'
import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import About       from './components/About'
import Skills      from './components/Skills'
import Projects    from './components/Projects'
import Resume      from './components/Resume'
import Footer      from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  const [isDark, setIsDark] = useState(true)

  /* Sync theme class on <html> */
  useEffect(() => {
    const root = document.documentElement
    if (isDark) root.classList.add('dark')
    else        root.classList.remove('dark')
  }, [isDark])

  /* Lenis smooth scroll */
  useEffect(() => {
    const lenis = new Lenis()
    let rafId
    const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf) }
    rafId = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(rafId); lenis.destroy() }
  }, [])

  return (
    <>
      <Navbar isDark={isDark} toggleTheme={() => setIsDark((d) => !d)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Resume />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
