export function BookingCTA() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[70svh] items-center justify-center overflow-hidden px-6 py-28 md:px-10"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 z-10 bg-black/70" />
        <img
          src="/studio/cover.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-20 mx-auto max-w-4xl text-center">
        <p className="mb-6 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.35em] text-white/50">
          Cabuyao · Photography Studio
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] tracking-tight text-white">
          Let&apos;s tell your story together.
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
          Birthdays, portraits, and events — book a session with JP Visuals and we&apos;ll craft
          something worth keeping.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <a
            href="#booking"
            className="inline-flex items-center bg-white px-8 py-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.25em] text-black transition-opacity hover:opacity-85"
          >
            Book your session
          </a>
          <a
            href="mailto:jpvisuals22@gmail.com"
            className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-white"
          >
            jpvisuals22@gmail.com →
          </a>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-white/15 pt-10 sm:grid-cols-3">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-white/40">
              Email
            </p>
            <p className="mt-2 text-white/80">jpvisuals22@gmail.com</p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-white/40">
              Phone
            </p>
            <p className="mt-2 text-white/80">0950 320 6368</p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-white/40">
              Studio
            </p>
            <p className="mt-2 text-white/80">Cabuyao, Philippines</p>
          </div>
        </div>
      </div>
    </section>
  )
}
