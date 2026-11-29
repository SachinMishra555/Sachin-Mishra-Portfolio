import { useState, useEffect } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Work',    href: '#work' },
  { label: 'About',   href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = () => setOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 px-4 md:px-8 pt-4 pb-2 transition-all duration-300 ${
        scrolled ? 'bg-[#0E1015]/85 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1240px] mx-auto">
        <nav className="flex items-center justify-between py-2.5 border-b border-white/10">
          {/* Logo */}
          <a
            href="#top"
            className="font-heading font-bold text-[18px] md:text-[22px] text-white tracking-tight hover:opacity-80 transition-opacity"
          >
            Sachin Mishra
          </a>

          {/* Desktop links + Resume + CTA */}
          <div className="hidden md:flex items-center gap-6">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] text-white/65 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="/sachinmishra.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 text-white/85 text-[13px] font-medium hover:border-accent hover:text-accent transition-colors duration-200"
            >
              Resume
              <ArrowUpRight size={14} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-2 rounded-[10px] bg-accent text-[#141518] text-[13px] font-semibold hover:bg-accent-hover transition-colors duration-200"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {/* Mobile dropdown */}
        {open && (
          <div className="md:hidden mt-2 rounded-xl bg-[#161922] border border-white/10 overflow-hidden animate-fadeIn">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={handleLink}
                    className="block px-6 py-3.5 text-[15px] text-white/70 hover:text-white hover:bg-white/5 border-b border-white/5 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="px-6 py-3.5 border-b border-white/5">
                <a
                  href="/sachinmishra.pdf"
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleLink}
                  className="inline-flex items-center gap-1.5 text-[15px] text-white/85 hover:text-accent"
                >
                  Resume
                  <ArrowUpRight size={15} />
                </a>
              </li>
              <li className="p-4">
                <a
                  href="#contact"
                  onClick={handleLink}
                  className="flex items-center justify-center w-full py-3 rounded-[11px] bg-accent text-[#141518] text-[15px] font-semibold hover:bg-accent-hover transition-colors"
                >
                  Hire Me
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
