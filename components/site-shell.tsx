'use client'

import { useCallback, useEffect, useState } from 'react'
import { Preloader } from './preloader'
import { Navigation } from './navigation'
import { Hero } from './hero'
import { Portfolio } from './portfolio'
import { Services } from './services'
import { About } from './about'
import { Statistics } from './statistics'
import { Studio } from './studio'
import { Testimonials } from './testimonials'
import { Booking } from './booking'
import { BookingCTA } from './booking-cta'
import { Footer } from './footer'

const SESSION_KEY = 'jpvisuals-intro-seen'

export function SiteShell() {
  const [showPreloader, setShowPreloader] = useState<boolean | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const seen = sessionStorage.getItem(SESSION_KEY) === '1'
    setShowPreloader(!seen)
    if (seen) setReady(true)
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    sessionStorage.setItem(SESSION_KEY, '1')
    setShowPreloader(false)
    setReady(true)
  }, [])

  if (showPreloader === null) {
    return <div className="min-h-svh bg-[#050505]" />
  }

  return (
    <>
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      <main
        className={`w-full bg-[#050505] transition-opacity duration-700 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Navigation />
        <Hero animate={ready} />
        <Portfolio />
        <Studio />
        <Services />
        <About />
        <Statistics />
        <Testimonials />
        <Booking />
        <BookingCTA />
        <Footer />
      </main>
    </>
  )
}
