/**
 * Mascot — "Setu", our own plush-toy penguin (original design, SVG, works offline).
 *
 * Props: pose 'idle' | 'happy' | 'cheer' | 'sad' | 'thinking' | 'loading' (default idle),
 *        size px (default 120), animate (default true), lottieSrc (optional URL of a Lottie
 *        JSON in /public/lottie — loaded lazily, SVG shows until it's ready), className.
 *
 * @example
 *   <Mascot pose="happy" size={140} />
 *   <Mascot pose="loading" />                      // while waiting for the API
 *   <Mascot lottieSrc="/lottie/celebrate.json" />  // when the designer exports one
 */
import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import type { TargetAndTransition, Transition } from 'framer-motion'
import { cn } from '../lib/cn'

export type MascotPose = 'idle' | 'happy' | 'cheer' | 'sad' | 'thinking' | 'loading'

export interface MascotProps {
  pose?: MascotPose
  size?: number
  animate?: boolean
  lottieSrc?: string
  className?: string
}

const LottiePlayer = lazy(() => import('./LottiePlayer'))

// Setu the penguin — original plush-toy design: chubby, soft, black & white, bead eyes, yellow beak and feet.
const BODY = '#23252d'
const HALO = '#c9bdf0'
const YELLOW = '#ffc93c'
const YELLOW_DARK = '#e0a000'
const INK = '#111318'

const MOTION: Record<MascotPose, { animate: TargetAndTransition; transition: Transition }> = {
  idle: { animate: { y: [0, -3, 0] }, transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } },
  happy: { animate: { y: [0, -10, 0] }, transition: { duration: 0.55, repeat: Infinity, repeatDelay: 0.9 } },
  cheer: { animate: { y: [0, -14, 0], rotate: [0, -4, 4, 0] }, transition: { duration: 0.6, repeat: Infinity, repeatDelay: 0.4 } },
  sad: { animate: { rotate: [0, -2, 0] }, transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } },
  thinking: { animate: { rotate: [0, 3, 0] }, transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' } },
  loading: { animate: { y: [0, -8, 0] }, transition: { duration: 0.5, repeat: Infinity, ease: 'easeInOut' } },
}

/** Entrance (scale/opacity) runs once; only the pose motion loops. */
const ENTER: Transition = { duration: 0.2 }

/** Shared soft gradients (same ids on every mascot is fine: they're identical). */
function Defs() {
  return (
    <defs>
      <radialGradient id="setu-fur" cx="0.38" cy="0.28" r="0.8">
        <stop offset="0" stopColor="#4a4d58" />
        <stop offset="0.55" stopColor={BODY} />
        <stop offset="1" stopColor="#15161b" />
      </radialGradient>
      <radialGradient id="setu-belly" cx="0.45" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.8" stopColor="#f3f4f8" />
        <stop offset="1" stopColor="#dfe2ea" />
      </radialGradient>
      <radialGradient id="setu-yellow" cx="0.4" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#ffe27a" />
        <stop offset="0.6" stopColor={YELLOW} />
        <stop offset="1" stopColor={YELLOW_DARK} />
      </radialGradient>
    </defs>
  )
}

/** Beak doubles as the mouth. */
function Beak({ pose }: { pose: MascotPose }) {
  if (pose === 'happy' || pose === 'cheer') {
    return (
      <g>
        <path d="M47 40 C49 34 71 34 73 40 C69 43 64 44 60 44 C56 44 51 43 47 40 Z" fill="url(#setu-yellow)" />
        <path d="M51 44 C54 53 66 53 69 44 C64 45.5 56 45.5 51 44 Z" fill="#e2453b" />
      </g>
    )
  }
  if (pose === 'loading') return <ellipse cx={60} cy={43} rx={8} ry={7} fill="url(#setu-yellow)" />
  return <path d="M47 40 C49 34 71 34 73 40 C73 47 66 53 60 53 C54 53 47 47 47 40 Z" fill="url(#setu-yellow)" />
}

