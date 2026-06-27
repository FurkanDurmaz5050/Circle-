'use client'

import { useEffect, useRef } from 'react'

type Props = {
  linkCount?: number
  isLive?: boolean
  className?: string
  height?: number
}

// A horizontal golden chain of interlocking links that subtly rotates and glows.
export function ChainVisualizer({
  linkCount = 9,
  isLive = false,
  className,
  height = 160,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const liveRef = useRef(isLive)
  liveRef.current = isLive

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let raf = 0
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const drawLink = (
      x: number,
      y: number,
      rx: number,
      ry: number,
      vertical: boolean,
      glow: number,
    ) => {
      ctx.save()
      ctx.translate(x, y)
      if (vertical) ctx.rotate(Math.PI / 2)
      ctx.beginPath()
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
      const grad = ctx.createLinearGradient(-rx, 0, rx, 0)
      grad.addColorStop(0, '#B8923A')
      grad.addColorStop(0.5, '#E8B547')
      grad.addColorStop(1, '#B8923A')
      ctx.strokeStyle = grad
      ctx.lineWidth = 5
      ctx.shadowBlur = 14 + glow * 18
      ctx.shadowColor = `rgba(232,181,71,${0.4 + glow * 0.5})`
      ctx.stroke()
      ctx.restore()
    }

    const render = (time: number) => {
      ctx.clearRect(0, 0, w, h)
      const cy = h / 2
      const spacing = Math.min(w / (linkCount + 1), 64)
      const startX = w / 2 - (spacing * (linkCount - 1)) / 2
      const rx = spacing * 0.62
      const ry = spacing * 0.34

      for (let i = 0; i < linkCount; i++) {
        const x = startX + i * spacing
        const vertical = i % 2 === 1
        const wobble = reduced ? 0 : Math.sin(time / 1600 + i) * 0.04
        const centerDist = Math.abs(i - (linkCount - 1) / 2)
        const baseGlow = liveRef.current ? Math.max(0, 1 - centerDist / linkCount) : 0.15
        const pulse = reduced
          ? baseGlow
          : baseGlow + (liveRef.current ? Math.sin(time / 500 + i) * 0.2 : 0)
        ctx.save()
        ctx.translate(x, cy)
        ctx.rotate(wobble)
        ctx.translate(-x, -cy)
        drawLink(x, cy, rx, ry, vertical, Math.max(0, pulse))
        ctx.restore()
      }
      ctx.shadowBlur = 0
      if (!reduced) raf = requestAnimationFrame(render)
    }

    if (reduced) render(0)
    else raf = requestAnimationFrame(render)

    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [linkCount])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ width: '100%', height }}
    />
  )
}
