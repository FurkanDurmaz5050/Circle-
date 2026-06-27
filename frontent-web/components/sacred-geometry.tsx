import type { SVGProps } from 'react'
import { cn } from '@/lib/utils'

export function SacredGeometry({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden', className)}
    >
      <MetatronCube className="animate-slow-spin absolute h-[520px] w-[520px] text-gold/20" />
      <FlowerOfLife className="animate-slow-spin-rev absolute h-[320px] w-[320px] text-cyan-ether/15" />
    </div>
  )
}

export function FlowerOfLife(props: SVGProps<SVGSVGElement>) {
  const r = 18
  const centers: [number, number][] = [
    [50, 50],
    [50, 50 - r],
    [50, 50 + r],
    [50 - (r * Math.sqrt(3)) / 2, 50 - r / 2],
    [50 - (r * Math.sqrt(3)) / 2, 50 + r / 2],
    [50 + (r * Math.sqrt(3)) / 2, 50 - r / 2],
    [50 + (r * Math.sqrt(3)) / 2, 50 + r / 2],
  ]
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      <circle cx="50" cy="50" r={r * 2} stroke="currentColor" strokeWidth="0.4" opacity="0.5" />
      {centers.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} stroke="currentColor" strokeWidth="0.5" />
      ))}
    </svg>
  )
}

export function SriYantra(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.5" />
      <polygon points="50,12 86,72 14,72" stroke="currentColor" strokeWidth="0.6" />
      <polygon points="50,88 14,28 86,28" stroke="currentColor" strokeWidth="0.6" />
      <polygon points="50,26 74,66 26,66" stroke="currentColor" strokeWidth="0.5" />
      <polygon points="50,74 26,34 74,34" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="3" fill="currentColor" />
    </svg>
  )
}

export function MetatronCube(props: SVGProps<SVGSVGElement>) {
  const pts: [number, number][] = []
  const cx = 50
  const cy = 50
  const R = 30
  pts.push([cx, cy])
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2
    pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)])
  }
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2
    pts.push([cx + R * 1.9 * Math.cos(a), cy + R * 1.9 * Math.sin(a)])
  }
  const lines: [number, number][] = []
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      lines.push([i, j])
    }
  }
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      {lines.map(([a, b], i) => (
        <line
          key={i}
          x1={pts[a][0]}
          y1={pts[a][1]}
          x2={pts[b][0]}
          y2={pts[b][1]}
          stroke="currentColor"
          strokeWidth="0.18"
        />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.1" fill="currentColor" />
      ))}
    </svg>
  )
}
