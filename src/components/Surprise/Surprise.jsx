import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Particles from '../Particles/Particles.jsx'
import { SURPRISE_MESSAGE } from '../../data/content.js'

export default function Surprise() {
  const [opened, setOpened] = useState(false)
  const [shaking, setShaking] = useState(false)

  const handleClick = () => {
    if (opened) return
    setShaking(true)
    setTimeout(() => {
      setShaking(false)
      setOpened(true)
    }, 520)
  }

  return (
    <section className="surprise section" id="surprise">
      <Particles
        density={1.2}
        petals={true}
        burst={opened ? 160 : 0}
        className="surprise-particles"
      />
      <div className="orb orb-surprise-gold" />
      <div className="orb orb-surprise-plum" />

      <div className="container">
        <div className="section-head">
          <div className="kicker">One Last Surprise</div>
          <h2 className="section-head-title grad-text font-serif">
            One Last Surprise For You...
          </h2>
          <p className="section-head-sub">
            A gift from the heart, wrapped in a little magic. Tap the box to reveal it.
          </p>
        </div>

        <motion.div
          className="surprise-container"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.button
            className={`gift-box ${shaking ? 'shake' : ''} ${opened ? 'opened' : ''}`}
            onClick={handleClick}
            whileHover={opened ? {} : { scale: 1.03 }}
            whileTap={opened ? {} : { scale: 0.98 }}
            aria-label="Mysterious gift box"
          >
            <span className="box-glow" />
            <span className="box-lid" />
            <span className="box-body" />
            <span className="box-ribbon-v" />
            <span className="box-ribbon-h" />
            <span className="box-bow" />
          </motion.button>

          <AnimatePresence>
            {opened && (
              <motion.div
                className="surprise-message glass"
                initial={{ opacity: 0, y: 24, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="message-text font-serif">{SURPRISE_MESSAGE}</div>
              </motion.div>
            )}
          </AnimatePresence>

          {!opened && (
            <motion.button
              type="button"
              className="surprise-reveal-cta"
              onClick={handleClick}
              whileHover={{ scale: 1.045, y: -2 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              <span className="surprise-cta-sparkle" aria-hidden="true">✦</span>
              Tap here to reveal your surprise
              <span className="surprise-cta-arrow" aria-hidden="true">→</span>
            </motion.button>
          )}
        </motion.div>
      </div>
    </section>
  )
}
