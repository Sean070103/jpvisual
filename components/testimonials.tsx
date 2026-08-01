'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Bride',
    testimonial:
      'JP Visuals captured our wedding day perfectly. The attention to detail and artistic vision resulted in photos we will treasure forever.',
  },
  {
    name: 'Michael Chen',
    role: 'Groom',
    testimonial:
      'Professional, creative, and incredibly easy to work with. They made us feel comfortable and delivered stunning results.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Event Organizer',
    testimonial:
      'We hired JP Visuals for multiple corporate events. Their team consistently delivers exceptional quality.',
  },
  {
    name: 'David Kim',
    role: 'Business Owner',
    testimonial:
      'The commercial photography was exactly what we needed. The images perfectly captured the essence of our brand.',
  },
]

export function Testimonials() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -380 : 380,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#050505] px-6 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.35em] text-white/45">
              Testimonials
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] tracking-tight text-white">
              Voices from the frame.
            </h2>
          </div>

          <div className="hidden gap-3 md:flex">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-white/50"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-white/50"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((item) => (
            <blockquote
              key={item.name}
              className="w-[min(100%,22rem)] shrink-0 border-t border-white/20 pt-8"
            >
              <p className="text-lg leading-relaxed text-white/75">&ldquo;{item.testimonial}&rdquo;</p>
              <footer className="mt-8">
                <cite className="not-italic font-[family-name:var(--font-display)] text-lg text-white">
                  {item.name}
                </cite>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.25em] text-white/40">
                  {item.role}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
