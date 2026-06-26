'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
}

export default function MagneticButton({ children, className = '', onClick, href, variant = 'primary' }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 300, damping: 20 })
  const springY = useSpring(y, { stiffness: 300, damping: 20 })
  const glowOpacity = useTransform(springX, [-20, 0, 20], [0.3, 0, 0.3])

  const handleMouse = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * 0.3)
    y.set((e.clientY - cy) * 0.3)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const baseStyles = {
    primary: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40',
    secondary: 'bg-white/5 border border-white/10 text-white hover:bg-white/10 backdrop-blur-sm',
    ghost: 'text-white/70 hover:text-white',
  }

  const Tag = href ? 'a' : 'button'

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      className="inline-block"
    >
      <Tag
        href={href}
        onClick={onClick}
        className={`relative inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 cursor-pointer ${baseStyles[variant]} ${className}`}
      >
        <motion.span
          style={{ opacity: glowOpacity }}
          className="absolute inset-0 rounded-xl bg-white/10 blur-xl"
        />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </Tag>
    </motion.div>
  )
}
