'use client'

import { motion } from 'framer-motion'
import { Heart, ArrowUp, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon, InstagramIcon, XIcon } from '@/components/ui/SocialIcons'
import { siteConfig } from '@/data/portfolio'

const footerLinks = {
  'Quick Links': [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  Services: [
    { label: 'AI Agent Development', href: '#services' },
    { label: 'Web Applications', href: '#services' },
    { label: 'AI Automation', href: '#services' },
    { label: 'Digital Marketing', href: '#services' },
  ],
  Resources: [
    { label: 'Blog', href: '#blog' },
    { label: 'Case Studies', href: '#projects' },
    { label: 'Tech Stack', href: '#skills' },
    { label: 'Resume', href: siteConfig.resumeUrl },
  ],
}

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const socialLinks = [
    { icon: GithubIcon, href: siteConfig.social.github, label: 'GitHub' },
    { icon: LinkedinIcon, href: siteConfig.social.linkedin, label: 'LinkedIn' },
    { icon: InstagramIcon, href: siteConfig.social.instagram, label: 'Instagram' },
    { icon: XIcon, href: siteConfig.social.twitter, label: 'X (Twitter)' },
    { icon: () => <Mail size={14} />, href: `mailto:${siteConfig.email}`, label: 'Email' },
  ]

  return (
    <footer className="relative border-t border-white/[0.04] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(6,182,212,0.04),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="py-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToTop() }} className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white text-sm shadow-lg shadow-cyan-500/20">
                AK
              </div>
              <span className="text-white font-semibold text-lg">Anil<span className="text-cyan-400">.</span></span>
            </a>
            <p className="text-sm text-white/40 max-w-sm leading-relaxed">
              AI Solutions Architect & Full Stack Developer building intelligent software that transforms businesses. Founder of Newtogen Pvt Ltd.
            </p>

            <div className="pt-2">
              <p className="text-xs text-white/30 mb-3">Subscribe to newsletter</p>
              <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder:text-white/20 focus:border-cyan-500/30 focus:outline-none transition-all"
                />
                <button className="px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/30 transition-all cursor-pointer">
                  Subscribe
                </button>
              </form>
            </div>

            <div className="flex gap-2 pt-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.04] text-white/30 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault()
                          document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                        }
                      }}
                      className="text-sm text-white/35 hover:text-cyan-400 transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} Anil Kumar. All rights reserved. Built with <Heart size={10} className="inline text-red-400 fill-red-400" /> and AI.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.04] text-white/30 hover:text-cyan-400 hover:border-cyan-500/30 transition-all cursor-pointer"
          >
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
