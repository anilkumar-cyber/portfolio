'use client'

import { motion } from 'framer-motion'
import { Clock, ArrowRight } from 'lucide-react'
import { blogPosts } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'

const categoryColors: Record<string, string> = {
  AI: 'text-cyan-400 bg-cyan-400/10',
  'Web Development': 'text-blue-400 bg-blue-400/10',
  Automation: 'text-purple-400 bg-purple-400/10',
}

export default function Blog() {
  return (
    <section id="blog" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_60%,rgba(139,92,246,0.04),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading label="Blog" title="Latest Insights & Articles" description="Deep dives into AI, web development, automation, and building technology businesses." />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group rounded-2xl bg-white/[0.02] border border-white/[0.05] overflow-hidden hover:border-white/[0.1] transition-all duration-500 cursor-pointer"
            >
              <div className="h-40 bg-gradient-to-br from-white/[0.03] to-transparent flex items-center justify-center relative overflow-hidden">
                <div className="text-4xl font-bold text-white/[0.04] group-hover:text-white/[0.06] transition-colors">
                  {post.category}
                </div>
                <div className="absolute top-3 left-3">
                  <span className={`text-[10px] font-medium px-2 py-1 rounded-md ${categoryColors[post.category] || 'text-white/50 bg-white/10'}`}>
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-sm font-semibold text-white leading-tight group-hover:text-cyan-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-xs text-white/40 leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1 text-[10px] text-white/30">
                    <Clock size={10} />
                    {post.readTime}
                  </div>
                  <span className="text-[10px] text-white/30">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-cyan-400/60 group-hover:text-cyan-400 transition-colors pt-1">
                  Read article <ArrowRight size={10} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
