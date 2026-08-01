'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const brandRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)
  const topShutterRef = useRef<HTMLDivElement>(null)
  const bottomShutterRef = useRef<HTMLDivElement>(null)
  const completedRef = useRef(false)
  const [mounted, setMounted] = useState(true)

  useEffect(() => {
    if (!rootRef.current) return

    let cancelled = false
    const counter = { value: 0 }

    const finish = () => {
      if (completedRef.current || cancelled) return
      completedRef.current = true
      setMounted(false)
      onComplete()
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onComplete: finish,
    })

    tl.fromTo(
      brandRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' }
    )
      .fromTo(
        '.preloader-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.45, ease: 'power2.inOut' },
        '-=0.25'
      )
      .fromTo(
        '.preloader-meta',
        { opacity: 0 },
        { opacity: 1, duration: 0.35 },
        '-=0.3'
      )
      .to(counter, {
        value: 100,
        duration: 1.35,
        ease: 'power2.inOut',
        onUpdate: () => {
          const n = Math.floor(counter.value)
          if (percentRef.current) percentRef.current.textContent = String(n)
          if (progressBarRef.current) progressBarRef.current.style.width = `${n}%`
        },
      })
      .to(brandRef.current, { opacity: 0, y: -18, duration: 0.35, ease: 'power2.in' }, '+=0.2')
      .to('.preloader-meta', { opacity: 0, duration: 0.25 }, '<')
      .to('.preloader-line', { opacity: 0, duration: 0.25 }, '<')
      .to(
        topShutterRef.current,
        { yPercent: -100, duration: 0.9, ease: 'power4.inOut' },
        '-=0.05'
      )
      .to(
        bottomShutterRef.current,
        { yPercent: 100, duration: 0.9, ease: 'power4.inOut' },
        '<'
      )

    // Safety: never leave users stuck behind the loader
    const safety = window.setTimeout(finish, 4500)

    return () => {
      cancelled = true
      window.clearTimeout(safety)
      tl.kill()
    }
  }, [onComplete])

  if (!mounted) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div ref={topShutterRef} className="absolute inset-x-0 top-0 h-1/2 bg-[#050505]" />
      <div ref={bottomShutterRef} className="absolute inset-x-0 bottom-0 h-1/2 bg-[#050505]" />

      <div className="relative z-10 flex flex-col items-center gap-8 px-6">
        <div
          ref={brandRef}
          className="font-[family-name:var(--font-display)] text-3xl tracking-[0.28em] text-white opacity-0 md:text-5xl"
        >
          JP VISUALS
        </div>

        <div className="preloader-line h-px w-40 origin-left scale-x-0 bg-white/30 md:w-56" />

        <div className="preloader-meta flex items-center gap-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-white/50 opacity-0">
          <span>Loading</span>
          <div className="h-px w-16 overflow-hidden bg-white/10 md:w-24">
            <div ref={progressBarRef} className="h-full w-0 bg-white transition-none" />
          </div>
          <span>
            <span ref={percentRef}>0</span>%
          </span>
        </div>
      </div>
    </div>
  )
}
