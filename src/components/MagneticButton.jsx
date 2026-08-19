import { useRef, useState } from 'react'

/**
 * A button that subtly follows the cursor within its bounds ("magnetic" effect).
 * No-ops gracefully when prefers-reduced-motion is set.
 */
export default function MagneticButton({ as: Tag = 'a', className = '', children, ...props }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const handleMove = (e) => {
    if (reduced || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = e.clientX - r.left - r.width / 2
    const y = e.clientY - r.top - r.height / 2
    setPos({ x: x * 0.25, y: y * 0.25 })
  }
  const handleLeave = () => setPos({ x: 0, y: 0 })

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
