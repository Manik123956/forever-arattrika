import { useRef } from 'react'
import { motion } from 'framer-motion'
import { MailOpen } from 'lucide-react'
import Particles from '../Particles/Particles.jsx'
import { useMusic } from '../MusicContext.jsx'
import { LETTER } from '../../data/content.js'

export default function Letter() {
  const { startMusic } = useMusic()
  const envelopeRef = useRef(null)

  const handleEnvelopeOpen = () => {
    startMusic() // user interaction required
    const envelope = envelopeRef.current
    if (envelope) {
      envelope.classList.add('animate-open')
    }
  }

  return (
    <section className="letter section" id="letter">
      <Particles density={0.5} petals={true} className="letter-particles" />
      <div className="orb orb-letter-gold" />
      <div className="orb orb-letter-plum" />

      <div className="container">
        <motion.div
          className="letter-head"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <h2 className="section-head h-display grad-text">
            A Little Something From My Heart
          </h2>
          <p className="section-sub font-serif">
            Some people make ordinary moments feel special just by being themselves.
          </p>
        </motion.div>

        <motion.div
          className="letter-container"
          initial={{ opacity: 0, y: 30, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.6, delay: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <motion.div
            className="envelope glass"
            ref={envelopeRef}
            initial={{ rotate: -20, scale: 0.95 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={handleEnvelopeOpen}
            aria-label="Animated envelope"
          >
            <div className="envelope-inner">
              <MailOpen size={38} />
            </div>
          </motion.div>

          <motion.div
            className="letter-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.8 }}
          >
            <motion.div
              className="letter-text"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.8, delay: 0.5 }}
            >
              <div className="letter-body font-serif">
                {LETTER.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="letter-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.6 }}
        >
          The message is editable — open this component&rsquo;s source to customize it.
        </motion.div>
      </div>
    </section>
  )
}