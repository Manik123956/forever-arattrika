import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import Particles from '../Particles/Particles.jsx'
import { useMusic } from '../MusicContext.jsx'

export default function Entrance({ onOpen }) {
  const { startMusic } = useMusic()

  const handleOpen = () => {
    startMusic() // satisfies browser autoplay policy — user gesture
    onOpen()
  }

  return (
    <motion.section
      className="entrance"
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="entrance-bg" aria-hidden="true" />
      <Particles density={1.15} petals={false} />
      <div className="orb orb-gold" />
      <div className="orb orb-rose" />

      <div className="entrance-content container">
        <motion.div
          initial={{ opacity: 0, y: 24, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.42em' }}
          transition={{ duration: 1.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="entrance-kicker kicker"
        >
          A Little World Made Just For You
        </motion.div>

        <motion.h1
          className="entrance-title h-display"
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          Are You Ready,
          <br />
          <span className="grad-text">Arattrika?</span>
        </motion.h1>

        <motion.p
          className="entrance-sub"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Someone created this entire little world just to make you smile.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 2.4, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <motion.button
            className="btn-glow entrance-btn"
            onClick={handleOpen}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <Sparkles size={18} aria-hidden="true" />
            Open Your Surprise ✨
          </motion.button>
        </motion.div>

        <motion.div
          className="entrance-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 3.1 }}
        >
          Best experienced with sound on 🎵
        </motion.div>
      </div>

      <motion.div
        className="entrance-forbug"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2.8 }}
      >
        <span>For Arattrika</span>
        <span className="dot">✦</span>
        <span>Forever</span>
      </motion.div>
    </motion.section>
  )
}
