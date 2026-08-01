'use client'

const gallery = [
  { src: '/studio/event-01.jpg', alt: 'Birthday celebration coverage', tall: false },
  { src: '/studio/event-05.jpg', alt: 'Portrait moment', tall: true },
  { src: '/studio/event-02.jpg', alt: 'Party setup detail', tall: false },
  { src: '/studio/event-06.jpg', alt: 'Kids party photography', tall: false },
  { src: '/studio/event-07.jpg', alt: 'Event highlight', tall: false },
  { src: '/studio/event-09.jpg', alt: 'Studio style shoot', tall: false },
]

const amenities = [
  { label: 'Full lighting kits', detail: 'Softboxes, strobes & continuous lights for any look' },
  { label: 'Backdrop options', detail: 'Clean studio sets and styled party environments' },
  { label: 'Same-day highlights', detail: 'Quick selects for sharing while the party is live' },
  { label: 'Event packages', detail: 'Coverage for birthdays, portraits & celebrations' },
]

export function Studio() {
  return (
    <section id="studio" className="relative bg-[#050505] px-6 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.35em] text-white/45">
              Photo studio
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] tracking-tight text-white">
              Built for celebrations that deserve the frame.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/55 md:text-lg">
              Based in Cabuyao, JP Visuals runs a photography studio focused on
              birthdays, portraits, and events — capturing the energy of the room and the quiet
              moments in between.
            </p>

            <dl className="mt-12 space-y-6 border-t border-white/10 pt-10">
              {amenities.map((item) => (
                <div key={item.label} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-white/40">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-white/70 md:text-base">{item.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-white/40">
                  Location
                </p>
                <p className="mt-2 text-white/80">Cabuyao, Philippines</p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-white/40">
                  Bookings
                </p>
                <p className="mt-2 text-white/80">Online reservations open</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
              {gallery.map((shot, i) => (
                <figure
                  key={shot.src}
                  className={`relative overflow-hidden ${
                    i === 1 ? 'row-span-2 aspect-[3/4] md:aspect-auto' : 'aspect-[4/5]'
                  } ${i === 0 ? 'md:col-span-2 md:aspect-[16/10]' : ''}`}
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </figure>
              ))}
            </div>
            <p className="mt-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.25em] text-white/35">
              Recent coverage from{' '}
              <a
                href="https://www.facebook.com/Jumpee.Visuals"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/55 underline-offset-4 hover:text-white hover:underline"
              >
                facebook.com/Jumpee.Visuals
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
