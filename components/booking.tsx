'use client'

import { FormEvent, useState } from 'react'

const services = [
  'Birthday / Kids Party',
  'Portrait Session',
  'Event Coverage',
  'Family Session',
  'Studio Shoot',
  'Other',
]

type Status = 'idle' | 'submitting' | 'success'

export function Booking() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: services[0],
    date: '',
    guests: '',
    notes: '',
  })

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    // Mock booking flow — no backend yet
    window.setTimeout(() => setStatus('success'), 900)
  }

  const reset = () => {
    setStatus('idle')
    setForm({
      name: '',
      email: '',
      phone: '',
      service: services[0],
      date: '',
      guests: '',
      notes: '',
    })
  }

  return (
    <section id="booking" className="relative border-t border-white/10 bg-[#050505] px-6 py-28 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.35em] text-white/45">
            Book a session
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] tracking-tight text-white">
            Reserve your date.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/55">
            Fill out the mock booking form and we&apos;ll follow up to confirm availability,
            package details, and creative direction for your shoot.
          </p>

          <div className="mt-12 space-y-6 border-t border-white/10 pt-10">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-white/40">
                Email
              </p>
              <a
                href="mailto:jpvisuals22@gmail.com"
                className="mt-2 block text-white/80 transition-colors hover:text-white"
              >
                jpvisuals22@gmail.com
              </a>
            </div>
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-white/40">
                Phone / Viber
              </p>
              <a
                href="tel:+639503206368"
                className="mt-2 block text-white/80 transition-colors hover:text-white"
              >
                0950 320 6368
              </a>
            </div>
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-white/40">
                Studio
              </p>
              <p className="mt-2 text-white/80">Cabuyao, Philippines</p>
            </div>
            <a
              href="https://www.facebook.com/Jumpee.Visuals"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.25em] text-white/55 transition-colors hover:text-white"
            >
              Message on Facebook →
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          {status === 'success' ? (
            <div className="flex min-h-[28rem] flex-col justify-center border border-white/15 bg-[#0a0a0a] p-8 md:p-12">
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.3em] text-white/45">
                Request received
              </p>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl text-white md:text-4xl">
                Thanks, {form.name || 'there'}.
              </h3>
              <p className="mt-4 max-w-md text-white/55">
                This is a mock confirmation. In production, your booking details would be sent to
                JP Visuals for scheduling. We&apos;ll reach out within 24 hours.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-10 inline-flex w-fit bg-white px-7 py-3.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.25em] text-black transition-opacity hover:opacity-85"
              >
                Book another date
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="border border-white/15 bg-[#0a0a0a] p-6 md:p-10"
              noValidate
            >
              <div className="mb-8 flex items-center justify-between gap-4 border-b border-white/10 pb-6">
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-white/45">
                  Booking mockup
                </p>
                <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-white/30">
                  Demo only
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block sm:col-span-1">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.25em] text-white/40">
                    Full name
                  </span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-2 w-full border border-white/15 bg-transparent px-4 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/40"
                    placeholder="Your name"
                  />
                </label>

                <label className="block">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.25em] text-white/40">
                    Email
                  </span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-2 w-full border border-white/15 bg-transparent px-4 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/40"
                    placeholder="you@email.com"
                  />
                </label>

                <label className="block">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.25em] text-white/40">
                    Phone
                  </span>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-2 w-full border border-white/15 bg-transparent px-4 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/40"
                    placeholder="09xx xxx xxxx"
                  />
                </label>

                <label className="block">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.25em] text-white/40">
                    Service
                  </span>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="mt-2 w-full appearance-none border border-white/15 bg-transparent px-4 py-3 text-white outline-none transition-colors focus:border-white/40"
                  >
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-[#0a0a0a]">
                        {s}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.25em] text-white/40">
                    Preferred date
                  </span>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="mt-2 w-full border border-white/15 bg-transparent px-4 py-3 text-white outline-none transition-colors focus:border-white/40 [color-scheme:dark]"
                  />
                </label>

                <label className="block">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.25em] text-white/40">
                    Guest count
                  </span>
                  <input
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="mt-2 w-full border border-white/15 bg-transparent px-4 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/40"
                    placeholder="Approx. guests"
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.25em] text-white/40">
                    Notes
                  </span>
                  <textarea
                    rows={4}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="mt-2 w-full resize-y border border-white/15 bg-transparent px-4 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/40"
                    placeholder="Venue, theme, package preference…"
                  />
                </label>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-white/30">
                  No payment collected in this demo
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center bg-white px-8 py-3.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.25em] text-black transition-opacity hover:opacity-85 disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending…' : 'Submit booking'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
