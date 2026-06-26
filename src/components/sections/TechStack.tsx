'use client'

import { motion } from 'framer-motion'
import { techStack } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'

const categoryColors: Record<string, string> = {
  Frontend: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5',
  Backend: 'text-green-400 border-green-500/20 bg-green-500/5',
  Databases: 'text-purple-400 border-purple-500/20 bg-purple-500/5',
  Cloud: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
  AI: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
  Automation: 'text-pink-400 border-pink-500/20 bg-pink-500/5',
}

export default function TechStack() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(6,182,212,0.03),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading label="Tech Stack" title="Tools of the Trade" description="A carefully curated technology stack optimized for building scalable, intelligent software." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {Object.entries(techStack).map(([category, tools], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.1] transition-all duration-300"
            >
              <h3 className={`text-sm font-semibold mb-4 inline-block px-3 py-1 rounded-lg border ${categoryColors[category]}`}>
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, j) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + j * 0.05 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-3 py-1.5 text-xs text-white/50 bg-white/[0.03] border border-white/[0.05] rounded-lg hover:text-white hover:border-white/[0.15] transition-all duration-300 cursor-default"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
