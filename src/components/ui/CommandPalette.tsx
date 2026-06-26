'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Command, ArrowRight, User, Code, Mail, Download, Briefcase, Sparkles, FileText, Calendar } from 'lucide-react'

const commands = [
  { id: 'about', label: 'Go to About', icon: User, section: '#about', category: 'Navigation' },
  { id: 'projects', label: 'View Projects', icon: Code, section: '#projects', category: 'Navigation' },
  { id: 'services', label: 'Explore Services', icon: Briefcase, section: '#services', category: 'Navigation' },
  { id: 'skills', label: 'See Skills', icon: Sparkles, section: '#skills', category: 'Navigation' },
  { id: 'blog', label: 'Read Blog', icon: FileText, section: '#blog', category: 'Navigation' },
  { id: 'contact', label: 'Contact Me', icon: Mail, section: '#contact', category: 'Navigation' },
  { id: 'resume', label: 'Download Resume', icon: Download, action: () => window.open('/resume.pdf', '_blank'), category: 'Actions' },
  { id: 'schedule', label: 'Schedule Meeting', icon: Calendar, action: () => window.open('https://calendly.com/anilkumar', '_blank'), category: 'Actions' },
]

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = commands.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  )

  const execute = useCallback((cmd: typeof commands[0]) => {
    setIsOpen(false)
    setQuery('')
    if (cmd.action) {
      cmd.action()
    } else if (cmd.section) {
      document.querySelector(cmd.section)?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(prev => !prev)
      }
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    if (isOpen) {
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => Math.min(prev + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => Math.max(prev - 1, 0))
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      execute(filtered[selectedIndex])
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[20vh]"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-lg mx-4 rounded-2xl bg-[#0a0a0f]/95 border border-white/[0.08] shadow-2xl overflow-hidden backdrop-blur-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06]">
              <Search size={16} className="text-white/30" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/25 focus:outline-none"
              />
              <kbd className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-[10px] text-white/30">
                ESC
              </kbd>
            </div>

            <div className="max-h-64 overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-sm text-white/30">No results found</div>
              ) : (
                filtered.map((cmd, i) => (
                  <button
                    key={cmd.id}
                    onClick={() => execute(cmd)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer ${
                      i === selectedIndex ? 'bg-cyan-500/10 text-cyan-400' : 'text-white/50 hover:bg-white/[0.03]'
                    }`}
                  >
                    <cmd.icon size={16} />
                    <span className="flex-1 text-sm">{cmd.label}</span>
                    <span className="text-[10px] text-white/20">{cmd.category}</span>
                    {i === selectedIndex && <ArrowRight size={12} />}
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-white/20">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-white/[0.05]">&uarr;&darr;</kbd> Navigate</span>
                <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-white/[0.05]">&crarr;</kbd> Select</span>
              </div>
              <span className="flex items-center gap-1"><Command size={10} />K to toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
