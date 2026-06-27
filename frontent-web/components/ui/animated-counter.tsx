'use client'

import { useEffect, useRef, useState } from 'react'

export function AnimatedCounter({
  value,
  className = '',
  duration = 1600,
}: {
  value: number
  className?: string
  duration?: number
}) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / duration)
            const eased = 1 - Math.pow(1 - p, 3)
            setDisplay(Math.floor(eased * value))
            if (p < 1) requestAnimationFrame(tick)
            else setDisplay(value)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [value, duration])

  return (
    <span ref={ref} className={className}>
      {display.toLocaleString('tr-TR')}
    </span>
  )
}

// Live-feeling counter that gently drifts upward
export function LiveCounter({
  base,
  className = '',
}: {
  base: number
  className?: string
}) {
  const [count, setCount] = useState(base)
  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 4) + 1)
    }, 2200)
    return () => clearInterval(id)
  }, [])
  return <span className={className}>{count.toLocaleString('tr-TR')}</span>
}
