'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { CITY_COORDS } from '@/lib/mock'

const R = 130
const CX = 150
const CY = 150
const D2R = Math.PI / 180

type P3 = { x: number; y: number; z: number }

function toVec(lat: number, lon: number): P3 {
  const φ = lat * D2R
  const λ = lon * D2R
  return { x: Math.cos(φ) * Math.sin(λ), y: Math.sin(φ), z: Math.cos(φ) * Math.cos(λ) }
}

// rotate around Y (spin) then X (tilt), orthographic project onto screen
function project(v: P3, spin: number, tilt: number) {
  const s = spin * D2R
  let x = v.x * Math.cos(s) - v.z * Math.sin(s)
  let z = v.x * Math.sin(s) + v.z * Math.cos(s)
  const t = tilt * D2R
  let y = v.y * Math.cos(t) - z * Math.sin(t)
  z = v.y * Math.sin(t) + z * Math.cos(t)
  return { sx: CX + x * R, sy: CY - y * R, visible: z >= -0.05 }
}

type Props = {
  fromCity: string
  toCity?: string
  className?: string
}

// A slowly rotating orthographic globe. Golden dots mark active cities; when a
// recipient is chosen a luminous arc draws from sender to recipient with a
// travelling light pulse.
export function GlobeLight({ fromCity, toCity, className }: Props) {
  const [spin, setSpin] = useState(20)
  const tilt = -18
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced.current || toCity) return
    let raf = 0
    let last = performance.now()
    const loop = (t: number) => {
      const dt = t - last
      last = t
      setSpin((s) => (s + dt * 0.006) % 360)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [toCity])

  // when sending, center the globe on the midpoint of the two cities
  const lockedSpin = useMemo(() => {
    if (!toCity) return spin
    const a = CITY_COORDS[fromCity]
    const b = CITY_COORDS[toCity]
    if (!a || !b) return spin
    return -(a.lon + b.lon) / 2
  }, [toCity, fromCity, spin])

  const activeSpin = toCity ? lockedSpin : spin

  const meridians = useMemo(() => Array.from({ length: 6 }, (_, i) => i * 30), [])
  const parallels = useMemo(() => [-60, -30, 0, 30, 60], [])

  const dots = useMemo(() => {
    return Object.entries(CITY_COORDS).map(([name, c]) => {
      const p = project(toVec(c.lat, c.lon), activeSpin, tilt)
      return { name, ...p }
    })
  }, [activeSpin])

  const arc = useMemo(() => {
    if (!toCity) return null
    const a = CITY_COORDS[fromCity]
    const b = CITY_COORDS[toCity]
    if (!a || !b) return null
    const pa = project(toVec(a.lat, a.lon), activeSpin, tilt)
    const pb = project(toVec(b.lat, b.lon), activeSpin, tilt)
    const mx = (pa.sx + pb.sx) / 2
    const my = (pa.sy + pb.sy) / 2
    // lift control point away from globe centre
    const dx = mx - CX
    const dy = my - CY
    const len = Math.hypot(dx, dy) || 1
    const lift = 60
    const cx = mx + (dx / len) * lift
    const cy = my + (dy / len) * lift
    return { pa, pb, d: `M${pa.sx} ${pa.sy} Q${cx} ${cy} ${pb.sx} ${pb.sy}` }
  }, [toCity, fromCity, activeSpin])

  return (
    <svg viewBox="0 0 300 300" className={className} fill="none" role="img" aria-label="Dünya küresi">
      <defs>
        <radialGradient id="globe-fill" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#1E2557" />
          <stop offset="70%" stopColor="#14193F" />
          <stop offset="100%" stopColor="#060818" />
        </radialGradient>
        <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="rgba(91,192,235,0)" />
          <stop offset="100%" stopColor="rgba(91,192,235,0.25)" />
        </radialGradient>
        <linearGradient id="arc-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E8B547" />
          <stop offset="100%" stopColor="#5BC0EB" />
        </linearGradient>
      </defs>

      <circle cx={CX} cy={CY} r={R + 6} fill="url(#globe-glow)" />
      <circle cx={CX} cy={CY} r={R} fill="url(#globe-fill)" stroke="rgba(212,175,55,0.25)" strokeWidth="1" />

      {/* graticule — clipped to the sphere */}
      <clipPath id="sphere-clip">
        <circle cx={CX} cy={CY} r={R} />
      </clipPath>
      <g clipPath="url(#sphere-clip)" stroke="rgba(127,179,213,0.18)" strokeWidth="0.6" fill="none">
        {parallels.map((lat) => {
          const pts = Array.from({ length: 48 }, (_, i) => {
            const lon = -180 + (i / 47) * 360
            return project(toVec(lat, lon), activeSpin, tilt)
          })
          const d = pts
            .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.sx.toFixed(1)} ${p.sy.toFixed(1)}`)
            .join(' ')
          return <path key={`p${lat}`} d={d} opacity={0.7} />
        })}
        {meridians.map((lon) => {
          const pts = Array.from({ length: 48 }, (_, i) => {
            const lat = -90 + (i / 47) * 180
            return project(toVec(lat, lon), activeSpin, tilt)
          })
          const d = pts
            .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.sx.toFixed(1)} ${p.sy.toFixed(1)}`)
            .join(' ')
          return <path key={`m${lon}`} d={d} opacity={0.7} />
        })}
      </g>

      {/* city dots */}
      {dots.map((d) => {
        if (!d.visible) return null
        const isEndpoint = d.name === fromCity || d.name === toCity
        return (
          <g key={d.name}>
            <circle
              cx={d.sx}
              cy={d.sy}
              r={isEndpoint ? 3 : 1.4}
              fill={isEndpoint ? '#E8B547' : '#7FB3D5'}
              opacity={isEndpoint ? 1 : 0.55}
            >
              {isEndpoint && <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" />}
            </circle>
            {isEndpoint && (
              <circle cx={d.sx} cy={d.sy} r="3" fill="none" stroke="#E8B547" strokeWidth="0.8">
                <animate attributeName="r" values="3;14" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0" dur="2s" repeatCount="indefinite" />
              </circle>
            )}
          </g>
        )
      })}

      {/* light arc */}
      {arc && (
        <>
          <path d={arc.d} stroke="url(#arc-grad)" strokeWidth="2" fill="none" strokeLinecap="round">
            <animate attributeName="stroke-dasharray" from="0 400" to="400 0" dur="1.2s" fill="freeze" />
          </path>
          <circle r="3" fill="#fff">
            <animateMotion path={arc.d} dur="1.8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="1.8s" repeatCount="indefinite" />
          </circle>
        </>
      )}
    </svg>
  )
}
