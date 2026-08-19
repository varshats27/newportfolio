import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, MapPin, Send, Check } from 'lucide-react'
import { site } from '../data/site.js'
import MagneticButton from '../components/MagneticButton.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sent

  // NOTE: This form is intentionally not wired to a real email service yet.
  // To make it actually send messages, connect Formspree or EmailJS here —
  // see the "Wiring up the contact form" section in README.md for exact steps.
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Contact form submitted (not yet connected to a backend):', form)
    setStatus('sent')
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section id="contact" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-blue mb-3">Contact</p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl leading-[1.15] tracking-tight">
              Let&rsquo;s build something intelligent.
            </h2>
            <p className="mt-5 text-ink-dim leading-relaxed max-w-md">
              Have an automation problem, backend challenge, or interesting project? Let&rsquo;s connect.
            </p>

            <div className="mt-9 flex flex-col gap-4">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-3 text-sm hover:text-blue transition-colors group w-fit"
              >
                <span className="p-2 rounded-full border border-border group-hover:border-blue transition-colors">
                  <Mail size={15} />
                </span>
                {site.email}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm hover:text-blue transition-colors group w-fit"
              >
                <span className="p-2 rounded-full border border-border group-hover:border-blue transition-colors">
                  <Linkedin size={15} />
                </span>
                LinkedIn
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm hover:text-blue transition-colors group w-fit"
              >
                <span className="p-2 rounded-full border border-border group-hover:border-blue transition-colors">
                  <Github size={15} />
                </span>
                GitHub
              </a>
              <span className="inline-flex items-center gap-3 text-sm text-ink-dim w-fit">
                <span className="p-2 rounded-full border border-border">
                  <MapPin size={15} />
                </span>
                {site.location}
              </span>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass rounded-3xl p-7 sm:p-9 flex flex-col gap-5"
          >
            <Field
              label="Name"
              type="text"
              value={form.name}
              onChange={(v) => setForm((f) => ({ ...f, name: v }))}
              required
            />
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => setForm((f) => ({ ...f, email: v }))}
              required
            />
            <div>
              <label className="font-mono text-xs text-ink-faint uppercase tracking-wide">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="mt-2 w-full bg-white/[0.03] border border-border rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-blue outline-none transition-colors resize-none"
                placeholder="Tell me about the project or role..."
              />
            </div>

            <MagneticButton
              as="button"
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink text-bg px-6 py-3 text-sm font-medium hover:shadow-glow w-fit"
            >
              {status === 'sent' ? (
                <>
                  Message noted <Check size={16} />
                </>
              ) : (
                <>
                  Send Message <Send size={15} />
                </>
              )}
            </MagneticButton>
            {status === 'sent' && (
              <p className="text-xs text-ink-faint font-mono">
                This form isn&rsquo;t connected to email yet — reach out directly for now.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, type, value, onChange, required }) {
  return (
    <div>
      <label className="font-mono text-xs text-ink-faint uppercase tracking-wide">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full bg-white/[0.03] border border-border rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-blue outline-none transition-colors"
      />
    </div>
  )
}
