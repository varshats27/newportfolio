import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'
import { skillGroups } from '../data/skills.js'

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Skills"
          title="What I work with, and how I use it."
          subtitle="Hover a skill to see how it shows up in real projects."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: gi * 0.06 }}
              className="glass rounded-2xl p-6"
            >
              <p className="font-mono text-xs tracking-[0.14em] uppercase text-blue mb-4">
                {group.category}
              </p>
              <div className="flex flex-col gap-1.5">
                {group.items.map((item) => (
                  <SkillPill key={item.name} item={item} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillPill({ item }) {
  const [hover, setHover] = useState(false)
  return (
    <div
      className="relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      tabIndex={0}
    >
      <div className="flex items-center justify-between rounded-lg px-3 py-2.5 hover:bg-white/[0.04] transition-colors cursor-default">
        <span className="text-sm text-ink">{item.name}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-cyan/70" />
      </div>
      {hover && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="absolute left-0 right-0 top-full mt-1 z-20 glass rounded-lg px-3 py-2 text-xs text-ink-dim leading-relaxed shadow-glow"
        >
          {item.use}
        </motion.div>
      )}
    </div>
  )
}
