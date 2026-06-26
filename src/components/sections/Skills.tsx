'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { skills } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'

const categories = Object.keys(skills)

const categoryColors: Record<string, { bar: string; bg: string; text: string; border: string }> = {
  'AI & Automation': { bar: 'from-cyan-500 to-blue-500', bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  'AI Integrations': { bar: 'from-purple-500 to-pink-500', bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30' },
  'Web Development': { bar: 'from-blue-500 to-indigo-500', bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30' },
  'UI/UX & Design': { bar: 'from-pink-500 to-rose-500', bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-500/30' },
  'Digital Marketing': { bar: 'from-amber-500 to-orange-500', bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const currentSkills = skills[activeCategory as keyof typeof skills]
  const colors = categoryColors[activeCategory] || categoryColors['AI & Automation']

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,rgba(139,92,246,0.04),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading label="Skills & Expertise" title="Technologies I Master" description="A comprehensive toolkit spanning AI, web development, design, and digital marketing — constantly evolving with the industry." />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const c = categoryColors[cat] || categoryColors['AI & Automation']
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? `${c.bg} ${c.text} ${c.border} border shadow-lg`
                    : 'text-white/50 hover:text-white/80 border border-transparent hover:border-white/10'
                }`}
              >
                {cat}
              </motion.button>
            )
          })}
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto"
        >
          {currentSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                  {skill.name}
                </span>
                <span className={`text-xs font-semibold ${colors.text}`}>{skill.level}%</span>
              </div>
              <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.05, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${colors.bar} shadow-sm`}
                  style={{ boxShadow: `0 0 10px rgba(6,182,212,0.3)` }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-white/30 text-sm mb-8">Technologies I work with daily</p>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {['Next.js', 'React', 'TypeScript', 'Python', 'Node.js', 'OpenAI', 'LangChain', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Docker', 'Tailwind CSS', 'FastAPI', 'Pinecone', 'Supabase', 'n8n', 'Vercel', 'Three.js', 'GraphQL'].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-3 py-1.5 text-xs font-medium text-white/50 bg-white/[0.03] border border-white/[0.06] rounded-lg hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
