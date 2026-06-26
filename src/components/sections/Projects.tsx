'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ExternalLink, ArrowRight, X, Check } from 'lucide-react'
import { GithubIcon } from '@/components/ui/SocialIcons'
import { projects } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'

const allCategories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter)

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(6,182,212,0.04),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading label="Featured Work" title="Projects That Make an Impact" description="Enterprise-grade solutions that solve real business problems, powered by cutting-edge AI and modern technology." />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {allCategories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeFilter === cat
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                  : 'text-white/50 hover:text-white/80 border border-transparent hover:border-white/10'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group relative rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden hover:border-white/[0.12] transition-all duration-500 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative h-48 overflow-hidden" style={{ background: `linear-gradient(135deg, ${project.color}15, ${project.color}05)` }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold text-white/20 border border-white/[0.06]" style={{ background: `${project.color}10` }}>
                      {project.title.charAt(0)}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <a href={project.liveUrl} className="p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors" onClick={(e) => e.stopPropagation()}>
                      <ExternalLink size={14} className="text-white" />
                    </a>
                    <a href={project.githubUrl} className="p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors" onClick={(e) => e.stopPropagation()}>
                      <GithubIcon size={14} className="text-white" />
                    </a>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-md text-white/50" style={{ background: `${project.color}10`, color: project.color }}>
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.slice(0, 4).map(t => (
                      <span key={t} className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] text-white/40 border border-white/[0.04]">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] text-white/40">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 pt-2 text-xs text-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    View Case Study <ArrowRight size={12} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-2xl bg-[#0a0a0f] border border-white/[0.08] p-6 md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all cursor-pointer">
                <X size={18} />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-md" style={{ background: `${selectedProject.color}15`, color: selectedProject.color }}>
                    {selectedProject.category}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mt-4">{selectedProject.title}</h2>
                  <p className="text-white/40 mt-1">{selectedProject.subtitle}</p>
                </div>

                <p className="text-white/60 leading-relaxed">{selectedProject.longDescription}</p>

                <div>
                  <h4 className="text-sm font-semibold text-white mb-3">Key Features</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedProject.features.map(f => (
                      <div key={f} className="flex items-center gap-2 text-sm text-white/50">
                        <Check size={14} className="text-cyan-400 shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white mb-3">Impact & Results</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(selectedProject.metrics).map(([key, value]) => (
                      <div key={key} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
                        <div className="text-sm font-semibold text-cyan-400">{value}</div>
                        <div className="text-xs text-white/30 capitalize mt-1">{key}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map(t => (
                      <span key={t} className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] text-white/50 border border-white/[0.06]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <a href={selectedProject.liveUrl} className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/30 transition-all">
                    <ExternalLink size={14} /> Live Demo
                  </a>
                  <a href={selectedProject.githubUrl} className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 text-white rounded-xl text-sm font-medium hover:bg-white/10 transition-all">
                    <GithubIcon size={14} /> Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
