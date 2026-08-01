'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface HeroProps {
  animate?: boolean
}

export function Hero({ animate = false }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animate) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaRef.current,
        { scale: 1.12 },
        { scale: 1, duration: 2.2, ease: 'power2.out' }
      )

      gsap.fromTo(
        headlineRef.current?.querySelectorAll('.line') ?? [],
        { y: '110%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.15,
        }
      )

      gsap.fromTo(
        [subRef.current, ctaRef.current, scrollRef.current],
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.7,
          ease: 'power2.out',
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [animate])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex h-svh w-full items-end overflow-hidden bg-[#050505] pb-16 md:items-center md:pb-0"
    >
      <div ref={mediaRef} className="absolute inset-0 z-0">
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/80 via-black/45 to-black/20" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
        <img
          src="/studio/event-01.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 md:px-10">
        <div className="max-w-3xl">
          <p
            ref={subRef}
            className="mb-5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.35em] text-white/55"
          >
            Photography studio · Cabuyao
          </p>

          <h1
            ref={headlineRef}
            className="font-[family-name:var(--font-display)] text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] tracking-tight text-white"
          >
            <span className="block overflow-hidden">
              <span className="line block">Create visuals</span>
            </span>
            <span className="block overflow-hidden">
              <span className="line block">that captivate</span>
            </span>
            <span className="block overflow-hidden">
              <span className="line block">every audience.</span>
            </span>
          </h1>

          <div ref={ctaRef} className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#booking"
              className="inline-flex items-center bg-white px-7 py-3.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.25em] text-black transition-opacity hover:opacity-85"
            >
              Book a session
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center border border-white/35 px-7 py-3.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.25em] text-white transition-colors hover:border-white hover:bg-white/5"
            >
              View work
            </a>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-white/45 md:mt-16"
        >
          <span>Scroll down</span>
          <span className="inline-block animate-pulse">↓</span>
        </div>
      </div>
    </section>
  )
}
