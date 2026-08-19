import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'
import { experience } from '../data/experience.js'

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Experience" title="Where I've shipped this." />

        <div className="mt-14 relative pl-8 sm:pl-10">
          <div className="absolute left-[3px] sm:left-1 top-1 bottom-1 w-px bg-gradient-to-b from-blue via-violet to-cyan opacity-40" />
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <span className="absolute -left-8 sm:-left-10 top-1.5 w-2.5 h-2.5 rounded-full bg-blue shadow-glow" />

            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display font-semibold text-xl">{experience.role}</h3>
              <span className="font-mono text-xs text-cyan">{experience.duration}</span>
            </div>
            <p className="text-ink-dim text-sm mt-1">
              {experience.company} · {experience.location}
            </p>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {experience.achievements.map((a, i) => (
                <motion.div
                  key={a.tag}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="glass rounded-2xl p-5 hover:border-blue/50 transition-colors"
                >
                  <span className="font-mono text-[11px] tracking-wide text-violet uppercase">
                    {a.tag}
                  </span>
                  <p className="text-sm text-ink-dim leading-relaxed mt-3">{a.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
