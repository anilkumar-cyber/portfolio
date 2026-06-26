'use client'

import { motion } from 'framer-motion'
import { Briefcase, ArrowUpRight } from 'lucide-react'
import { experience } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(6,182,212,0.04),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading label="Experience" title="Career Journey" description="From coding my first website to building AI-powered enterprises — a decade of relentless growth." />

        <div className="max-w-4xl mx-auto">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.year}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative flex gap-6 mb-8 last:mb-0"
            >
              <div className="hidden sm:flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5 text-cyan-400" />
                </div>
                {i < experience.length - 1 && (
                  <div className="w-px flex-1 bg-gradient-to-b from-cyan-500/30 to-transparent mt-2" />
                )}
              </div>

              <div className="flex-1 group p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-cyan-500/20 transition-all duration-500 hover:bg-white/[0.04]">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-medium text-cyan-400 bg-cyan-400/10 px-2.5 py-1 rounded-md">
                      {exp.year}
                    </span>
                    <h3 className="text-lg font-semibold text-white mt-2">{exp.title}</h3>
                    <p className="text-sm text-white/40">{exp.company}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-cyan-400 transition-colors shrink-0 mt-1" />
                </div>
                <p className="text-sm text-white/50 leading-relaxed mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.achievements.map(a => (
                    <span key={a} className="text-[11px] px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.05] text-white/40">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
