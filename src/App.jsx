import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MusicProvider } from './components/MusicContext.jsx'
import MusicPlayer from './components/MusicPlayer/MusicPlayer.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import Entrance from './components/Entrance/Entrance.jsx'
import Hero from './components/Hero/Hero.jsx'
import Gallery from './components/Gallery/Gallery.jsx'
import Letter from './components/Letter/Letter.jsx'
import Wishes from './components/Wishes/Wishes.jsx'
import Surprise from './components/Surprise/Surprise.jsx'
import Finale from './components/Finale/Finale.jsx'
import { MUSIC } from './data/content.js'

// Import only CSS that doesn't require external packages
import './components/Entrance/Entrance.css'
import './components/Hero/Hero.css'
import './components/Gallery/Gallery.css'
import './components/Letter/Letter.css'
import './components/Wishes/Wishes.css'
import './components/Surprise/Surprise.css'
import './components/Finale/Finale.css'
import './components/Buttons/MagneticButton.css'

export default function App() {
  const [entered, setEntered] = useState(false)

  const handleOpenSurprise = () => {
    setEntered(true)
  }

  const handleReplay = () => {
    setEntered(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <MusicProvider src={MUSIC.src} title={MUSIC.title} artist={MUSIC.artist}>
      <div className="app-container">
        <CursorGlow />

        <AnimatePresence mode="wait">
          {!entered ? (
            <Entrance key="entrance" onOpen={handleOpenSurprise} />
          ) : (
            <motion.main
              key="main"
              className="main-flow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Hero />
              <Gallery />
              <Letter />
              <Wishes />
              <Surprise />
              <Finale onReplay={handleReplay} />
            </motion.main>
          )}
        </AnimatePresence>

        <MusicPlayer />
      </div>
    </MusicProvider>
  )
}