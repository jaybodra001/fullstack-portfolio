import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SKILLS } from '../utils/constants'

export default function Skills() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="skills" className="py-32 bg-bg-darker" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          Skills
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 44 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative bg-bg-card rounded-2xl p-9 border border-fg/5 overflow-hidden cursor-default"
            >
              {/* Diagonal accent corner */}
              <div
                className="absolute top-0 right-0 w-10 h-10 transition-all duration-300"
                style={{
                  background:
                    'linear-gradient(225deg, transparent 50%, rgb(var(--color-accent)/0.2) 50%)',
                }}
              />
              <div
                className="absolute top-0 right-0 w-10 h-10 opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{
                  background:
                    'linear-gradient(225deg, transparent 50%, rgb(var(--color-accent)/0.85) 50%)',
                }}
              />

              <h3 className="text-fg text-xl font-bold mb-5">{skill.title}</h3>

              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-fg/5 border border-fg/[0.03] text-muted text-xs font-medium px-3 py-1.5 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
