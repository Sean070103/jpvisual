'use client'

const services = [
  {
    number: '01',
    title: 'Birthday Coverage',
    description:
      'Full-party photography for kids and family celebrations — cake moments, guests, and the little details that make the day.',
  },
  {
    number: '02',
    title: 'Event Photography',
    description:
      'Documentary-style coverage for gatherings, reunions, and special occasions with a refined eye.',
  },
  {
    number: '03',
    title: 'Portrait Sessions',
    description:
      'Studio and lifestyle portraits that feel natural, polished, and true to who you are.',
  },
  {
    number: '04',
    title: 'Family Sessions',
    description:
      'Warm, candid frames of the people who matter most — at the studio or on location.',
  },
  {
    number: '05',
    title: 'Studio Shoots',
    description:
      'Controlled lighting and backdrop setups at our Cabuyao studio for clean, intentional frames.',
  },
  {
    number: '06',
    title: 'Same-Day Highlights',
    description:
      'Quick selects you can share while the party is still going — perfect for family and socials.',
  },
]

export function Services() {
  return (
    <section id="services" className="relative border-t border-white/10 bg-[#050505] px-6 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 max-w-2xl">
          <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.35em] text-white/45">
            What we create
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-tight text-white">
            Photography for every celebration.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="group bg-[#050505] p-8 transition-colors duration-500 hover:bg-[#0c0c0c] md:p-10"
            >
              <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-white/30">
                {service.number}
              </span>
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl text-white">
                {service.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/50 md:text-base">
                {service.description}
              </p>
              <div className="mt-8 h-px w-0 bg-white transition-all duration-500 group-hover:w-12" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
