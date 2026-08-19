import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import ProjectModal from './ProjectModal.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  const [active, setActive] = useState(null)

  return (
    <section id="projects" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've Built"
          subtitle="Automation, integrations, data pipelines, and backend systems."
        />

        <div className="mt-14 grid gap-6">
          {projects.map((p, i) => (
            <motion.button
              key={p.number}
              onClick={() => setActive(p)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative text-left glass rounded-3xl p-7 sm:p-9 overflow-hidden hover:border-blue/50 transition-colors"
            >
              <div className="absolute -right-24 -top-24 w-64 h-64 rounded-full bg-grad-radial-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="max-w-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs text-blue">{p.number}</span>
                    <span className="h-px w-8 bg-border" />
                    <span className="font-mono text-[11px] text-ink-faint uppercase tracking-wide">
                      Case Study
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-xl sm:text-2xl group-hover:text-gradient transition-all">
                    {p.title}
                  </h3>
                  <p className="text-ink-dim text-sm sm:text-base leading-relaxed mt-3">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] text-ink-dim border border-border rounded-full px-2.5 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end gap-4 shrink-0">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-dim group-hover:text-blue transition-colors">
                    View case study <ArrowUpRight size={14} />
                  </span>
                  {/* mini workflow preview */}
                  <div className="hidden md:flex items-center gap-1.5">
                    {p.workflow.slice(0, 4).map((step, si) => (
                      <div key={step} className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] text-ink-faint border border-border-soft rounded-md px-2 py-1 whitespace-nowrap">
                          {step}
                        </span>
                        {si < 3 && <ArrowRight size={10} className="text-ink-faint" />}
                      </div>
                    ))}
                    {p.workflow.length > 4 && (
                      <span className="font-mono text-[10px] text-ink-faint">
                        +{p.workflow.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  )
}
