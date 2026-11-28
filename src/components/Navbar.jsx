import { useState, useEffect, useRef, useCallback } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

/* Anchor links must match section ids in the page: <section id="work">, <section id="about"> */
const NAV_LINKS = [
  { label: 'Work',  href: '#work'  },
  { label: 'About', href: '#about' },
]
const RESUME_HREF = '/resume.pdf'   // put the file at public/resume.pdf
const HEADER_OFFSET = 88            // px kept clear under the sticky header when jumping to a section

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const [active, setActive]     = useState('')
  const headerRef = useRef(null)

  /* header background once the page scrolls */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* highlight the link of the section currently in view */
  useEffect(() => {
    const targets = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean)
    if (!targets.length) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(`#${e.target.id}`) }),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    targets.forEach((t) => io.observe(t))
    const clearAtTop = () => { if (window.scrollY < 200) setActive('') }
    window.addEventListener('scroll', clearAtTop, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', clearAtTop) }
  }, [])

  /* close the mobile menu on Escape or outside click */
  useEffect(() => {
    if (!open) return
    const onKey  = (e) => e.key === 'Escape' && setOpen(false)
    const onDown = (e) => { if (headerRef.current && !headerRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [open])

  /* smooth-scroll with header offset; falls back to the browser default if the target is missing */
  const go = useCallback((e, href) => {
    setOpen(false)
    if (!href.startsWith('#')) return
    const el = href === '#top' ? document.body : document.querySelector(href)
    if (!el) return
    e.preventDefault()
    const top = href === '#top' ? 0 : el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    history.replaceState(null, '', href)
  }, [])

  const linkCls = (href) =>
    `relative py-2 text-[15px] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 ${
      active === href ? 'text-white after:scale-x-100' : 'text-white/60 after:scale-x-0'
    }`

  const resumeCls =
    'group inline-flex items-center gap-1.5 rounded-pill border border-white/20 px-4 py-2 text-[15px] text-white transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.97]'

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled ? 'border-white/8 bg-[#111111]/80 backdrop-blur-md' : 'border-white/8 bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10 xl:px-20">
        <nav className="flex h-[68px] items-center justify-between md:h-[92px]" aria-label="Primary">
          <a
            href="#top"
            onClick={(e) => go(e, '#top')}
            className="font-heading text-[20px] font-bold tracking-tight text-white transition-opacity hover:opacity-80 md:text-[22px]"
          >
            Sachin Mishra
          </a>

          {/* Desktop */}
          <div className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} onClick={(e) => go(e, l.href)} className={linkCls(l.href)} aria-current={active === l.href ? 'true' : undefined}>
                {l.label}
              </a>
            ))}
            <a href={RESUME_HREF} target="_blank" rel="noopener noreferrer" className={resumeCls}>
              Resume
              <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {/* Mobile dropdown */}
        {open && (
          <div id="mobile-menu" className="mb-3 animate-fadeIn overflow-hidden rounded-xl border border-white/10 bg-elevated3 md:hidden">
            <ul className="flex flex-col">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className={`block border-b border-white/5 px-6 py-4 text-[15px] transition-colors hover:bg-white/5 hover:text-white ${active === l.href ? 'text-white' : 'text-white/60'}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="p-4">
                <a
                  href={RESUME_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-[11px] bg-accent py-3 text-[15px] font-semibold text-[#1a1305] transition-colors hover:bg-accent-hover"
                >
                  Resume <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
