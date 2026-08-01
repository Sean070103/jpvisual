import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] px-6 py-14 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <h3 className="font-[family-name:var(--font-display)] text-xl tracking-[0.2em] text-white">
              JP VISUALS
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/45">
              Capturing moments. Creating memories. Preserving stories.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-white/40">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <Link href="#portfolio" className="transition-colors hover:text-white">
                  Work
                </Link>
              </li>
              <li>
                <Link href="#studio" className="transition-colors hover:text-white">
                  Studio
                </Link>
              </li>
              <li>
                <Link href="#booking" className="transition-colors hover:text-white">
                  Book
                </Link>
              </li>
              <li>
                <Link href="#contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-white/40">
              Services
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>Birthday Coverage</li>
              <li>Event Photography</li>
              <li>Portraits</li>
              <li>Studio Shoots</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-white/40">
              Connect
            </h4>
            <div className="flex flex-col gap-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-white/60">
              <a
                href="https://www.facebook.com/Jumpee.Visuals"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Facebook
              </a>
              <a
                href="mailto:jpvisuals22@gmail.com"
                className="transition-colors hover:text-white"
              >
                jpvisuals22@gmail.com
              </a>
              <a href="tel:+639503206368" className="transition-colors hover:text-white">
                0950 320 6368
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/35 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} JP Visuals. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="transition-colors hover:text-white/60">
              Privacy
            </Link>
            <Link href="#" className="transition-colors hover:text-white/60">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
