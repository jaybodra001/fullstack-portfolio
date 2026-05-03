import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { PROJECTS } from '../utils/constants'

export default function Projects() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.08 })

  return (
    <section id="projects" className="py-32 bg-bg" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              whileHover={{ y: -10, borderColor: 'rgb(var(--color-fg)/0.12)' }}
              className="bg-bg-card rounded-3xl p-9 border border-fg/5 flex flex-col transition-colors duration-300"
            >
              {/* Status badge */}
              <div className="flex items-center gap-2 text-muted text-xs font-medium mb-5">
                <span
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    project.isLive
                      ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.55)]'
                      : 'bg-muted'
                  }`}
                />
                {project.isLive ? `Live · ${project.type}` : project.type}
              </div>

              <h3 className="text-fg text-2xl sm:text-3xl font-bold mb-3">
                {project.title}
              </h3>

              <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
                {project.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-7">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-fg/10 text-fg text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Link */}
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 text-accent font-semibold text-sm hover:underline underline-offset-4"
                >
                  View Project <FiArrowUpRight size={15} />
                </a>
              ) : (
                <span className="mt-auto text-muted text-sm">Private / Source</span>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
