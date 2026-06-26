import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const viewport: Viewport = {
  themeColor: '#030305',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Anil Kumar | AI Solutions Architect & Full Stack Developer',
  description: 'AI Solutions Architect, Full Stack Developer, AI Automation Expert, and Founder of Newtogen Pvt Ltd. Building intelligent software that transforms businesses. Specializing in AI agents, enterprise platforms, and business automation.',
  keywords: ['AI Solutions Architect', 'Full Stack Developer', 'AI Automation', 'AI Agents', 'Newtogen', 'Anil Kumar', 'Enterprise Software', 'SaaS Development', 'Digital Marketing', 'Web Development'],
  authors: [{ name: 'Anil Kumar' }],
  creator: 'Anil Kumar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Anil Kumar | AI Solutions Architect & Full Stack Developer',
    description: 'Building intelligent software that transforms businesses. AI agents, enterprise platforms, and business automation.',
    siteName: 'Anil Kumar Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anil Kumar | AI Solutions Architect',
    description: 'Building intelligent software that transforms businesses.',
    creator: '@anilkumar',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased bg-[#030305] text-white noise-bg">
        {children}
      </body>
    </html>
  )
}
