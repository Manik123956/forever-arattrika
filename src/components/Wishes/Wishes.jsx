import { motion } from 'framer-motion'
import { Sparkles, Trophy, Heart, Moon, Camera, Flower } from 'lucide-react'
import Particles from '../Particles/Particles.jsx'
import { WISHES } from '../../data/content.js'

const ICON_MAP = {
  sparkles: Sparkles,
  trophy: Trophy,
  heart: Heart,
  moon: Moon,
  camera: Camera,
  flower: Flower,
}

const ACCENT_CLASSES = [
  'accent-gold',
  'accent-lavender',
  'accent-rose',
  'accent-gold',
  'accent-lavender',
  'accent-rose',
]

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.16 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Wishes() {
  return (
    <section className="wishes section" id="wishes">
      <Particles density={0.65} petals={true} className="wishes-particles" />
      <div className="orb orb-wishes-rose" />
      <div className="orb orb-wishes-lav" />

      <div className="container">
        <div className="section-head">
          <div className="kicker">Little Wishes</div>
          <h2 className="section-head-title grad-text font-serif">
            Little Wishes, Endless Happiness
          </h2>
          <p className="section-head-sub">
            Each one carries a little piece of how much you mean to us.
          </p>
        </div>

        <motion.div
          className="wishes-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {WISHES.map((wish, i) => {
            const Icon = ICON_MAP[wish.icon] || Sparkles
            const accent = ACCENT_CLASSES[i % ACCENT_CLASSES.length]
            return (
              <motion.article
                key={wish.title}
                className={`wish-card glass ${accent}`}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="wish-icon-wrap">
                  <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="wish-title font-serif">{wish.title}</h3>
                <p className="wish-text">{wish.text}</p>
                <span className="wish-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </span>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
