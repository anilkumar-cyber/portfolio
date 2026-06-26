'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Send, Mail, Phone, MapPin, Calendar, MessageSquare, CheckCircle2 } from 'lucide-react'
import { GithubIcon, LinkedinIcon, InstagramIcon, XIcon, WhatsAppIcon } from '@/components/ui/SocialIcons'
import { siteConfig } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '', budget: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 5000)
    setFormState({ name: '', email: '', subject: '', message: '', budget: '' })
  }

  const contactInfo = [
    { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: Phone, label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
    { icon: MapPin, label: 'Location', value: siteConfig.location, href: '#' },
    { icon: Calendar, label: 'Book a Call', value: 'Schedule Meeting', href: siteConfig.calendlyUrl },
  ]

  const socialLinks = [
    { icon: GithubIcon, href: siteConfig.social.github, label: 'GitHub' },
    { icon: LinkedinIcon, href: siteConfig.social.linkedin, label: 'LinkedIn' },
    { icon: InstagramIcon, href: siteConfig.social.instagram, label: 'Instagram' },
    { icon: XIcon, href: siteConfig.social.twitter, label: 'X (Twitter)' },
    { icon: WhatsAppIcon, href: siteConfig.social.whatsapp, label: 'WhatsApp' },
  ]

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(6,182,212,0.06),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading label="Get in Touch" title="Let&apos;s Build Something Amazing" description="Have a project in mind? Let's discuss how I can help you leverage AI and modern technology to transform your business." />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-cyan-500/20 hover:bg-white/[0.04] transition-all duration-300 group"
                >
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 group-hover:bg-cyan-500/15 transition-colors">
                    <info.icon className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40">{info.label}</p>
                    <p className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div>
              <p className="text-xs text-white/30 mb-3">Follow me on</p>
              <div className="flex gap-2">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] text-white/30 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-500/[0.06] to-blue-500/[0.03] border border-cyan-500/10">
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                </span>
                <span className="text-sm font-medium text-white/70">Currently Available</span>
              </div>
              <p className="text-xs text-white/40">Accepting new projects and consulting engagements. Response time: within 24 hours.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-4 p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-white/40 mb-1.5">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder:text-white/20 focus:border-cyan-500/30 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-white/40 mb-1.5">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder:text-white/20 focus:border-cyan-500/30 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="subject" className="block text-xs font-medium text-white/40 mb-1.5">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    required
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder:text-white/20 focus:border-cyan-500/30 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all"
                    placeholder="AI Consulting Project"
                  />
                </div>
                <div>
                  <label htmlFor="budget" className="block text-xs font-medium text-white/40 mb-1.5">Budget Range</label>
                  <select
                    id="budget"
                    value={formState.budget}
                    onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white text-sm focus:border-cyan-500/30 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all appearance-none"
                  >
                    <option value="" className="bg-[#0a0a0f]">Select budget</option>
                    <option value="2k-5k" className="bg-[#0a0a0f]">$2,000 - $5,000</option>
                    <option value="5k-10k" className="bg-[#0a0a0f]">$5,000 - $10,000</option>
                    <option value="10k-25k" className="bg-[#0a0a0f]">$10,000 - $25,000</option>
                    <option value="25k+" className="bg-[#0a0a0f]">$25,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-white/40 mb-1.5">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder:text-white/20 focus:border-cyan-500/30 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none"
                  placeholder="Tell me about your project, goals, and timeline..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-medium text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : isSubmitted ? (
                  <>
                    <CheckCircle2 size={16} />
                    Message Sent Successfully!
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
