'use client'

import { motion } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover3d?: boolean
  glowColor?: string
  delay?: number
}

export default function GlassCard({ children, className = '', hover3d = true, glowColor = 'cyan', delay = 0 }: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouse = (e: React.MouseEvent) => {
    if (!hover3d || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    ref.current.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale3d(1.02, 1.02, 1.02)`
    const glow = ref.current.querySelector('.card-glow') as HTMLElement
    if (glow) {
      glow.style.background = `radial-gradient(circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, var(--tw-gradient-from, rgba(6,182,212,0.15)), transparent 60%)`
    }
  }

  const handleLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)'
  }

  const glowColors: Record<string, string> = {
    cyan: 'from-cyan-500/20',
    purple: 'from-purple-500/20',
    blue: 'from-blue-500/20',
    pink: 'from-pink-500/20',
    amber: 'from-amber-500/20',
    green: 'from-green-500/20',
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className={`relative group rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl overflow-hidden transition-transform duration-300 ease-out ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className={`card-glow absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-radial ${glowColors[glowColor] || glowColors.cyan}`} />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
