import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { X, Maximize2, Info } from 'lucide-react'
import Particles from '../Particles/Particles.jsx'
import { GALLERY_PHOTOS } from '../../data/content.js'

export default function Gallery() {
  const [open, setOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = useCallback((i) => {
    setCurrentIndex(i)
    setOpen(true)
  }, [])

  return (
    <section className="gallery section" id="gallery" aria-label="Her beautiful memories">
      <Particles density={0.7} petals={true} className="gallery-particles" />
      <div className="orb orb-gallery-gold" />
      <div className="orb orb-gallery-plum" />

      <div className="container">
        <div className="section-head">
          <div className="kicker">Her Beautiful Memories</div>
          <h2 className="section-head-title grad-text font-serif">
            Moments We&rsquo;ve Shared
          </h2>
          <p className="section-head-sub">
            A small collection of moments, framed like polaroids of the heart.
          </p>
        </div>

        <div className="masonry">
          {GALLERY_PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.id}
              className="memory-card"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.14 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openLightbox(i)}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => e.key === 'Enter' && openLightbox(i)}
            >
              <div className="photo-wrap">
                <img
                  src={photo.src}
                  alt={photo.caption || 'Arattrika'}
                  className="memory-photo"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="memory-meta">
                <span className="memory-caption font-serif">{photo.caption}</span>
                <span className="memory-note">{photo.note}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen lightbox */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="lightbox"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen memory"
        >
          <button className="lightbox-close" onClick={(e) => { e.stopPropagation(); setOpen(false) }} aria-label="Close">
            <X size={26} />
          </button>
          <div className="lightbox-nav">
            <button
              className="lightbox-nav-btn lightbox-prev"
              disabled={currentIndex === 0}
              onClick={(e) => { e.stopPropagation(); setCurrentIndex((i) => Math.max(0, i - 1)) }}
              aria-label="Previous photo"
            >
              <Maximize2 size={30} />
            </button>
            <motion.div
              className="lightbox-photo-wrap"
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="lightbox-frame">
                <img
                  src={GALLERY_PHOTOS[currentIndex].src}
                  alt={GALLERY_PHOTOS[currentIndex].caption || 'Arattrika'}
                  className="lightbox-photo"
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                />
              </div>
            </motion.div>
            <button
              className="lightbox-nav-btn lightbox-next"
              disabled={currentIndex === GALLERY_PHOTOS.length - 1}
              onClick={(e) => { e.stopPropagation(); setCurrentIndex((i) => Math.min(GALLERY_PHOTOS.length - 1, i + 1)) }}
              aria-label="Next photo"
            >
              <Maximize2 size={30} rotate={180} />
            </button>
          </div>
          <div className="lightbox-caption">
            <span className="font-serif">{GALLERY_PHOTOS[currentIndex].caption}</span>
            <span className="lightbox-note">{GALLERY_PHOTOS[currentIndex].note}</span>
          </div>
          <span className="lightbox-counter">
            {currentIndex + 1} of {GALLERY_PHOTOS.length}
          </span>
        </motion.div>
      )}
    </section>
  )
}
