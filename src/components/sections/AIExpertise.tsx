'use client'

import { motion } from 'framer-motion'
import { Bot, Mic, Zap, Building2, Network, Database, GitBranch, BookOpen, FileSearch, Rocket } from 'lucide-react'
import { aiExpertise } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Bot, Mic, Zap, Building2, Network, Database, GitBranch, BookOpen, FileSearch, Rocket,
}

const gradients = [
  'from-cyan-500/20 to-blue-500/10',
  'from-purple-500/20 to-pink-500/10',
  'from-blue-500/20 to-indigo-500/10',
  'from-amber-500/20 to-orange-500/10',
  'from-green-500/20 to-emerald-500/10',
  'from-pink-500/20 to-rose-500/10',
  'from-cyan-500/20 to-teal-500/10',
  'from-indigo-500/20 to-violet-500/10',
  'from-orange-500/20 to-red-500/10',
  'from-emerald-500/20 to-cyan-500/10',
]

export default function AIExpertise() {
  return (
    <section id="ai-expertise" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(6,182,212,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(139,92,246,0.04),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading label="AI Expertise" title="Things I Build with AI" description="From autonomous agents to enterprise AI platforms — leveraging cutting-edge artificial intelligence to solve real-world business challenges." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {aiExpertise.map((item, i) => {
            const Icon = iconMap[item.icon] || Bot
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.12] transition-all duration-500 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${gradients[i]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10 space-y-3">
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] w-fit group-hover:border-cyan-500/30 transition-all duration-300">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/35 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 relative p-8 md:p-12 rounded-2xl bg-gradient-to-br from-cyan-500/[0.06] to-blue-500/[0.03] border border-cyan-500/10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(6,182,212,0.08),transparent_50%)]" />
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Need an AI Solution for Your Business?
              </h3>
              <p className="text-white/50 leading-relaxed">
                Whether you need autonomous agents, intelligent automation, or a custom AI platform — I can architect and build it from concept to production.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 md:justify-end">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-medium text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all"
              >
                <Zap size={16} />
                Start a Project
              </a>
              <a
                href="#services"
                onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="flex items-center gap-2 px-6 py-3.5 bg-white/5 border border-white/10 text-white rounded-xl font-medium text-sm hover:bg-white/10 transition-all"
              >
                View Services
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
