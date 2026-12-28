/**
 * SunBurst — slowly rotating rays behind a mascot or badge (decorative).
 * @example
 *   <div className="relative grid place-items-center">
 *     <SunBurst size={260} />
 *     <Mascot pose="cheer" size={170} />
 *   </div>
 */
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../lib/cn'

export function SunBurst({ size = 240, className }: { size?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className={cn('pointer-events-none absolute rounded-full', className)}
      style={{
        width: size,
        height: size,
        background:
          'radial-gradient(circle, rgba(255,210,63,0.35) 0 26%, transparent 62%), repeating-conic-gradient(rgba(255,210,63,0.22) 0 12deg, transparent 12deg 30deg)',
        maskImage: 'radial-gradient(circle, black 45%, transparent 70%)',
      }}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
    />
  )
}
