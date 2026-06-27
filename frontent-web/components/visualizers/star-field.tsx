'use client'

import { useEffect, useRef } from 'react'

type Star = {
  x: number
  y: number
  r: number
  baseAlpha: number
  twinkleSpeed: number
  phase: number
  drift: number
  hue: 'white' | 'cyan' | 'gold'
}

export function StarField({ density = 1, className }: { density?: number; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let stars: Star[] = []
    let w = 0
    let h = 0

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.floor((w * h) / 6000) * density
      stars = Array.from({ length: count }, () => {
        const roll = Math.random()
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.3 + 0.2,
          baseAlpha: Math.random() * 0.5 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.004,
          phase: Math.random() * Math.PI * 2,
          drift: Math.random() * 0.04 + 0.01,
          hue: roll > 0.9 ? 'gold' : roll > 0.78 ? 'cyan' : 'white',
        }
      })
    }

    const colorFor = (hue: Star['hue'], a: number) => {
      if (hue === 'gold') return `rgba(232,181,71,${a})`
      if (hue === 'cyan') return `rgba(127,179,213,${a})`
      return `rgba(248,249,250,${a})`
    }

    const render = () => {
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        s.phase += s.twinkleSpeed
        s.y += s.drift
        if (s.y > h) s.y = 0
        const alpha = reduced
          ? s.baseAlpha
          : s.baseAlpha + Math.sin(s.phase) * 0.35
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = colorFor(s.hue, Math.max(0.05, alpha))
        if (s.hue !== 'white') {
          ctx.shadowBlur = 6
          ctx.shadowColor = colorFor(s.hue, 0.6)
        } else {
          ctx.shadowBlur = 0
        }
        ctx.fill()
      }
      ctx.shadowBlur = 0
      if (!reduced) raf = requestAnimationFrame(render)
    }

    init()
    render()
    const onResize = () => init()
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [density])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className ?? 'pointer-events-none fixed inset-0 h-full w-full'}
    />
  )
}
