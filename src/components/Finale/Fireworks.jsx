import { useEffect, useRef } from 'react'

export default function Fireworks() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0
    let particles = []
    let disposed = false
    let raf = null

    const COLORS = [
      '216,183,121', // gold
      '217,166,179', // rose
      '185,167,217', // lavender
      '255,247,239', // ivory
      '232,207,160', // champagne
    ]

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const launchBurst = () => {
      const bx = Math.random() * w * 0.8 + w * 0.1
      const by = Math.random() * h * 0.35 + h * 0.15
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      const count = Math.floor(Math.random() * 36) + 48
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.4
        const speed = Math.random() * 2.2 + 0.6
        particles.push({
          x: bx, y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: Math.random() * 2 + 1,
          a: 0.85 + Math.random() * 0.15,
          decay: 0.008 + Math.random() * 0.008,
          color,
          tw: Math.random() * Math.PI * 2,
        })
      }
    }

    const tick = () => {
      if (disposed) return
      ctx.clearRect(0, 0, w, h)
      // occasional launches
      if (Math.random() < 0.02 && particles.length < 900) launchBurst()

      particles = particles.filter((p) => p.a > 0.01)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.015
        p.vx *= 0.985
        p.a -= p.decay
        p.tw += 0.12
        const alpha = Math.max(0, p.a) * (0.7 + 0.3 * Math.sin(p.tw))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color},${alpha})`
        ctx.shadowBlur = 10
        ctx.shadowColor = `rgba(${p.color},0.9)`
        ctx.fill()
        ctx.shadowBlur = 0
      }
      raf = requestAnimationFrame(tick)
    }

    launchBurst()
    setTimeout(launchBurst, 400)
    setTimeout(launchBurst, 900)
    raf = requestAnimationFrame(tick)

    const onResize = () => resize()
    window.addEventListener('resize', onResize)
    return () => {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />
}
