'use client'

import { useState } from 'react'

const portfolioItems = [
  {
    image: '/studio/event-01.jpg',
    title: "Ada's 3rd Birthday",
    category: 'Birthday',
    year: '2025',
  },
  {
    image: '/studio/event-02.jpg',
    title: 'Celebration Highlights',
    category: 'Events',
    year: '2025',
  },
  {
    image: '/studio/event-05.jpg',
    title: 'Portrait Moments',
    category: 'Portraits',
    year: '2025',
  },
  {
    image: '/studio/event-06.jpg',
    title: "Grae's 7th Birthday",
    category: 'Birthday',
    year: '2025',
  },
  {
    image: '/studio/event-09.jpg',
    title: "Andreo's 7th Birthday",
    category: 'Birthday',
    year: '2025',
  },
  {
    image: '/studio/event-11.jpg',
    title: 'Party Coverage',
    category: 'Events',
    year: '2025',
  },
]

const categories = ['All', 'Birthday', 'Events', 'Portraits']

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredItems =
    activeCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory)

  return (
    <section id="portfolio" className="relative bg-[#050505] px-6 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.35em] text-white/45">
            Selected work
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-tight text-white">
            Moments captured. Stories preserved.
          </h2>
        </div>

        <div className="mb-14 flex flex-wrap gap-x-8 gap-y-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.28em] transition-colors ${
                activeCategory === category
                  ? 'text-white'
                  : 'text-white/35 hover:text-white/70'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={`${item.title}-${item.year}`}
              className="group relative cursor-pointer overflow-hidden"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-white/55">
                    {item.category} · {item.year}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
