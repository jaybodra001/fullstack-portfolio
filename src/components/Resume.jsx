import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiDownload, FiEye, FiFileText } from 'react-icons/fi'

const PDF_PATH = '/resume.html'

export default function Resume() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="resume" className="py-32 bg-bg-darker" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          Resume
        </motion.h2>

        <motion.div
          className="bg-bg-card rounded-3xl p-10 md:p-14 border border-fg/5
                     flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          initial={{ opacity: 0, y: 44 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
              <FiFileText className="text-accent" size={24} />
            </div>
            <div>
              <h3 className="text-fg text-xl font-bold mb-1">Jay Bodra — Resume</h3>
              <p className="text-muted text-sm">MERN Stack Developer · Surat, Gujarat</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href={PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <FiEye /> View Resume
            </a>
            <a
              href={PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent"
            >
              <FiDownload /> Save as PDF
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
