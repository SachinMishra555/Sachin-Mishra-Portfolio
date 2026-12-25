import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Download } from 'lucide-react'

function CursorTrackingAvatar() {
  const avatarRef = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let rafId = null
    const onMove = (e) => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        const el = avatarRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dx = e.clientX - cx
        const dy = e.clientY - cy
        const angle = Math.atan2(dy, dx)
        const dist = Math.min(3.2, Math.hypot(dx, dy) / 60)
        setOffset({
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
        })
      })
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={avatarRef}
      aria-hidden="true"
      title="Eyes follow your cursor"
      className="relative w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-2xl border border-white/15 bg-gradient-to-b from-[#2A2D38] to-[#14161D] shadow-[0_10px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.18)] flex items-center justify-center"
    >
      <svg viewBox="0 0 48 48" className="w-9 h-9">
        <defs>
          <radialGradient id="avatarHead" cx="38%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFE27A" />
            <stop offset="60%" stopColor="#F8CF25" />
            <stop offset="100%" stopColor="#C49A0A" />
          </radialGradient>
        </defs>
        <circle cx="24" cy="24" r="17" fill="url(#avatarHead)" />
        <ellipse cx="18" cy="14" rx="5" ry="2.2" fill="rgba(255,255,255,0.45)" transform="rotate(-18 18 14)" />
        <circle cx="18" cy="23" r="4.6" fill="#FFFFFF" />
        <circle cx={18 + offset.x} cy={23 + offset.y} r="2.2" fill="#111318" />
        <circle cx={18.8 + offset.x} cy={22.2 + offset.y} r="0.7" fill="#FFFFFF" />
        <circle cx="30" cy="23" r="4.6" fill="#FFFFFF" />
        <circle cx={30 + offset.x} cy={23 + offset.y} r="2.2" fill="#111318" />
        <circle cx={30.8 + offset.x} cy={22.2 + offset.y} r="0.7" fill="#FFFFFF" />
        <path
          d="M19 31.5 Q24 35.5 29 31.5"
          fill="none"
          stroke="#1A1305"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export default function Hero() {
  const [flipped, setFlipped] = useState(false)

  return (
    <section id="top" className="relative px-3 pb-6 pt-4">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center md:min-h-[580px] py-8 md:py-12">

          {/* ── Left copy ── */}
          <div className="order-2 md:order-1 max-w-[680px]">
            <div className="flex items-center gap-3 mb-3">
              <CursorTrackingAvatar />
              <p className="text-white/80 text-sm md:text-[18px]">
                नमस्ते! <span className="font-accent italic">Hello! Bonjour!</span>
              </p>
            </div>

            <div className="relative mb-5">
              {/* GSAP-inspired 4-petal pinwheel */}
              <svg
                viewBox="0 0 48 48"
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 right-8 md:right-12 w-9 h-9 animate-pinwheel pointer-events-none"
              >
                <defs>
                  <linearGradient id="pinwheelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE27A" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <path d="M24 4 A10 10 0 0 1 24 24 A10 10 0 0 1 24 4 Z" fill="url(#pinwheelGrad)" />
                <path d="M44 24 A10 10 0 0 1 24 24 A10 10 0 0 1 44 24 Z" fill="url(#pinwheelGrad)" opacity="0.85" />
                <path d="M24 44 A10 10 0 0 1 24 24 A10 10 0 0 1 24 44 Z" fill="url(#pinwheelGrad)" />
                <path d="M4 24 A10 10 0 0 1 24 24 A10 10 0 0 1 4 24 Z" fill="url(#pinwheelGrad)" opacity="0.85" />
              </svg>

              <h1 className="font-heading font-bold text-[34px] md:text-[54px] leading-[1.08] tracking-tight text-white">
                <span className="block mb-1">I am Sachin,</span>
                <span
                  role="button"
                  tabIndex={0}
                  onClick={() => setFlipped((f) => !f)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setFlipped((f) => !f)
                    }
                  }}
                  title="Hover or tap to flip the i"
                  className="group/headline relative inline-flex items-baseline font-accent italic text-accent text-[38px] md:text-[64px] leading-none font-bold cursor-pointer select-none focus:outline-none"
                  style={{ perspective: '600px' }}
                >
                  <span>Product Des</span>
                  <span
                    className={`animate-flip-i transition-transform duration-500 ${
                      flipped ? 'animate-flip-i-active' : ''
                    }`}
                  >
                    i
                  </span>
                  <span>gner.</span>

                  {/* Subtle 3D gold coil accent */}
                  <svg
                    viewBox="0 0 36 52"
                    aria-hidden="true"
                    className="hidden sm:inline-block ml-3 w-6 h-9 animate-coil pointer-events-none self-center"
                  >
                    <defs>
                      <linearGradient id="coilGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFE58F" />
                        <stop offset="50%" stopColor="#F8CF25" />
                        <stop offset="100%" stopColor="#B45309" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M10 6 C26 6 26 18 10 18 C26 18 26 30 10 30 C26 30 26 42 10 42"
                      fill="none"
                      stroke="url(#coilGrad)"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            <p className="text-white/75 text-[15px] md:text-[19px] leading-relaxed mb-7">
              3+ years designing AI and B2B SaaS products for teams in India and Saudi Arabia. Driving product growth at{' '}
              <span className="inline-flex align-middle mx-1 h-[28px] md:h-[34px] w-[108px] md:w-[132px] rounded-full bg-black border border-white/15 px-2 overflow-hidden">
                <img
                  src="/mu-logo.gif"
                  alt="Master’s Union"
                  className="w-full h-full object-contain"
                />
              </span>
              , where SalesCoach (Let&apos;s Dojo AI) was shortlisted at the ET AI Awards 2026.
            </p>

            {/* Interactive CTA with GSAP-inspired geometric burst */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative group/cta">
                {/* 4 Geometric flair shapes popping behind CTA on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 -left-2.5 w-3 h-3 rounded-full bg-accent/80 scale-0 group-hover/cta:scale-100 group-hover/cta:-translate-x-1 group-hover/cta:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 right-3 w-3 h-3 rotate-45 bg-white/80 scale-0 group-hover/cta:scale-100 group-hover/cta:rotate-90 group-hover/cta:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 left-6 w-2.5 h-2.5 rounded-sm bg-amber-400 scale-0 group-hover/cta:scale-100 group-hover/cta:rotate-45 group-hover/cta:translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -right-2.5 w-3 h-3 rounded-full border-2 border-accent scale-0 group-hover/cta:scale-100 group-hover/cta:translate-x-1 group-hover/cta:translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                />

                <a
                  href="#work"
                  className="relative z-10 inline-flex items-center gap-2 px-6 py-3 rounded-[11px] bg-accent text-[#141518] text-[15px] md:text-[16px] font-semibold hover:bg-accent-hover transition-all duration-200"
                >
                  <span className="group-hover/cta:-translate-x-0.5 transition-transform duration-200">
                    View Selected Work
                  </span>
                  <ArrowRight
                    size={16}
                    strokeWidth={2.2}
                    className="group-hover/cta:translate-x-1 transition-transform duration-200"
                  />
                </a>
              </div>

              <a
                href="/sachinmishra.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[11px] border border-white/20 text-white/85 text-[15px] md:text-[16px] font-medium hover:border-white/50 hover:text-white transition-colors duration-200"
              >
                <Download size={15} />
                Download CV
              </a>
            </div>
          </div>

          {/* ── Right portrait ── */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end md:pr-[44px]">
            <div className="relative w-full max-w-[220px] md:max-w-[330px]">

              {/* Stat chip — top right */}
              <div
                className="absolute -top-3 -right-[10%] md:-right-[12%] z-10 flex items-center gap-2 px-3 py-3 md:px-4 md:py-4 rounded-[12px] md:rounded-[16px] border border-white/10 backdrop-blur-md animate-floatY"
                style={{ backgroundImage: 'url(/hero-stat.png)', backgroundSize: 'cover', backgroundColor: 'rgba(26,26,26,0.92)' }}
              >
                <span className="font-medium text-[18px] md:text-[26px] text-white leading-none">12+</span>
                <span className="text-xs md:text-[13px] text-white/75 leading-snug">Live Products<br />Designed</span>
              </div>

              {/* Portrait */}
              <div className="relative aspect-[728/952] rounded-[48px] overflow-hidden transform-gpu hover:scale-[1.015] transition-transform duration-500">
                <img
                  src="/sachin-portrait.png"
                  alt="Sachin Mishra"
                  className="w-full h-full object-cover"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>

              {/* Stat chip — bottom left */}
              <div
                className="absolute -bottom-3 -left-[16%] md:-left-[28%] z-10 flex items-center gap-2 px-3 py-3 md:px-4 md:py-4 rounded-[12px] md:rounded-[16px] border border-white/10 backdrop-blur-md animate-floatY2"
                style={{ backgroundImage: 'url(/hero-stat.png)', backgroundSize: 'cover', backgroundColor: 'rgba(26,26,26,0.92)' }}
              >
                <span className="text-xs md:text-[13px] text-white/75 leading-snug">Years crafting<br />digital products</span>
                <span className="font-medium text-[18px] md:text-[26px] text-white leading-none">3+</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
