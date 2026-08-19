const TECH = [
  'Python', 'FastAPI', 'n8n', 'Make.com', 'Zapier', 'REST APIs',
  'Webhooks', 'LLM', 'Airtable', 'Google Sheets', 'Railway', 'Git', 'JSON',
]

export default function Marquee() {
  const track = [...TECH, ...TECH]
  return (
    <div className="relative border-y border-border-soft py-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent z-10" />
      <div className="marquee-track">
        {track.map((t, i) => (
          <span
            key={i}
            className="font-mono text-sm text-ink-faint px-8 hover:text-ink transition-colors whitespace-nowrap"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
