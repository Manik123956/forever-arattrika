import { useEffect, useRef } from 'react'

export default function Confetti() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    let w = 0, h = 0
    let particles = []
    let disposed = false

    const COLORS = [
      'rgba(216,183,121,0.8)',
      'rgba(217,166,179,0.8)',
      'rgba(255,247,239,0.9)',
      'rgba(185,167,217,0.8)',
      'rgba(255,99,132,0.8)'
    ]

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
    }

    const init = () => {
      resize()
      for (let i = 0; i < 120; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.8,
          size: Math.random() * 8 + 4,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.4) * 12 + 4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.08 + 0.04,
          alpha: Math.random() * 0.8 + 0.2,
        })
      }
    }

    init()

    const draw = () => {
      if (disposed) return
      ctx.clearRect(0, 0, w, h)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.2
        p.rotation += p.rotationSpeed
        p.alpha *= 0.98

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.fill()
        ctx.restore()
      }

      // keep drawing until all particles fade out
      const alive = particles.some((p) => p.alpha > 0.02)
      if (alive) {
        requestAnimationFrame(draw)
      } else {
        // restart confetti burst every ~2.5s
        setTimeout(() => {
          if (disposed) return
          particles = Array.from({ length: 100 }, () => ({
            x: Math.random() * w,
            y: Math.random() * h * 0.8,
            size: Math.random() * 8 + 4,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.4) * 12 + 4,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.08 + 0.04,
            alpha: Math.random() * 0.8 + 0.2,
          }))
          requestAnimationFrame(draw)
        }, 2500)
      }
    }

    init()
    const loop = requestAnimationFrame(draw)
    return () => {
      disposed = true
      cancelAnimationFrame(loop)
    }
  }, [])

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />
}