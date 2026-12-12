import { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react'

const MusicContext = createContext(null)
const BAR_COUNT = 24

export const MusicProvider = ({ children, src, title, artist }) => {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.75)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)
  const [started, setStarted] = useState(false)
  const barsRef = useRef(Array.from({ length: BAR_COUNT }, () => 0))
  const rafRef = useRef(null)
  const fadeRef = useRef(null)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ara-music') || 'null')
      if (saved?.volume != null) setVolume(Math.max(0, Math.min(1, saved.volume)))
      if (saved?.muted != null) setMuted(Boolean(saved.muted))
    } catch { /* Ignore invalid saved settings. */ }
  }, [])

  const getAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current
    try {
      const audio = new Audio(src)
      audio.preload = 'auto'
      audio.loop = true
      audio.autoplay = false
      audio.volume = muted ? 0 : volume
      audio.muted = muted
      audio.addEventListener('canplaythrough', () => setReady(true))
      audio.addEventListener('loadedmetadata', () => setReady(true))
      audio.addEventListener('playing', () => setPlaying(true))
      audio.addEventListener('pause', () => setPlaying(false))
      audio.addEventListener('error', () => {
        setError(audio.error || new Error('Unable to load the background music.'))
        setPlaying(false)
      })
      audioRef.current = audio
      setStarted(true)
      return audio
    } catch (err) {
      setError(err)
      return null
    }
  }, [src, muted, volume])

  const playFromBeginning = useCallback(async () => {
    const audio = getAudio()
    if (!audio) return false
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current)

    // A fresh visit always begins at the first frame of the supplied song.
    if (audio.paused || audio.ended) {
      try { audio.currentTime = 0 } catch { /* Metadata may not be ready yet. */ }
    }
    audio.loop = true
    audio.muted = muted
    audio.volume = 0

    try {
      await audio.play() // Called directly from the visitor's click gesture.
      const startVolume = muted ? 0 : volume
      const startAt = performance.now()
      const fade = (now) => {
        const progress = Math.min(1, (now - startAt) / 1200)
        if (audioRef.current) audio.volume = startVolume * progress
        if (progress < 1) fadeRef.current = requestAnimationFrame(fade)
        else fadeRef.current = null
      }
      fadeRef.current = requestAnimationFrame(fade)
      setError(null)
      setPlaying(true)
      return true
    } catch (err) {
      // Browser autoplay protection can reject playback until a user gesture.
      setPlaying(false)
      setError(err)
      return false
    }
  }, [getAudio, muted, volume])

  const startMusic = useCallback(() => {
    // User interaction fallback for browsers that block audible autoplay.
    return playFromBeginning()
  }, [playFromBeginning])

  // Try to start the supplied soundtrack as soon as the site loads. Browsers
  // that allow autoplay (for example, after prior site engagement) will play
  // it immediately. Browsers that block audible autoplay keep the existing
  // entrance-button interaction as a fallback; web pages cannot override
  // that browser security policy.
  const autoPlayAttemptedRef = useRef(false)
  useEffect(() => {
    if (autoPlayAttemptedRef.current) return
    autoPlayAttemptedRef.current = true
    const timer = window.setTimeout(() => {
      playFromBeginning().catch(() => {
        // Expected on browsers that require a user gesture for audible audio.
      })
    }, 150)
    return () => window.clearTimeout(timer)
    // Run once on initial website entry only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggle = useCallback(async () => {
    const audio = getAudio()
    if (!audio) return
    if (audio.paused) {
      try {
        await audio.play()
        setPlaying(true)
        setError(null)
      } catch (err) {
        setError(err)
        setPlaying(false)
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }, [getAudio])

  const setPlayingDirect = useCallback(async (next) => {
    const audio = audioRef.current
    if (!audio) return
    if (!next) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
      await audio.play()
      setPlaying(true)
      setError(null)
    } catch (err) {
      setError(err)
      setPlaying(false)
    }
  }, [])

  const handleVolume = useCallback((value) => {
    const next = Math.max(0, Math.min(1, Number(value)))
    setVolume(next)
    if (audioRef.current && !muted) audioRef.current.volume = next
    localStorage.setItem('ara-music', JSON.stringify({ volume: next, muted }))
  }, [muted])

  const handleMute = useCallback((nextMuted) => {
    setMuted(nextMuted)
    if (audioRef.current) {
      audioRef.current.muted = nextMuted
      if (!nextMuted) audioRef.current.volume = volume
    }
    localStorage.setItem('ara-music', JSON.stringify({ volume, muted: nextMuted }))
  }, [volume])

  useEffect(() => {
    if (!playing) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      barsRef.current = Array.from({ length: BAR_COUNT }, () => 0)
      return
    }
    const update = () => {
      barsRef.current = barsRef.current.map(() => Math.random() * 0.6 + 0.15)
      rafRef.current = requestAnimationFrame(update)
    }
    rafRef.current = requestAnimationFrame(update)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [playing])

  useEffect(() => () => {
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current)
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.src = ''
      audioRef.current = null
    }
  }, [])

  const value = {
    playing, setPlaying: setPlayingDirect, muted, handleMute,
    volume, handleVolume, ready, error, started, startMusic, toggle,
    bars: barsRef.current, title, artist,
  }

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}

export const useMusic = () => {
  const context = useContext(MusicContext)
  if (!context) throw new Error('useMusic must be used within MusicProvider')
  return context
}

export default MusicContext
