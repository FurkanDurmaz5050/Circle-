'use client'

import { motion } from 'motion/react'
import { ribbonColor, ribbonLength, lightenColor } from './utils'

type Ribbon = { id: string }

type Props = {
  ribbons: Ribbon[]
  onSelect?: (id: string) => void
  className?: string
}

const BREATH = 6 // s — trunk + branches + ribbons + core all share this period

// ── Background mandala (Flower of Life) — deterministic hex lattice ───────
function flowerOfLife(r: number) {
  const pts: [number, number][] = [[0, 0]]
  const at = (dist: number, deg: number): [number, number] => [
    +(dist * Math.cos((deg * Math.PI) / 180)).toFixed(2),
    +(dist * Math.sin((deg * Math.PI) / 180)).toFixed(2),
  ]
  for (let a = 0; a < 360; a += 60) pts.push(at(r, a))
  for (let a = 30; a < 360; a += 60) pts.push(at(r * Math.sqrt(3), a))
  for (let a = 0; a < 360; a += 60) pts.push(at(r * 2, a))
  return pts
}

// ── Stars (y 0–200). The three big ones feed light beams into the canopy.
const STARS: { x: number; y: number; r: number; a: number; dur: number; big?: boolean }[] = [
  { x: 80, y: 30, r: 4.5, a: 1, dur: 6, big: true },
  { x: 200, y: 15, r: 5, a: 1, dur: 7, big: true },
  { x: 320, y: 40, r: 4.5, a: 1, dur: 5, big: true },
  { x: 45, y: 95, r: 2, a: 0.75, dur: 5 },
  { x: 130, y: 60, r: 1.5, a: 0.6, dur: 6.5 },
  { x: 165, y: 120, r: 2.5, a: 0.9, dur: 4 },
  { x: 250, y: 100, r: 1.5, a: 0.6, dur: 7 },
  { x: 295, y: 130, r: 2, a: 0.8, dur: 5.5 },
  { x: 355, y: 90, r: 1, a: 0.5, dur: 8 },
  { x: 110, y: 160, r: 1.5, a: 0.7, dur: 6 },
  { x: 30, y: 150, r: 1, a: 0.55, dur: 7.5 },
  { x: 370, y: 165, r: 1, a: 0.5, dur: 6.5 },
  { x: 215, y: 175, r: 1.5, a: 0.65, dur: 5 },
  { x: 270, y: 50, r: 1, a: 0.6, dur: 8 },
]

// Big star → canopy attach point. Used for the three dashed light beams.
const BEAMS: { x1: number; y1: number; x2: number; y2: number; begin: number }[] = [
  { x1: 80, y1: 30, x2: 90, y2: 240, begin: 0 },
  { x1: 200, y1: 15, x2: 210, y2: 200, begin: 2.7 },
  { x1: 320, y1: 40, x2: 320, y2: 240, begin: 5.3 },
]

// ── Roots (base 200,620 → earth), each a different length / curve.
const ROOTS: { d: string; tip: [number, number]; delay: number }[] = [
  { d: 'M200 620 Q145 690 110 760 Q95 815 95 850', tip: [95, 850], delay: 0 },
  { d: 'M200 620 Q255 690 290 760 Q305 815 305 850', tip: [305, 850], delay: 1.5 },
  { d: 'M200 620 Q200 720 200 800 L200 855', tip: [200, 855], delay: 3 },
  { d: 'M200 620 Q130 720 75 800 L60 855', tip: [60, 855], delay: 4.5 },
  { d: 'M200 620 Q270 720 325 800 L340 855', tip: [340, 855], delay: 6 },
]

