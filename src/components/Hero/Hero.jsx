import { motion } from 'framer-motion'
import { Sparkles, Star, ArrowDown } from 'lucide-react'
import Particles from '../Particles/Particles.jsx'
import { HERO_PHOTO } from '../../data/content.js'

export default function Hero() {
  return (
    <section className="hero section" id="hero">
      <Particles density={0.9} petals={true} className="hero-particles" />
      <div className="orb orb-hero-gold" />
      <div className="orb orb-hero-rose" />

      <div className="container">
        <motion.div
          className="hero-kicker kicker"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          Birthday Reveal
        </motion.div>

        <motion.div
          className="hero-titles"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.5 }}
        >
          <motion.span
            className="h1-hero h-display grad-text"
            style={{ fontSize: 'clamp(4.2rem, 14vw, 10rem)', lineHeight: 0.92 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7 }}
          >
            HAPPY BIRTHDAY
          </motion.span>

          <motion.span
            className="name-hero h-display grad-text"
            style={{ fontSize: 'clamp(3.2rem, 12vw, 7rem)', lineHeight: 1.0 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.15 }}
          >
            ARATTRIKA
          </motion.span>
        </motion.div>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
        >
          Today, the world celebrates someone truly special.
        </motion.p>

        <motion.div
          className="hero-visual-wrap"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.1 }}
        >
          <div className="photo-frame">
            <div className="frame-shadow" />
            <div className="frame-border">
              <img
                src={HERO_PHOTO.src}
                alt={HERO_PHOTO.alt}
                className="hero-photo"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
          <div className="hero-sparkle-1" />
          <div className="hero-sparkle-2" />
        </motion.div>

        <motion.div
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.7 }}
        >
          <button className="scroll-btn" aria-label="Scroll down">
            <span className="scroll-line"></span>
            <ArrowDown size={16} strokeWidth={2} />
          </button>
          <span className="scroll-label">Scroll</span>
        </motion.div>
      </div>
    </section>
  )
}
