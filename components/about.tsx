'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 500, suffix: '+', label: 'Sessions completed' },
  { value: 1000, suffix: '+', label: 'Memories captured' },
  { value: 5, suffix: '+', label: 'Years crafting stories' },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = sectionRef.current?.querySelectorAll('[data-count]')
      counters?.forEach((el) => {
        const end = Number(el.getAttribute('data-count') || 0)
        const suffix = el.getAttribute('data-suffix') || ''
        const obj = { value: 0 }

        gsap.to(obj, {
          value: end,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.floor(obj.value)}${suffix}`
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[#050505] px-6 py-28 md:px-10"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src="/studio/event-05.jpg"
              alt="JP Visuals studio work"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          <p className="mt-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-white/40">
            Cabuyao studio — celebrations in frame
          </p>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.35em] text-white/45">
            About us
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] tracking-tight text-white">
            Storytelling at the heart of every frame.
          </h2>

          <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p
                  data-count={stat.value}
                  data-suffix={stat.suffix}
                  className="font-[family-name:var(--font-display)] text-4xl text-white md:text-5xl"
                >
                  0{stat.suffix}
                </p>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-white/45">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
            JP Visuals was founded on a simple belief: every moment deserves to be preserved
            beautifully. We combine technical craft with artistic vision to create photographs
            that don&apos;t just document events — they tell stories treasured for
            generations.
          </p>

          <a
            href="#booking"
            className="mt-10 inline-flex w-fit items-center bg-white px-7 py-3.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.25em] text-black transition-opacity hover:opacity-85"
          >
            Book a session
          </a>
        </div>
      </div>
    </section>
  )
}
