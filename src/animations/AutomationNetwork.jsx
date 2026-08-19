import { useEffect, useRef } from 'react'

// Node labels representing the systems Varsha actually connects.
const LABELS = ['API', 'LLM', 'n8n', 'Python', 'Database', 'Webhook', 'Airtable']

/**
 * A elegant, mouse-reactive network of glowing labeled nodes connected by
 * animated lines — meant to visually communicate "I build integrations and
 * automation systems" without being distracting. Plain canvas 2D, no heavy
 * 3D library, so it stays fast. Respects prefers-reduced-motion by rendering
 * a single static frame instead of looping.
 */
export default function AutomationNetwork() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width, height, dpr
    let nodes = []
    let mouse = { x: -9999, y: -9999 }
    let raf = null

    const COLORS = ['#4C7CFF', '#8B5CF6', '#22D3EE']

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildNodes()
    }

    function buildNodes() {
      const count = width < 640 ? 9 : 14
      nodes = Array.from({ length: count }).map((_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        r: 2.4 + Math.random() * 1.6,
        color: COLORS[i % COLORS.length],
        label: i < LABELS.length ? LABELS[i] : null,
      }))
    }

    function step() {
      ctx.clearRect(0, 0, width, height)

      // update positions
      if (!reduced) {
        nodes.forEach((n) => {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1

          // gentle attraction toward mouse within range
          const dx = mouse.x - n.x
          const dy = mouse.y - n.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 160) {
            n.x += dx * 0.0025
            n.y += dy * 0.0025
          }
        })
      }

      // connecting lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxDist = width < 640 ? 150 : 210
          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.28
            ctx.strokeStyle = `rgba(120, 140, 255, ${opacity})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // nodes + labels
      nodes.forEach((n) => {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 3.2, 0, Math.PI * 2)
        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 3.2)
        glow.addColorStop(0, n.color + '55')
        glow.addColorStop(1, n.color + '00')
        ctx.fillStyle = glow
        ctx.fill()

        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = n.color
        ctx.fill()

        if (n.label) {
          ctx.font = '500 11px "JetBrains Mono", monospace'
          ctx.fillStyle = 'rgba(255,255,255,0.55)'
          ctx.fillText(n.label, n.x + 10, n.y + 4)
        }
      })

      if (!reduced) raf = requestAnimationFrame(step)
    }

    function handleMouseMove(e) {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    function handleMouseLeave() {
      mouse.x = -9999
      mouse.y = -9999
    }

    resize()
    step()
    window.addEventListener('resize', resize)
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  )
}
