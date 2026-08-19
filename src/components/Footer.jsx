import { Linkedin, Github, Mail } from 'lucide-react'
import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p className="font-display font-semibold text-sm">{site.name}</p>
          <p className="text-ink-dim text-sm mt-1">AI Automation Engineer · Backend Developer</p>
          <p className="text-ink-faint text-xs mt-1">Building intelligent systems, one workflow at a time.</p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full border border-border text-ink-dim hover:text-blue hover:border-blue transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full border border-border text-ink-dim hover:text-blue hover:border-blue transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="p-2 rounded-full border border-border text-ink-dim hover:text-blue hover:border-blue transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 pb-8">
        <p className="text-ink-faint text-xs font-mono">© 2026 {site.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
