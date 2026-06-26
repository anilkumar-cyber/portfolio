'use client'

import dynamic from 'next/dynamic'
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Services from '@/components/sections/Services'
import AIExpertise from '@/components/sections/AIExpertise'
import Experience from '@/components/sections/Experience'
import Testimonials from '@/components/sections/Testimonials'
import TechStack from '@/components/sections/TechStack'
import Blog from '@/components/sections/Blog'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/layout/Footer'
import ScrollProgress from '@/components/ui/ScrollProgress'

const CustomCursor = dynamic(() => import('@/components/ui/CustomCursor'), { ssr: false })
const CommandPalette = dynamic(() => import('@/components/ui/CommandPalette'), { ssr: false })

export default function Home() {
  return (
    <>
      <CustomCursor />
      <CommandPalette />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <AIExpertise />
        <Experience />
        <Testimonials />
        <TechStack />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
