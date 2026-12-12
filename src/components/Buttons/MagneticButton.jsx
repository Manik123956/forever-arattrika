import { useState, useRef } from 'react'

export default function MagneticButton({ children, className = '' }) {
  const [isHovering, setIsHovering] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const ref = useRef(null)

  const onMouseEnter = () => setIsHovering(true)
  const onMouseLeave = () => setIsHovering(false)
  const onMouseDown = (e) => setIsPressed(true)
  const onMouseUp = () => setIsPressed(false)

  useEffect(() => {
    if (isHovering && ref.current) {
      ref.current.style.transform = 'scale(1.05)'
      ref.current.style.boxShadow = '0 0 12px rgba(216,183,121,0.5)'
    } else if (ref.current) {
      ref.current.style.transform = 'scale(1)'
      ref.current.style.boxShadow = '0 6px 20px rgba(0,0,0,0.35)'
    }
  }, [isHovering])

  const handleClick = (e) => {
    if (isPressed) {
      e.preventDefault()
      e.stopPropagation()
    }
    setIsPressed(false)
  }

  return (
    <button
      ref={ref}
      className={`magnetic-btn ${className}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onClick={handleClick}
      aria-label={isHovering ? 'Press me' : 'Click to open'}
    >
      {children}
    </button>
  )
}