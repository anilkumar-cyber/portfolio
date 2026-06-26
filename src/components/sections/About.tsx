'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Heart, Award, GraduationCap, Briefcase, Rocket, Star } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'

const values = [
  { icon: Target, title: 'Mission', description: 'To democratize AI technology and make intelligent automation accessible to every business, regardless of size or industry.' },
  { icon: Eye, title: 'Vision', description: 'A world where AI amplifies human potential, automates the mundane, and empowers entrepreneurs to focus on what truly matters.' },
  { icon: Heart, title: 'Values', description: 'Innovation without compromise. Quality over quantity. Long-term partnerships over quick transactions. Impact over impressions.' },
]

const achievements = [
  { icon: Award, title: '35+ AI Agents Built', description: 'Autonomous systems serving businesses globally' },
  { icon: Star, title: '80+ Clients Worldwide', description: 'Trusted by startups and enterprises alike' },
  { icon: Rocket, title: '150+ Projects Delivered', description: 'From MVPs to enterprise-scale platforms' },
  { icon: GraduationCap, title: 'AI & ML Certified', description: 'Continuous learning in cutting-edge AI technologies' },
]

const timeline = [
  { year: '2024', title: 'Founded Newtogen Pvt Ltd', description: 'Launched an AI-first technology company building enterprise solutions and automation platforms.', type: 'work' as const },
  { year: '2023', title: 'AI Solutions Architect', description: 'Architected AI platforms processing millions of queries for enterprise clients across industries.', type: 'work' as const },
  { year: '2022', title: 'Full Stack Mastery', description: 'Developed 50+ web applications and SaaS platforms, achieving consistent 95+ Lighthouse scores.', type: 'work' as const },
  { year: '2021', title: 'AI Specialization', description: 'Deep-dived into AI/ML, building first production AI agents and automation workflows.', type: 'education' as const },
  { year: '2020', title: 'Digital Marketing Expert', description: 'Managed $100K+ in ad spend, generating 10K+ qualified leads for diverse clients.', type: 'work' as const },
  { year: '2018', title: 'Started Tech Journey', description: 'Began building websites and digital solutions, discovering passion for technology and business.', type: 'education' as const },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(6,182,212,0.04),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading label="About Me" title="Building the Future with AI" description="Founder, architect, and builder — transforming businesses through intelligent technology and relentless innovation." />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p className="text-lg">
                I&apos;m <span className="text-white font-semibold">Anil Kumar</span>, an AI Solutions Architect and the founder of <span className="text-cyan-400">Newtogen Pvt Ltd</span>. I specialize in building intelligent software that doesn&apos;t just work — it thinks, adapts, and transforms how businesses operate.
              </p>
              <p>
                With over 8 years of experience spanning AI development, full-stack engineering, and digital strategy, I&apos;ve helped 80+ clients across 12 countries automate their operations, build scalable platforms, and leverage AI for competitive advantage.
              </p>
              <p>
                From autonomous AI agents that handle customer support 24/7 to enterprise SaaS platforms processing millions of transactions, every project I take on is built with one goal: creating technology that delivers measurable business impact.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {achievements.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] group hover:border-cyan-500/20 transition-all duration-300"
                >
                  <item.icon className="w-5 h-5 text-cyan-400 mb-2" />
                  <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-white/40">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {values.map((value, i) => (
              <GlassCard key={value.title} delay={i * 0.15} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                    <value.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </motion.div>
        </div>

        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-white text-center mb-12"
          >
            My Journey
          </motion.h3>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-blue-500/30 to-transparent" />

            {timeline.map((item, i) => (
              <motion.div
                key={item.year + item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex items-center gap-6 mb-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                <div className={`hidden md:block flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-cyan-500/20 transition-all duration-300 ${i % 2 === 0 ? 'ml-auto' : 'mr-auto'}`}>
                    <span className="text-xs font-medium text-cyan-400">{item.year}</span>
                    <h4 className="text-sm font-semibold text-white mt-1">{item.title}</h4>
                    <p className="text-xs text-white/40 mt-1">{item.description}</p>
                  </div>
                </div>

                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50">
                    <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-20" />
                  </div>
                </div>

                <div className="md:hidden flex-1 ml-10">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <span className="text-xs font-medium text-cyan-400">{item.year}</span>
                    <h4 className="text-sm font-semibold text-white mt-1">{item.title}</h4>
                    <p className="text-xs text-white/40 mt-1">{item.description}</p>
                  </div>
                </div>

                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
