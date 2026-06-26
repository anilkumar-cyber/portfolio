'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Download, Calendar, ChevronDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon, InstagramIcon, XIcon } from '@/components/ui/SocialIcons'
import { useRef, useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { siteConfig, stats } from '@/data/portfolio'
import AnimatedCounter from '@/components/ui/AnimatedCounter'

const ParticleField = dynamic(() => import('@/components/three/ParticleField'), { ssr: false })

const roles = [
  'AI Solutions Architect',
  'Full Stack Developer',
  'AI Automation Expert',
  'Digital Marketing Strategist',
  'Founder of Newtogen Pvt Ltd',
]

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    } else {
      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentRole.slice(0, displayText.length - 1)
            : currentRole.slice(0, displayText.length + 1)
        )
      }, isDeleting ? 30 : 70)
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  const socialLinks = [
    { icon: GithubIcon, href: siteConfig.social.github, label: 'GitHub' },
    { icon: LinkedinIcon, href: siteConfig.social.linkedin, label: 'LinkedIn' },
    { icon: InstagramIcon, href: siteConfig.social.instagram, label: 'Instagram' },
    { icon: XIcon, href: siteConfig.social.twitter, label: 'X (Twitter)' },
  ]

  return (
    <section id="home" ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.08),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(139,92,246,0.06),transparent_60%)]" />

      <ParticleField />

      <motion.div style={{ y, opacity, scale }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              {siteConfig.availability}
            </motion.div>

            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-lg md:text-xl text-white/50"
              >
                Hi, I&apos;m
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight"
              >
                <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                  Anil
                </span>
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Kumar
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="h-8 md:h-10"
              >
                <span className="text-lg md:text-2xl text-white/70 font-light">
                  {displayText}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                    className="text-cyan-400 ml-0.5"
                  >
                    |
                  </motion.span>
                </span>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-base md:text-lg text-white/40 max-w-lg leading-relaxed"
            >
              Building intelligent software that transforms businesses. I architect AI-powered solutions, automate operations, and create digital experiences that drive growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="group flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-medium text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-105"
              >
                Hire Me
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="flex items-center gap-2 px-6 py-3.5 bg-white/5 border border-white/10 text-white rounded-xl font-medium text-sm hover:bg-white/10 transition-all duration-300 backdrop-blur-sm hover:scale-105"
              >
                View Projects
              </a>
              <a
                href={siteConfig.resumeUrl}
                className="flex items-center gap-2 px-6 py-3.5 text-white/60 hover:text-white rounded-xl font-medium text-sm transition-all duration-300 hover:scale-105"
              >
                <Download size={16} />
                Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex items-center gap-4 pt-4"
            >
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-xl bg-white/5 border border-white/[0.06] text-white/40 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300 hover:scale-110"
                >
                  <Icon size={18} className="w-[18px] h-[18px]" />
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-purple-500/20 backdrop-blur-3xl border border-white/[0.06] flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/[0.04] flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-3xl font-bold text-white shadow-2xl shadow-cyan-500/30">
                      AK
                    </div>
                    <p className="text-white/60 text-sm font-medium">Anil Kumar</p>
                    <p className="text-cyan-400/60 text-xs">AI Solutions Architect</p>
                  </div>
                </div>
              </div>

              {[
                { label: 'AI', x: -20, y: 20, color: 'cyan' },
                { label: 'ML', x: 280, y: 40, color: 'purple' },
                { label: 'Web', x: -30, y: 250, color: 'blue' },
                { label: 'SaaS', x: 290, y: 230, color: 'pink' },
              ].map((tag, i) => (
                <motion.div
                  key={tag.label}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                  className={`absolute px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-white/60 backdrop-blur-sm`}
                  style={{ left: tag.x, top: tag.y }}
                >
                  {tag.label}
                </motion.div>
              ))}

              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10 animate-spin-slow" style={{ animationDuration: '20s' }} />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-16 lg:mt-24"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]"
            >
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs text-white/40 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <a href="#about" onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }) }} className="flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={20} />
        </a>
      </motion.div>
    </section>
  )
}
