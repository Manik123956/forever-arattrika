import { useEffect, useRef } from 'react'
import './Particles.css'

const GOLD = '216,183,121'
const ROSE = '217,166,179'
const IVORY = '255,247,239'
const LAVENDER = '185,167,217'

/**
 * Canvas particle layer — golden dust, twinkling stars & drifting petals.
 * Props:
 *   density  — 0..1 particle density multiplier
 *   petals   — whether to draw floating petals
 *   burst    — number of particles to burst from center-bottom (on mount / change)
 *   className
 */
export default function Particles({ density = 1, petals = true, burst = 0, className = '' }) {
  const canvasRef = useRef(null)
  const burstRef = useRef(burst)
  burstRef.current = burst

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let raf = null
    let w = 0, h = 0
    let particles = []
    let bursts = []
    let petalField = []
    let disposed = false

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const COLORS = [GOLD, ROSE, IVORY, LAVENDER]

    const makeParticle = (fromBurst = false) => {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      return {
        x: fromBurst ? w / 2 : Math.random() * w,
        y: fromBurst ? h * 0.72 : Math.random() * h,
        vx: fromBurst ? (Math.random() - 0.5) * 6 : (Math.random() - 0.5) * 0.25,
        vy: fromBurst ? -(Math.random() * 5 + 2) : -(Math.random() * 0.35 + 0.05),
        r: Math.random() * 2.2 + 0.6,
        a: Math.random() * 0.7 + 0.2,
        tw: Math.random() * Math.PI * 2,
        twSpeed: Math.random() * 0.02 + 0.005,
        color,
        life: fromBurst ? 1 : Infinity,
        decay: fromBurst ? 0.008 + Math.random() * 0.008 : 0,
      }
    }

    const makePetal = () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 10 + 6,
      vy: Math.random() * 0.4 + 0.15,
      vx: Math.sin(Math.random() * Math.PI * 2) * 0.3,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.01 + 0.004,
      color: Math.random() > 0.5 ? ROSE : GOLD,
      alpha: Math.random() * 0.35 + 0.12,
    })

    const seed = () => {
      const count = Math.round(Math.min(140, Math.max(30, (w * h) / 16000)) * density)
      particles = Array.from({ length: count }, () => makeParticle(false))
      petalField = petals && !reduced ? Array.from({ length: Math.round(16 * density) }, makePetal) : []
    }

    const fireBurst = (n) => {
      for (let i = 0; i < n; i++) bursts.push(makeParticle(true))
    }

    const drawPetal = (p, t) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = `rgba(${p.color},1)`
      ctx.beginPath()
      // simple petal shape
      ctx.moveTo(0, -p.size)
      ctx.bezierCurveTo(p.size * 0.7, -p.size * 0.4, p.size * 0.6, p.size * 0.6, 0, p.size)
      ctx.bezierCurveTo(-p.size * 0.6, p.size * 0.6, -p.size * 0.7, -p.size * 0.4, 0, -p.size)
      ctx.fill()
      ctx.restore()
    }

    const tick = (t) => {
      if (disposed) return
      ctx.clearRect(0, 0, w, h)

      // ambient particles
      for (const p of particles) {
        p.tw += p.twSpeed
        p.x += p.vx
        p.y += p.vy
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w }
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        const alpha = p.a * (0.55 + 0.45 * Math.sin(p.tw))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color},${alpha})`
        ctx.shadowBlur = 8
        ctx.shadowColor = `rgba(${p.color},0.8)`
        ctx.fill()
        ctx.shadowBlur = 0
      }

      // burst particles
      bursts = bursts.filter((p) => p.life > 0)
      for (const p of bursts) {
        p.tw += p.twSpeed
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.06 // gravity
        p.vx *= 0.985
        p.life -= p.decay
        const alpha = Math.max(0, p.life) * p.a
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * (0.5 + p.life * 0.5), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color},${alpha})`
        ctx.shadowBlur = 12
        ctx.shadowColor = `rgba(${p.color},0.9)`
        ctx.fill()
        ctx.shadowBlur = 0
      }

      // petals
      for (const p of petalField) {
        p.sway += p.swaySpeed
        p.x += p.vx + Math.sin(p.sway) * 0.5
        p.y += p.vy
        p.rot += p.rotSpeed
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w }
        if (p.x > w + 20) p.x = -20
        if (p.x < -20) p.x = w + 20
        drawPetal(p, t)
      }

      raf = requestAnimationFrame(tick)
    }

    resize()
    seed()
    if (burstRef.current > 0) fireBurst(burstRef.current)

    const onResize = () => { resize(); seed() }
    window.addEventListener('resize', onResize)

    if (reduced) {
      // static single frame
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color},${p.a * 0.7})`
        ctx.fill()
      }
    } else {
      raf = requestAnimationFrame(tick)
    }
    // Watch for burst prop changes via a small interval check
    const burstInterval = setInterval(() => {
      const b = burstRef.current
      if (b > 0) {
        fireBurst(b)
        burstRef.current = 0
      }
    }, 300)

    return () => {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      clearInterval(burstInterval)
      window.removeEventListener('resize', onResize)
    }
  }, [density, petals])

  return <canvas ref={canvasRef} className={`particles-canvas ${className}`} aria-hidden="true" />
}
