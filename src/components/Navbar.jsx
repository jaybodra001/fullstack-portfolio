import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'
import useScrollDirection from '../hooks/useScrollDirection'
import useActiveSection from '../hooks/useActiveSection'
import { NAV_LINKS } from '../utils/constants'

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'resume']

export default function Navbar({ isDark, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { direction, scrollY }  = useScrollDirection()
  const active                  = useActiveSection(SECTION_IDS)
  const hidden                  = direction === 'down' && scrollY > 80

  return (
    <motion.nav
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="fixed top-0 left-0 w-full z-50 border-b border-fg/5"
      style={{ background: 'rgb(var(--color-bg) / 0.85)', backdropFilter: 'blur(14px)' }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-5 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="text-xl md:text-2xl font-extrabold tracking-tight text-fg">
          Jay Bodra
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map(({ label, href }) => {
            const id    = href.replace('#', '')
            const isAct = active === id
            return (
              <a
                key={label}
                href={href}
                className={`relative text-sm font-medium transition-colors duration-300 group
                  ${isAct ? 'text-fg' : 'text-muted hover:text-fg'}`}
              >
                {label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-0.5 bg-accent transition-all duration-300
                    ${isAct ? 'w-full' : 'w-0 group-hover:w-full'}`}
                />
              </a>
            )
          })}

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-fg/10 text-muted hover:text-fg hover:border-accent transition-all duration-300"
          >
            {isDark ? <FiSun size={15} /> : <FiMoon size={15} />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-3">
          <button onClick={toggleTheme} aria-label="Toggle theme" className="text-muted">
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="text-fg"
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-bg-darker border-t border-fg/5 px-8 py-6 flex flex-col gap-5"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-muted hover:text-fg transition-colors font-medium"
              >
                {label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
