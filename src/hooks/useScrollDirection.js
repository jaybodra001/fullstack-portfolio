import { useState, useEffect } from 'react'

export default function useScrollDirection() {
  const [direction, setDirection] = useState('up')
  const [scrollY, setScrollY]     = useState(0)

  useEffect(() => {
    let lastY = window.pageYOffset

    const onScroll = () => {
      const y = window.pageYOffset
      setScrollY(y)
      if (y <= 0) { setDirection('up'); lastY = y; return }
      setDirection(y > lastY && y > 80 ? 'down' : 'up')
      lastY = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { direction, scrollY }
}
