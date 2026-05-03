import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { FiArrowRight, FiDownload } from 'react-icons/fi'
import { HERO_STATS } from '../utils/constants'

export default function Hero() {
  const scopeRef = useRef(null)

  /* GSAP entrance — staggered fade-up on load */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-item',
        { y: 70, opacity: 0, filter: 'blur(4px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.1,
          stagger: 0.14,
          ease: 'power3.out',
          delay: 0.15,
        },
      )
    }, scopeRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute top-1/4 right-[8%] w-[520px] h-[520px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgb(var(--color-accent)/0.06) 0%, transparent 68%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-1/4 left-[5%] w-[350px] h-[350px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgb(var(--color-accent)/0.04) 0%, transparent 68%)',
        }}
      />

      <div ref={scopeRef} className="max-w-6xl mx-auto px-6 md:px-8 w-full">
        {/* Eyebrow */}
        <div className="hero-item opacity-0 text-accent text-sm sm:text-base font-semibold tracking-[0.25em] uppercase mb-5">
          Jay Bodra
        </div>

        {/* Headline */}
        <h1 className="hero-item opacity-0 text-4xl sm:text-6xl md:text-7xl font-extrabold leading-[1.08] mb-6 text-fg">
          MERN Stack<br />Developer
        </h1>

        {/* Sub-headline */}
        <p className="hero-item opacity-0 text-muted text-base sm:text-lg max-w-xl mb-10 leading-relaxed">
          I build scalable and secure web applications using React.js, Node.js,
          Express.js, and MongoDB, with a focus on clean UI and reliable performance.
        </p>

        {/* CTA buttons */}
        <div className="hero-item opacity-0 flex flex-wrap gap-4">
          <a href="#projects" className="btn-accent">
            View Projects <FiArrowRight />
          </a>
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Download CV <FiDownload />
          </a>
        </div>

        {/* Stats */}
        <div className="hero-item opacity-0 flex flex-wrap gap-12 mt-16">
          {HERO_STATS.map(({ value, label }) => (
            <motion.div
              key={label}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="text-5xl text-accent font-extrabold leading-none mb-2">
                {value}
              </div>
              <p className="text-muted text-sm font-medium">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
