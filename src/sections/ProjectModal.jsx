import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowRight } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (project) closeRef.current?.focus()
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = project ? 'hidden' : ''
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto glass rounded-3xl p-7 sm:p-10 mt-16 sm:mt-0"
          >
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 p-2 rounded-full border border-border text-ink-dim hover:text-ink hover:border-blue transition-colors"
            >
              <X size={18} />
            </button>

            <span className="font-mono text-xs text-blue tracking-wide">
              PROJECT {project.number}
            </span>
            <h3
              id="project-modal-title"
              className="font-display font-semibold text-2xl sm:text-3xl mt-2 pr-10"
            >
              {project.title}
            </h3>

            <div className="flex flex-wrap gap-2 mt-4">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] text-ink-dim border border-border rounded-full px-2.5 py-1"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Interactive workflow diagram */}
            <div className="mt-8">
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-faint mb-4">
                Workflow
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {project.workflow.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.15 + i * 0.06 }}
                      className="rounded-xl border border-border bg-white/[0.03] px-3.5 py-2.5 hover:border-blue/60 hover:bg-white/[0.06] transition-colors"
                    >
                      <span className="font-mono text-xs text-ink whitespace-nowrap">{step}</span>
                    </motion.div>
                    {i < project.workflow.length - 1 && (
                      <ArrowRight size={14} className="text-ink-faint shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9 grid sm:grid-cols-3 gap-6">
              <ModalBlock label="Problem" text={project.caseStudy.problem} />
              <ModalBlock label="Solution" text={project.caseStudy.solution} />
              <ModalBlock label="My Contribution" text={project.caseStudy.contribution} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ModalBlock({ label, text }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-violet mb-2">{label}</p>
      <p className="text-sm text-ink-dim leading-relaxed">{text}</p>
    </div>
  )
}
