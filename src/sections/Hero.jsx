import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import AutomationNetwork from '../animations/AutomationNetwork.jsx'
import MagneticButton from '../components/MagneticButton.jsx'
import { site } from '../data/site.js'

export default function Hero() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0">
        <AutomationNetwork />
        <div className="absolute inset-0 bg-grad-radial-blue opacity-60" />
        <div className="grain" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-14 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan" />
              </span>
              <span className="font-mono text-xs text-ink-dim tracking-wide">Open to opportunities</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-mono text-xs sm:text-sm tracking-[0.18em] uppercase text-ink-faint mb-5"
            >
              AI Automation Engineer · Backend Developer
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-semibold text-[clamp(2.2rem,6vw,4rem)] leading-[1.05] tracking-tight"
            >
              Building intelligent automations.
              <br />
              <span className="text-gradient">Connecting ideas to systems.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-7 text-ink-dim text-base sm:text-lg leading-relaxed max-w-xl"
            >
              AI Automation Engineer with hands-on experience building production-grade workflow
              automations using n8n, Make, and Zapier. I build AI-powered workflows, API integrations,
              data pipelines, and backend services.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                as="a"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#projects')
                }}
                className="inline-flex items-center gap-2 rounded-full bg-ink text-bg px-6 py-3 text-sm font-medium hover:shadow-glow"
              >
                View My Work <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#contact')
                }}
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-blue hover:text-blue"
              >
                Let&rsquo;s Connect
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-14 flex items-center gap-3 text-ink-faint text-sm"
            >
              <MapPin size={14} />
              <span className="font-mono">{site.location}</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto md:mx-0 w-full max-w-[320px]"
          >
            <div className="absolute -inset-3 rounded-[28px] bg-grad-primary opacity-25 blur-2xl" />
            <div className="relative rounded-[24px] overflow-hidden border border-border glass">
              <img
                src={site.portraitImage}
                alt={`Portrait of ${site.name}`}
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                <p className="font-display font-semibold text-sm">{site.name}</p>
                <p className="font-mono text-[11px] text-ink-dim">{site.location}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
