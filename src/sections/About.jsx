import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'

const FOCUS_AREAS = [
  'AI automation',
  'Workflow automation',
  'REST APIs',
  'Webhooks',
  'Python',
  'FastAPI',
  'JSON pipelines',
  'LLM integrations',
  'Data extraction',
  'Backend integrations',
]

// Only stats explicitly supported by the resume — no invented numbers.
const STATS = [
  { label: '4+ Live Projects' },
  { label: 'AI Automation' },
  { label: 'API Integrations' },
  { label: 'Backend Development' },
]

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="About"
          title="Turning manual processes into intelligent systems."
        />

        <div className="mt-10 grid md:grid-cols-[1.3fr_1fr] gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-ink-dim text-base sm:text-lg leading-relaxed space-y-5"
          >
            <p>
              I build production-grade workflow automations using n8n, Make, and Zapier —
              connecting systems through REST APIs, webhooks, and JSON pipelines that hold up
              under real business use. Where a workflow needs intelligence, I integrate LLMs
              directly into it, with prompt design built for consistent, structured output.
            </p>
            <p>
              I'm now expanding from integration into backend software development with Python
              and FastAPI — building the systems I've spent the last year connecting, deploying
              them on Railway, and treating edge-case validation as part of shipping, not an
              afterthought.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {FOCUS_AREAS.map((f) => (
                <span
                  key={f}
                  className="font-mono text-xs text-ink-dim border border-border rounded-full px-3 py-1.5"
                >
                  {f}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 content-start">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="glass rounded-2xl p-5 hover:border-blue/50 transition-colors"
              >
                <p className="font-display font-semibold text-lg">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
