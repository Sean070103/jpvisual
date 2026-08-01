'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface StatProps {
  end: number
  label: string
  suffix?: string
}

function AnimatedCounter({ end, label, suffix = '' }: StatProps) {
  const counterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!counterRef.current) return

    const counter = { value: 0 }

    gsap.to(counter, {
      value: end,
      duration: 2.2,
      ease: 'power2.out',
      snap: { value: 1 },
      scrollTrigger: {
        trigger: counterRef.current,
        start: 'top 80%',
        once: true,
      },
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = `${Math.floor(counter.value)}${suffix}`
        }
      },
    })
  }, [end, suffix])

  return (
    <div>
      <div
        ref={counterRef}
        className="font-[family-name:var(--font-display)] text-5xl text-white md:text-6xl"
      >
        0{suffix}
      </div>
      <p className="mt-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.25em] text-white/45">
        {label}
      </p>
    </div>
  )
}

export function Statistics() {
  return (
    <section className="relative border-y border-white/10 bg-[#050505] px-6 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-12 lg:grid-cols-4">
        <AnimatedCounter end={500} label="Sessions" suffix="+" />
        <AnimatedCounter end={1000} label="Memories" suffix="+" />
        <AnimatedCounter end={5} label="Years" suffix="+" />
        <AnimatedCounter end={98} label="Satisfaction" suffix="%" />
      </div>
    </section>
  )
}