function Eyes({ pose }: { pose: MascotPose }) {
  if (pose === 'cheer') {
    return (
      <g fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round">
        <path d="M39 38 Q44 32 49 38" />
        <path d="M71 38 Q76 32 81 38" />
      </g>
    )
  }
  const dy = pose === 'thinking' ? -2 : pose === 'sad' ? 1.5 : 0
  const dx = pose === 'thinking' ? 1.5 : 0
  return (
    <motion.g
      style={{ originY: '37px' }}
      animate={pose === 'idle' ? { scaleY: [1, 1, 0.1, 1] } : undefined}
      transition={{ duration: 3.5, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
    >
      {[43, 77].map((cx) => (
        <g key={cx}>
          <circle cx={cx + dx} cy={38 + dy} r={5.6} fill={INK} />
          <circle cx={cx + dx + 1.8} cy={36 + dy} r={1.8} fill="#fff" />
        </g>
      ))}
    </motion.g>
  )
}

/** Long plush flippers hanging outward; they swing up for happy/cheer. */
function Flippers({ pose }: { pose: MascotPose }) {
  const l = pose === 'cheer' ? 115 : pose === 'sad' ? -12 : 0
  const r = pose === 'cheer' || pose === 'happy' ? -115 : pose === 'thinking' ? -95 : pose === 'sad' ? 12 : 0
  const left = 'M30 58 C20 61 10 72 6 84 C5 90 11 93 15 89 C21 82 28 74 34 68 Z'
  const right = 'M90 58 C100 61 110 72 114 84 C115 90 109 93 105 89 C99 82 92 74 86 68 Z'
  const one = (d: string, angle: number, px: number) => (
    <g transform={`rotate(${angle} ${px} 60)`}>
      <path d={d} fill="none" stroke={HALO} strokeWidth={4} opacity={0.6} strokeLinejoin="round" />
      <path d={d} fill="url(#setu-fur)" />
    </g>
  )
  return (
    <g>
      {one(left, l, 32)}
      {one(right, r, 88)}
    </g>
  )
}

function MascotSvg({ pose, size }: { pose: MascotPose; size: number }) {
  // big round head on a slightly wider sitting body (measured from the reference plush)
  const body =
    'M60 2 C81 2 96 16 96 34 C96 46 93 54 91 60 C99 66 103 76 102 88 C101 102 92 110 76 111 H44 C28 110 19 102 18 88 C17 76 21 66 29 60 C27 54 24 46 24 34 C24 16 39 2 60 2 Z'
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={`Setu the penguin, ${pose}`}>
      <Defs />
      <ellipse cx={60} cy={115} rx={36} ry={4} fill="#000" opacity={0.2} />

      <Flippers pose={pose} />

      <path d={body} fill="none" stroke={HALO} strokeWidth={4} opacity={0.6} />
      <path d={body} fill="url(#setu-fur)" />

      {/* two-lobed white face (black dips to a point between the lobes) */}
      <path
        d="M60 27 C64 19 74 16 82 20 C91 25 93 38 89 48 C86 55 78 59 68 59 H52 C42 59 34 55 31 48 C27 38 29 25 38 20 C46 16 56 19 60 27 Z"
        fill="url(#setu-belly)"
      />
      {/* round white belly */}
      <path d="M60 56 C80 56 93 65 94 83 C95 99 86 109 60 109 C34 109 25 99 26 83 C27 65 40 56 60 56 Z" fill="url(#setu-belly)" />

      {/* big round feet in front */}
      <ellipse cx={38} cy={107} rx={16} ry={9.5} transform="rotate(-10 38 107)" fill="url(#setu-yellow)" />
      <ellipse cx={82} cy={107} rx={16} ry={9.5} transform="rotate(10 82 107)" fill="url(#setu-yellow)" />

      {pose === 'sad' && (
        <g stroke={INK} strokeWidth={2.4} strokeLinecap="round">
          <path d="M38 29 L49 27" />
          <path d="M82 29 L71 27" />
        </g>
      )}

      <Eyes pose={pose} />
      <Beak pose={pose} />

      {pose === 'sad' && <path d="M80 41 q3 6 0 8 q-3 -2 0 -8 Z" fill="#7cc4f2" />}
      {pose === 'thinking' && (
        <g>
          <circle cx={104} cy={14} r={11} fill="#fff" stroke={INK} strokeWidth={2} />
          <text x={104} y={19} textAnchor="middle" fontSize={15} fontWeight={800} fill="#3b7bff" fontFamily="sans-serif">?</text>
        </g>
      )}
    </svg>
  )
}

export function Mascot({ pose = 'idle', size = 120, animate = true, lottieSrc, className }: MascotProps) {
  const svg = (
    <motion.div
      key={pose}
      className={cn('inline-block', className)}
      style={{ width: size, height: size }}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={animate ? { scale: 1, opacity: 1, ...MOTION[pose].animate } : { scale: 1, opacity: 1 }}
      transition={{ ...MOTION[pose].transition, scale: ENTER, opacity: ENTER }}
    >
      <MascotSvg pose={pose} size={size} />
    </motion.div>
  )
  if (!lottieSrc) return svg
  return (
    <Suspense fallback={svg}>
      <LottiePlayer src={lottieSrc} width={size} height={size} loop fallback={svg} className={className} />
    </Suspense>
  )
}
