import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ABOUT_BIO, ABOUT_DETAILS } from '../utils/constants'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay },
  },
})

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section id="about" className="py-32 bg-bg" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.h2
          className="section-title"
          variants={fadeUp()}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-14 items-center">
          {/* Bio */}
          <motion.div
            className="space-y-6 text-muted text-base sm:text-lg leading-relaxed"
            variants={fadeUp(0.1)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {ABOUT_BIO.map((para, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
            ))}
          </motion.div>

          {/* Info card */}
          <motion.div
            className="bg-bg-card rounded-3xl p-10 border border-fg/5 text-center"
            variants={fadeUp(0.22)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {/* <div className="text-5xl text-accent mb-8 font-bold">JB</div> */}

            {ABOUT_DETAILS.map(({ label, value }) => (
              <div key={label} className="mb-7 last:mb-0 text-left">
                <p className="text-muted text-xs uppercase tracking-widest mb-1">
                  {label}
                </p>
                <p className="text-fg font-semibold text-[1.05rem] whitespace-pre-line leading-snug">
                  {value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
