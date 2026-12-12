import { useEffect, useRef, useState } from 'react'
import './Particles/Particles.css'

export default function CursorGlow() {
  const [visible, setVisible] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      if (!visible) setVisible(true)
    }
    const onLeave = () => setVisible(false)
    const media = window.matchMedia('(pointer: fine)')
    if (!media.matches) return

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [visible])

  if (!visible) return null
  return (
    <div className="cursor-glow" style={{ transform: `translate(${pos.x - 22}px, ${pos.y - 22}px)` }} />
  )
}
