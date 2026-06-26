'use client'

import { motion } from 'framer-motion'
import { Brain, Workflow, Globe, Building2, Cloud, TrendingUp, Palette, Heart, ArrowRight } from 'lucide-react'
import { services } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain, Workflow, Globe, Building: Building2, Cloud, TrendingUp, Palette, Heart,
}

const cardColors = ['cyan', 'purple', 'blue', 'amber', 'green', 'pink', 'cyan', 'purple']

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_70%,rgba(139,92,246,0.04),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading label="Services" title="Premium Solutions for Modern Businesses" description="End-to-end technology services designed to transform your business, from AI automation to enterprise software development." />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Brain
            return (
              <GlassCard key={service.title} delay={i * 0.1} glowColor={cardColors[i]} className="p-6 group h-full">
                <div className="space-y-4 h-full flex flex-col">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-white/[0.06] w-fit group-hover:border-cyan-500/20 transition-all duration-300">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>

                  <div className="flex-1 space-y-3">
                    <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/40 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2">
                    {service.features.slice(0, 3).map(f => (
                      <div key={f} className="flex items-center gap-2 text-xs text-white/40">
                        <div className="w-1 h-1 rounded-full bg-cyan-400/50" />
                        {f}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/[0.04]">
                    <span className="text-xs font-medium text-cyan-400/70">{service.price}</span>
                    <motion.span
                      whileHover={{ x: 4 }}
                      className="text-xs text-white/30 group-hover:text-cyan-400 flex items-center gap-1 transition-colors"
                    >
                      Learn more <ArrowRight size={12} />
                    </motion.span>
                  </div>
                </div>
              </GlassCard>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-cyan-500/5 to-blue-500/5 border border-white/[0.06]">
            <p className="text-white/60 text-sm">Need a custom solution? Let&apos;s discuss your project requirements.</p>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/30 transition-all whitespace-nowrap"
            >
              Get a Quote <ArrowRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
