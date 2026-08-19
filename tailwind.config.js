/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#030305',
        surface: '#0A0B10',
        raised: '#0F1117',
        border: 'rgba(255,255,255,0.08)',
        'border-soft': 'rgba(255,255,255,0.05)',
        ink: '#F5F6FA',
        'ink-dim': '#9AA1B2',
        'ink-faint': '#565C6C',
        blue: '#4C7CFF',
        violet: '#8B5CF6',
        cyan: '#22D3EE',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(90deg, #4C7CFF 0%, #8B5CF6 50%, #22D3EE 100%)',
        'grad-radial-blue': 'radial-gradient(circle, rgba(76,124,255,0.18) 0%, transparent 70%)',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(76,124,255,0.35)',
        'glow-violet': '0 0 40px -8px rgba(139,92,246,0.35)',
      },
    },
  },
  plugins: [],
}
