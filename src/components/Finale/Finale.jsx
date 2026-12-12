import { motion } from 'framer-motion'
import { Sparkles, Heart, Star, ArrowRight } from 'lucide-react'
import Particles from '../Particles/Particles.jsx'
import Confetti from './Confetti.jsx'
import Fireworks from './Fireworks.jsx'

export default function Finale({ onReplay }) {
  return (
    <section className="finale section" id="finale">
      <Particles density={1.1} petals={true} className="finale-particles" />
      <div className="orb orb-finale-gold" />
      <div className="orb orb-finale-plum" />
      <Confetti />

      <div className="container">
        <motion.div
          className="finale-head"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.5 }}
        >
          <div className="kicker">One Last Thing</div>
          <h2 className="section-head-title grad-text font-serif">
            Once Again, Happy Birthday Arattrika!
          </h2>
          <p className="section-head-sub">
            Keep Smiling. Keep Shining. Keep Being You.
          </p>
        </motion.div>

        <motion.div
          className="finale-celebrate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.3, delay: 1.2 }}
        >
          <Fireworks />
          <div className="finale-icons">
            <Heart size={26} strokeWidth={2} className="i-heart" />
            <Sparkles size={24} className="i-sparkles" />
            <Star size={26} strokeWidth={2} className="i-star" />
          </div>
        </motion.div>

        <motion.button
          className="btn-glow finale-btn"
          onClick={onReplay}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <ArrowRight size={18} aria-hidden="true" />
          Replay The Magic ✨
        </motion.button>
      </div>
    </section>
  )
}
