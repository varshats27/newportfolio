import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'
import { process } from '../data/process.js'

export default function HowIBuild() {
  return (
    <section className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Process" title="How I build." />

        <div className="mt-16 relative">
          <div className="hidden lg:block absolute top-6 left-[8%] right-[8%] h-px bg-border">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-grad-primary"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4">
            {process.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="relative"
              >
                <div className="lg:absolute lg:-top-[10px] w-3 h-3 rounded-full bg-cyan shadow-glow mb-4 lg:mb-0" />
                <div className="lg:mt-8">
                  <span className="font-mono text-xs text-blue">{step.number}</span>
                  <h3 className="font-display font-semibold text-base mt-1.5">{step.title}</h3>
                  <p className="text-ink-dim text-sm leading-relaxed mt-1.5">{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