// ── Asymmetric canopy. Sol ≠ sağ. Main branches + forks + thin twigs.
const BRANCHES = [
  'M200 460 Q165 410 135 380 Q110 350 80 320', // A long up-left
  'M110 350 Q85 322 60 295', //                 A fork
  'M200 450 Q240 405 275 370 Q300 340 320 310', // B mid right-up
  'M295 335 Q318 312 340 290', //                B fork
  'M200 480 Q170 475 145 470 Q125 467 105 460', // C short left, slight down
  'M200 470 Q230 460 260 450 Q285 437 305 425', // D mid right, slight up
  'M200 430 Q205 380 210 320', //                E long straight up
  'M210 320 Q190 290 160 220', //                E fork-left
  'M210 320 Q225 285 255 200', //                E fork-right
]
// Bare-tree twigs (1px) reaching toward the outer ribbon tips.
const TWIGS = [
  'M80 320 L75 285',
  'M80 320 L90 240',
  'M60 295 L55 270',
  'M320 310 L315 270',
  'M340 290 L345 265',
  'M320 310 L290 245',
  'M160 220 L175 260',
  'M255 200 L240 250',
]

// ── 24 ribbon slots across branch tips + a few on the trunk (asymmetric).
const RIBBONS: { x: number; y: number; scale: number; dur: number; delay: number }[] = [
  // Branch A
  { x: 75, y: 285, scale: 1.0, dur: 5.2, delay: 0.0 },
  { x: 55, y: 270, scale: 0.85, dur: 6.1, delay: 1.3 },
  { x: 90, y: 240, scale: 1.1, dur: 4.7, delay: 2.1 },
  { x: 105, y: 305, scale: 0.9, dur: 5.8, delay: 0.6 },
  // Branch B
  { x: 315, y: 270, scale: 1.0, dur: 5.5, delay: 1.7 },
  { x: 345, y: 265, scale: 0.8, dur: 4.4, delay: 3.2 },
  { x: 290, y: 245, scale: 1.05, dur: 6.3, delay: 0.9 },
  { x: 320, y: 305, scale: 0.95, dur: 5.0, delay: 2.8 },
  // Branch C
  { x: 105, y: 460, scale: 1.1, dur: 4.9, delay: 1.1 },
  { x: 130, y: 472, scale: 0.85, dur: 5.6, delay: 2.4 },
  // Branch D
  { x: 320, y: 415, scale: 1.0, dur: 5.3, delay: 0.4 },
  { x: 290, y: 400, scale: 0.9, dur: 6.0, delay: 1.9 },
  { x: 305, y: 440, scale: 1.05, dur: 4.6, delay: 3.0 },
  // Branch E
  { x: 160, y: 220, scale: 1.1, dur: 5.7, delay: 0.2 },
  { x: 255, y: 200, scale: 0.95, dur: 4.8, delay: 2.5 },
  { x: 175, y: 260, scale: 1.0, dur: 5.4, delay: 1.5 },
  { x: 240, y: 250, scale: 0.9, dur: 6.2, delay: 0.7 },
  { x: 220, y: 280, scale: 0.85, dur: 5.1, delay: 2.9 },
  { x: 210, y: 320, scale: 1.0, dur: 4.5, delay: 1.2 },
  // Trunk (guides the eye downward)
  { x: 195, y: 510, scale: 0.75, dur: 5.9, delay: 3.3 },
  { x: 215, y: 545, scale: 0.8, dur: 4.3, delay: 0.8 },
  { x: 185, y: 575, scale: 0.7, dur: 5.5, delay: 2.2 },
  { x: 205, y: 590, scale: 0.75, dur: 6.1, delay: 1.6 },
  { x: 175, y: 540, scale: 0.7, dur: 4.9, delay: 0.3 },
]

