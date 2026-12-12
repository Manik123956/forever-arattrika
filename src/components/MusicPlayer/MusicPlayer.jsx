import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Music2, ChevronUp, ChevronDown } from 'lucide-react'
import { useMusic } from '../MusicContext.jsx'
import './MusicPlayer.css'

const MusicPlayer = () => {
  const { playing, toggle, muted, handleMute, volume, handleVolume, title, artist, ready } = useMusic()
  const [open, setOpen] = useState(false)
  const [displayVolume, setDisplayVolume] = useState(volume)

  useEffect(() => setDisplayVolume(volume), [volume])

  return (
    <div className={`music-player ${open ? 'open' : ''}`} role="region" aria-label="Background music player">
      {/* Compact bar — always visible */}
      <button
        className="mp-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Minimize music player' : 'Expand music player'}
        aria-expanded={open}
      >
        <div className="mp-eq" aria-hidden="true">
          <span className={playing ? 'eq-on' : ''} />
          <span className={playing ? 'eq-on d1' : ''} />
          <span className={playing ? 'eq-on d2' : ''} />
          <span className={playing ? 'eq-on d3' : ''} />
        </div>
        <div className="mp-meta">
          <span className="mp-title">{title || 'A Song For Arattrika'}</span>
          <span className="mp-artist">{playing ? 'Now playing ♪' : 'Tap to play'}</span>
        </div>
        {open ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
      </button>

      {/* Expanded controls */}
      {open && (
        <div className="mp-controls">
          <button
            className="mp-play"
            onClick={toggle}
            aria-label={playing ? 'Pause music' : 'Play music'}
          >
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>

          <div className="mp-vol-group">
            <button
              className="mp-icon-btn"
              onClick={() => handleMute(!muted)}
              aria-label={muted ? 'Unmute' : 'Mute'}
            >
              {muted || volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={displayVolume}
              onChange={(e) => {
                const v = parseFloat(e.target.value)
                setDisplayVolume(v)
                handleVolume(v)
                if (muted && v > 0) handleMute(false)
              }}
              className="mp-volume-slider"
              aria-label="Volume"
            />
          </div>

          <span className="mp-state" aria-live="polite">
            {playing ? 'Playing' : ready ? 'Paused' : 'Ready'}
          </span>
        </div>
      )}
    </div>
  )
}

export default MusicPlayer
