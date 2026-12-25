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
              {/* GSAP-inspired 4-petal pinwheel + sparkle star */}
              <svg
                viewBox="0 0 48 48"
                aria-hidden="true"
                className="hidden sm:block absolute -top-6 right-10 md:right-16 w-9 h-9 animate-pinwheel pointer-events-none"
              >
                <defs>
                  <linearGradient id="pinwheelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE27A" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <path d="M24 3 C30 3 30 24 24 24 C18 24 18 3 24 3 Z" fill="url(#pinwheelGrad)" />
                <path d="M45 24 C45 30 24 30 24 24 C24 18 45 18 45 24 Z" fill="url(#pinwheelGrad)" opacity="0.85" />
                <path d="M24 45 C18 45 18 24 24 24 C30 24 30 45 24 45 Z" fill="url(#pinwheelGrad)" />
                <path d="M3 24 C3 18 24 18 24 24 C24 30 3 30 3 24 Z" fill="url(#pinwheelGrad)" opacity="0.85" />
              </svg>

              <svg
                viewBox="0 0 32 32"
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 left-[210px] md:left-[335px] w-5 h-5 text-accent/90 animate-pulse pointer-events-none"
              >
                <path
                  d="M16 1 L19.2 12.8 L31 16 L19.2 19.2 L16 31 L12.8 19.2 L1 16 L12.8 12.8 Z"
                  fill="currentColor"
                />
              </svg>

              <h1 className="font-heading font-bold text-[34px] md:text-[54px] leading-[1.08] tracking-tight text-white">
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
                  className="group/headline inline-flex items-baseline mb-1 cursor-pointer select-none focus:outline-none"
                >
                  <span>I am Sach</span>
                  <span
                    className="relative inline-block px-[0.02em]"
                    style={{ perspective: '750px' }}
                  >
                    <span
                      className={`animate-flip-i transition-transform duration-500 text-accent ${
                        flipped ? 'animate-flip-i-active' : ''
                      }`}
                    >
                      i
                    </span>
                  </span>
                  <span>n,</span>
                </span>

                <span className="flex items-baseline flex-wrap font-accent italic text-accent text-[38px] md:text-[64px] leading-none font-bold">
                  <span>Product Designer.</span>

                  {/* 3D-shaded gold coil accent */}
                  <svg
                    viewBox="0 0 40 56"
                    aria-hidden="true"
                    className="hidden sm:inline-block ml-3 w-7 h-10 animate-coil pointer-events-none self-center"
                  >
                    <defs>
                      <linearGradient id="coilGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF3B0" />
                        <stop offset="45%" stopColor="#F8CF25" />
                        <stop offset="100%" stopColor="#92400E" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M12 7 C30 7 30 19 12 19 C30 19 30 31 12 31 C30 31 30 43 12 43"
                      fill="none"
                      stroke="rgba(0,0,0,0.45)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      transform="translate(1.5, 2)"
                    />
                    <path
                      d="M12 7 C30 7 30 19 12 19 C30 19 30 31 12 31 C30 31 30 43 12 43"
                      fill="none"
                      stroke="url(#coilGrad)"
                      strokeWidth="5.5"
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

            {/* Interactive CTA with GSAP-style SVG flair burst & word parting */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative group/cta">
                {/* 1. Circles SVG flair */}
                <svg
                  viewBox="0 0 28 28"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 left-2 w-6 h-6 opacity-0 scale-0 group-hover/cta:opacity-100 group-hover/cta:scale-100 group-hover/cta:-translate-x-2 group-hover/cta:-translate-y-2 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                >
                  <circle cx="10" cy="18" r="6" fill="#F8CF25" />
                  <circle cx="20" cy="9" r="4" fill="#FFFCE1" />
                </svg>

                {/* 2. Windmill SVG flair */}
                <svg
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 left-[44%] w-8 h-8 opacity-0 scale-0 group-hover/cta:opacity-100 group-hover/cta:scale-100 group-hover/cta:-translate-y-2.5 group-hover/cta:rotate-45 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                >
                  <path d="M16 2 C20 2 20 16 16 16 C12 16 12 2 16 2 Z" fill="#FFE27A" />
                  <path d="M30 16 C30 20 16 20 16 16 C16 12 30 12 30 16 Z" fill="#F59E0B" />
                  <path d="M16 30 C12 30 12 16 16 16 C20 16 20 30 16 30 Z" fill="#FFE27A" />
                  <path d="M2 16 C2 12 16 12 16 16 C16 20 2 20 2 16 Z" fill="#F59E0B" />
                </svg>

                {/* 3. Rounded Square SVG flair */}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 left-8 w-4 h-4 opacity-0 scale-0 group-hover/cta:opacity-100 group-hover/cta:scale-100 group-hover/cta:translate-y-1.5 group-hover/cta:rotate-45 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                >
                  <rect x="4" y="4" width="16" height="16" rx="4" fill="#FFFCE1" />
                </svg>

                {/* 4. Starburst SVG flair */}
                <svg
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3.5 -right-2.5 w-6 h-6 opacity-0 scale-0 group-hover/cta:opacity-100 group-hover/cta:scale-100 group-hover/cta:translate-x-2 group-hover/cta:-translate-y-1.5 group-hover/cta:-rotate-12 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                >
                  <path
                    d="M16 1 L19.5 11.5 L30.5 11.5 L21.5 18 L25 29 L16 22.5 L7 29 L10.5 18 L1.5 11.5 L12.5 11.5 Z"
                    fill="#F8CF25"
                  />
                </svg>

                <a
                  href="#work"
                  className="relative z-10 inline-flex items-center gap-1.5 px-6 py-3 rounded-[11px] bg-accent text-[#141518] text-[15px] md:text-[16px] font-semibold hover:bg-accent-hover transition-colors duration-200"
                >
                  <span className="inline-block group-hover/cta:-translate-x-1 transition-transform duration-200">
                    View Selected
                  </span>
                  <span className="inline-flex items-center gap-2 group-hover/cta:translate-x-1 transition-transform duration-200">
                    <span>Work</span>
                    <ArrowRight size={16} strokeWidth={2.2} />
                  </span>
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