// An Anatolian wish tree: roots in earth, gold-veined asymmetric trunk, bare
// branches into a starfield, each holding a tied cloth ribbon that sways.
export function WishTree({ ribbons, onSelect, className }: Props) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const mandala = flowerOfLife(52)

  return (
    <svg
      viewBox="0 0 400 900"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      fill="none"
      role="img"
      aria-label="Dilek ağacı"
    >
      <defs>
        <linearGradient id="wt-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3D2817" />
          <stop offset="50%" stopColor="#5C3E22" />
          <stop offset="100%" stopColor="#3D2817" />
        </linearGradient>
        <radialGradient id="wt-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(232,181,71,0.95)" />
          <stop offset="55%" stopColor="rgba(91,192,235,0.5)" />
          <stop offset="100%" stopColor="rgba(91,192,235,0)" />
        </radialGradient>
        <radialGradient id="wt-root-pulse" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(232,181,71,0.95)" />
          <stop offset="60%" stopColor="rgba(212,175,55,0.5)" />
          <stop offset="100%" stopColor="rgba(212,175,55,0)" />
        </radialGradient>
        <radialGradient id="wt-canopy-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(212,175,55,0.12)" />
          <stop offset="100%" stopColor="rgba(212,175,55,0)" />
        </radialGradient>
        <linearGradient id="wt-horizon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(212,175,55,0)" />
          <stop offset="50%" stopColor="rgba(212,175,55,1)" />
          <stop offset="100%" stopColor="rgba(212,175,55,0)" />
        </linearGradient>
        <radialGradient id="wt-horizon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(212,175,55,0.4)" />
          <stop offset="100%" stopColor="rgba(212,175,55,0)" />
        </radialGradient>
        <linearGradient id="wt-earth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(5,2,8,0)" />
          <stop offset="100%" stopColor="rgba(5,2,8,0.4)" />
        </linearGradient>
      </defs>

      {/* 1 ── background mandala (very subtle, slow rotation) */}
      <g opacity="0.06">
        <motion.g
          style={{ transformBox: 'view-box', transformOrigin: '200px 400px' }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 240, repeat: Infinity, ease: 'linear' }}
        >
          <g transform="translate(200 400)" stroke="#D4AF37" strokeWidth="0.6" fill="none">
            {mandala.map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={52} />
            ))}
            <circle cx="0" cy="0" r="156" strokeWidth="0.8" />
            <circle cx="0" cy="0" r="164" strokeWidth="0.4" />
          </g>
        </motion.g>
      </g>

      {/* 2 ── stars (asymmetric, twinkle) */}
      <g fill="#F8F9FA">
        {STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            opacity={s.a}
            style={s.big ? { filter: 'drop-shadow(0 0 4px rgba(232,181,71,0.8))' } : undefined}
          >
            {!reduced && (
              <animate
                attributeName="opacity"
                values={`${s.a};${Math.max(0.2, s.a - 0.3)};${s.a}`}
                dur={`${s.dur}s`}
                repeatCount="indefinite"
              />
            )}
          </circle>
        ))}
      </g>

      {/* 3 ── light beams from the three big stars into the canopy */}
      <g stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="2 4">
        {BEAMS.map((b, i) => (
          <line key={i} x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} opacity="0.25">
            {!reduced && (
              <animate
                attributeName="opacity"
                values="0.2;0.4;0.2"
                dur="8s"
                begin={`${b.begin}s`}
                repeatCount="indefinite"
              />
            )}
          </line>
        ))}
      </g>

      {/* 4 ── horizon: darkened earth, glow band, fading line */}
      <rect x="0" y="620" width="400" height="280" fill="url(#wt-earth)" />
      <ellipse cx="200" cy="620" rx="200" ry="8" fill="url(#wt-horizon-glow)" opacity="0.4" />
      <line x1="0" y1="620" x2="400" y2="620" stroke="url(#wt-horizon)" strokeWidth="0.5" />

      {/* 5 ── roots into the earth, gold-pulsing tip at each end */}
      <g stroke="#2A1810" fill="none" strokeLinecap="round">
        {ROOTS.map((rt, i) => (
          <path key={i} d={rt.d} strokeWidth="6" />
        ))}
      </g>
      {ROOTS.map((rt, i) => (
        <motion.g
          key={i}
          style={{ transformBox: 'view-box', transformOrigin: `${rt.tip[0]}px ${rt.tip[1]}px` }}
          animate={reduced ? undefined : { scale: [1, 1.4, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 8, delay: rt.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx={rt.tip[0]} cy={rt.tip[1]} r="3" fill="url(#wt-root-pulse)" />
        </motion.g>
      ))}

      {/* core: underground heart, synced with the breathing period */}
      <motion.g
        style={{ transformBox: 'view-box', transformOrigin: '200px 875px' }}
        animate={reduced ? undefined : { scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: BREATH, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="200" cy="875" r="4" fill="url(#wt-core)" />
      </motion.g>

      {/* canopy halo behind the branches */}
      <ellipse cx="205" cy="320" rx="170" ry="160" fill="url(#wt-canopy-halo)" />

      {/* 6/7/8/9 ── trunk + branches + ribbons breathe together (origin = base) */}
      <motion.g
        style={{ transformBox: 'view-box', transformOrigin: '200px 620px' }}
        animate={reduced ? undefined : { scale: [1, 1.015, 1] }}
        transition={{ duration: BREATH, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* trunk — subtle S-curve, gold-veined */}
        <path
          d="M180 620 C 184 560, 176 502, 190 462 C 195 446, 196 432, 193 420 L207 420 C 205 432, 209 448, 213 470 C 220 524, 217 568, 220 620 Z"
          fill="url(#wt-trunk)"
        />
        <g stroke="#B8923A" strokeWidth="0.5" opacity="0.4" strokeLinecap="round" fill="none">
          <path d="M198 612 C 200 540, 196 480, 200 424" />
          <path d="M205 600 C 202 540, 208 486, 204 440" />
        </g>

        {/* branches */}
        <g stroke="#3D2817" strokeWidth="4" strokeLinecap="round" fill="none">
          {BRANCHES.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        {/* light side */}
        <g stroke="#4A2F1A" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.7">
          {BRANCHES.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        {/* bare twigs */}
        <g stroke="#3D2817" strokeWidth="1" strokeLinecap="round" fill="none">
          {TWIGS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        {/* gold shimmer along a few branches */}
        <g stroke="#E8B547" strokeWidth="0.7" opacity="0.3" strokeLinecap="round" fill="none">
          <path d={BRANCHES[0]} />
          <path d={BRANCHES[6]} />
          <path d={BRANCHES[2]} />
        </g>

        {/* ribbons — tied cloth, gentle horizontal sway */}
        {RIBBONS.map((slot, i) => {
          const color = ribbonColor(i)
          const len = ribbonLength(i)
          const wish = ribbons[i]
          const clickable = !!wish
          return (
            <g
              key={`ribbon-${i}`}
              transform={`translate(${slot.x} ${slot.y}) scale(${slot.scale})`}
              onClick={clickable ? () => onSelect?.(wish.id) : undefined}
              className={clickable ? 'cursor-pointer' : undefined}
              style={{ pointerEvents: clickable ? 'all' : 'none' }}
            >
              <motion.g
                style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
                animate={reduced ? undefined : { rotate: [-3, 3, -3] }}
                transition={{
                  duration: slot.dur,
                  delay: slot.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* knot — where it ties to the branch */}
                <circle cx="0" cy="0" r="2.5" fill="#3D2817" />
                <circle cx="0" cy="0" r="1.5" fill="#5C3E22" />

                {/* ribbon body — soft waveform with a notched tail */}
                <path
                  d={`M -3 1
                      Q -4 ${len * 0.3} -2.5 ${len * 0.5}
                      Q -4 ${len * 0.7} -3 ${len}
                      L -1 ${len + 2}
                      L 1 ${len + 2}
                      L 3 ${len}
                      Q 4 ${len * 0.7} 2.5 ${len * 0.5}
                      Q 4 ${len * 0.3} 3 1
                      Z`}
                  fill={color}
                  opacity="0.92"
                />

                {/* highlight — light catching the cloth */}
                <line
                  x1="0"
                  y1="3"
                  x2="0"
                  y2={len - 2}
                  stroke={lightenColor(color, 0.3)}
                  strokeWidth="0.6"
                  opacity="0.5"
                />
              </motion.g>
            </g>
          )
        })}
      </motion.g>
    </svg>
  )
}
