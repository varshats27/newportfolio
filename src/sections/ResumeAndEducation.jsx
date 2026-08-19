import { motion } from 'framer-motion'
import { Download, ExternalLink } from 'lucide-react'
import { site } from '../data/site.js'

export default function ResumeAndEducation() {
  return (
    <section className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10">
          {/* Resume CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-3xl p-9 sm:p-12 flex flex-col justify-center"
          >
            <h2 className="font-display font-semibold text-2xl sm:text-3xl">Want the full story?</h2>
            <p className="text-ink-dim mt-4 leading-relaxed max-w-md">
              Explore my resume to see my experience, technical skills, education, and projects.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href={site.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:border-blue hover:text-blue transition-colors"
              >
                View Resume <ExternalLink size={15} />
              </a>
              <a
                href={site.resumePdf}
                download="Varsha_TS_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-bg px-5 py-2.5 text-sm font-medium hover:shadow-glow transition-shadow"
              >
                Download Resume <Download size={15} />
              </a>
            </div>
          </motion.div>

          {/* Education + Languages */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="glass rounded-3xl p-8"
            >
              <p className="font-mono text-xs tracking-[0.14em] uppercase text-blue mb-4">
                Education
              </p>
              <h3 className="font-display font-semibold text-lg">
                B.E. — Computer Science &amp; Engineering
              </h3>
              <p className="text-ink-dim text-sm mt-2">
                Jawaharlal Nehru New College of Engineering, Shimoga
              </p>
              <p className="font-mono text-xs text-cyan mt-2">2022 – 2026</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="glass rounded-3xl p-8"
            >
              <p className="font-mono text-xs tracking-[0.14em] uppercase text-blue mb-4">
                Languages
              </p>
              <div className="flex gap-3">
                {['English', 'Kannada'].map((lang) => (
                  <span
                    key={lang}
                    className="font-mono text-xs border border-border rounded-full px-3.5 py-1.5 text-ink-dim"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
