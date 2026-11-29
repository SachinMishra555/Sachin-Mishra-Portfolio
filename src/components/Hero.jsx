import { useState } from 'react'
import { ArrowDown, ArrowRight, Award } from 'lucide-react'

function ToolBadges({ assembled }) {
  const ease = 'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'

  return (
    <>
      {/* Top-Left: Figma (5 scattered pieces -> assembled mark) */}
      <div
        className={`absolute -top-6 -left-6 md:-top-8 md:-left-10 z-20 w-16 h-20 md:w-20 md:h-24 pointer-events-none select-none ${ease}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 80 100" className="w-full h-full overflow-visible">
          {/* Dashed wireframe guide visible when scattered */}
          <rect
            x="22"
            y="14"
            width="36"
            height="68"
            rx="8"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            className={`${ease} ${assembled ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}
          />
          {/* Top-left coral */}
          <path
            d="M30 18 C23 18 18 23 18 29 C18 35 23 40 30 40 H40 V18 Z"
            fill="#F24E1E"
            className={ease}
            style={{
              transform: assembled ? 'translate(0px, 0px) rotate(0deg)' : 'translate(-12px, -6px) rotate(-14deg)',
              transformOrigin: '30px 29px',
            }}
          />
          {/* Top-right salmon */}
          <path
            d="M40 18 H50 C57 18 62 23 62 29 C62 35 57 40 50 40 H40 Z"
            fill="#FF7262"
            className={ease}
            style={{
              transform: assembled ? 'translate(0px, 0px) rotate(0deg)' : 'translate(10px, -10px) rotate(12deg)',
              transformOrigin: '50px 29px',
            }}
          />
          {/* Mid-left purple */}
          <path
            d="M30 40 C23 40 18 45 18 51 C18 57 23 62 30 62 H40 V40 Z"
            fill="#A259FF"
            className={ease}
            style={{
              transform: assembled ? 'translate(0px, 0px) rotate(0deg)' : 'translate(-14px, 4px) rotate(-8deg)',
              transformOrigin: '30px 51px',
            }}
          />
          {/* Mid-right blue circle */}
          <circle
            cx="51"
            cy="51"
            r="11"
            fill="#1ABCFE"
            className={ease}
            style={{
              transform: assembled ? 'translate(0px, 0px)' : 'translate(12px, 2px)',
            }}
          />
          {/* Bottom-left green */}
          <path
            d="M30 62 C23 62 18 67 18 73 C18 79 23 84 30 84 C36 84 40 79 40 73 V62 Z"
            fill="#0ACF83"
            className={ease}
            style={{
              transform: assembled ? 'translate(0px, 0px) rotate(0deg)' : 'translate(-6px, 14px) rotate(10deg)',
              transformOrigin: '30px 73px',
            }}
          />
        </svg>
      </div>

      {/* Top-Right: Claude starburst */}
      <div
        className={`absolute -top-7 -right-6 md:-top-8 md:-right-8 z-20 w-16 h-16 md:w-20 md:h-20 pointer-events-none select-none ${ease}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 80 80" className="w-full h-full overflow-visible">
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = idx * 30
            const scatteredOffset = idx % 2 === 0 ? -5 : 5
            return (
              <rect
                key={angle}
                x="38"
                y="12"
                width="4"
                height="20"
                rx="2"
                fill="#D97757"
                className={ease}
                style={{
                  transformOrigin: '40px 40px',
                  transform: assembled
                    ? `rotate(${angle}deg) translateY(0px)`
                    : `rotate(${angle + scatteredOffset * 1.8}deg) translateY(${scatteredOffset}px)`,
                }}
              />
            )
          })}
        </svg>
      </div>

      {/* Bottom-Left: Framer (3 geometric slices) */}
      <div
        className={`absolute -bottom-5 -left-6 md:-bottom-7 md:-left-8 z-20 w-14 h-16 md:w-16 md:h-20 pointer-events-none select-none ${ease}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 80" className="w-full h-full overflow-visible">
          <rect
            x="16"
            y="14"
            width="32"
            height="50"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            className={`${ease} ${assembled ? 'opacity-0' : 'opacity-100'}`}
          />
          <polygon
            points="16,14 48,14 48,31 32,31"
            fill="#FFFFFF"
            className={ease}
            style={{
              transform: assembled ? 'translate(0px, 0px) rotate(0deg)' : 'translate(-8px, -8px) rotate(-10deg)',
              transformOrigin: '32px 22px',
            }}
          />
          <polygon
            points="16,31 32,31 48,48 16,48"
            fill="#E5E7EB"
            className={ease}
            style={{
              transform: assembled ? 'translate(0px, 0px) rotate(0deg)' : 'translate(6px, 0px) rotate(6deg)',
              transformOrigin: '32px 40px',
            }}
          />
          <polygon
            points="16,48 32,48 32,65"
            fill="#D1D5DB"
            className={ease}
            style={{
              transform: assembled ? 'translate(0px, 0px) rotate(0deg)' : 'translate(-8px, 10px) rotate(-12deg)',
              transformOrigin: '24px 56px',
            }}
          />
        </svg>
      </div>

      {/* Bottom-Right: ChatGPT / OpenAI knot */}
      <div
        className={`absolute -bottom-6 -right-6 md:-bottom-7 md:-right-8 z-20 w-16 h-16 md:w-20 md:h-20 pointer-events-none select-none ${ease}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 80 80" className="w-full h-full overflow-visible">
          {Array.from({ length: 6 }).map((_, idx) => {
            const angle = idx * 60
            return (
              <path
                key={angle}
                d="M40 16 C48 16 53 21 53 29 V41 H40 C34 41 30 37 30 31 C30 23 34 16 40 16 Z"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinejoin="round"
                className={ease}
                style={{
                  transformOrigin: '40px 40px',
                  transform: assembled
                    ? `rotate(${angle}deg) translateY(0px)`
                    : `rotate(${angle + (idx % 2 === 0 ? 10 : -10)}deg) translateY(-7px)`,
                }}
              />
            )
          })}
        </svg>
      </div>
    </>
  )
}

export default function Hero({ onOpenCaseStudy }) {
  const [assembled, setAssembled] = useState(false)

  return (
    <section id="top" className="relative px-4 md:px-8 pt-6 pb-8 md:pt-10 md:pb-12">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-10 items-center py-4 md:py-10">
          {/* ── Left Copy ── */}
          <div className="order-2 md:order-1 max-w-[650px]">
            <div className="inline-flex flex-wrap items-center gap-2 mb-5">
              <span className="inline-flex items-center gap-2 text-[11px] md:text-[12px] uppercase tracking-[0.2em] text-white/65 font-medium">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Product Designer · AI &amp; SaaS
              </span>
              {onOpenCaseStudy && (
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy('/work/salescoach')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/15 border border-accent/40 text-accent text-[11px] font-medium hover:bg-accent/25 transition-colors cursor-pointer"
                >
                  <Award size={12} />
                  ET AI Awards &apos;26 Shortlisted
                </button>
              )}
            </div>

            <h1 className="font-heading font-bold text-[34px] sm:text-[42px] md:text-[56px] leading-[1.1] tracking-tight text-white mb-5">
              I turn scattered pieces into products that{' '}
              <span className="font-accent italic text-accent font-bold">
                make sense.
              </span>
            </h1>

            <p className="text-white/65 text-[15px] md:text-[18px] leading-relaxed mb-8 max-w-[560px]">
              I design AI and SaaS products at{' '}
              <span className="text-white font-medium">Master&apos;s Union</span>
              —from 4-panel enterprise AI platforms to mobile checkout and logistics systems that people can actually trust and use.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[12px] bg-accent text-[#141518] text-[15px] md:text-[16px] font-semibold hover:bg-accent-hover hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(248,207,37,0.2)] transition-all duration-200"
              >
                Explore My Work
                <ArrowRight size={16} strokeWidth={2.2} />
              </a>

              <a
                href="#about"
                className="text-[15px] md:text-[16px] text-white/80 hover:text-accent underline underline-offset-4 decoration-white/30 hover:decoration-accent transition-colors"
              >
                About me
              </a>
            </div>
          </div>

          {/* ── Right Interactive Portrait Frame ── */}
          <div className="order-1 md:order-2 flex flex-col items-center justify-center pt-4 md:pt-0">
            <div
              role="button"
              tabIndex={0}
              aria-label="Interactive portrait — hover or click to assemble AI and design tools"
              onMouseEnter={() => setAssembled(true)}
              onMouseLeave={() => setAssembled(false)}
              onClick={() => setAssembled((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setAssembled((prev) => !prev)
                }
              }}
              className="relative w-full max-w-[260px] sm:max-w-[300px] md:max-w-[330px] cursor-pointer focus:outline-none group"
            >
              {/* Top-left Figma layer tag */}
              <span className="absolute -top-6 left-0 px-2.5 py-0.5 rounded-t-[6px] bg-accent text-[#141518] font-mono text-[11px] font-semibold tracking-tight z-10">
                sachin&apos;s-portrait
              </span>

              {/* Selection bounding box + 4 corner handles */}
              <div
                className={`relative aspect-[4/4.6] border transition-colors duration-300 ${
                  assembled ? 'border-accent' : 'border-accent/70'
                }`}
              >
                <span className="absolute -top-1 -left-1 w-2 h-2 bg-[#111318] border border-accent z-10" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#111318] border border-accent z-10" />
                <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#111318] border border-accent z-10" />
                <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#111318] border border-accent z-10" />

                <div className="w-full h-full overflow-hidden bg-[#181B22]">
                  <img
                    src="/sachin-portrait.png"
                    alt="Sachin Mishra"
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      assembled ? 'scale-[1.03]' : 'scale-100'
                    }`}
                    fetchpriority="high"
                    decoding="async"
                  />
                </div>
              </div>

              {/* 4 Corner Tool Logos (Figma, Claude, Framer, ChatGPT) */}
              <ToolBadges assembled={assembled} />
            </div>

            <p className="mt-7 font-mono text-[12px] tracking-wide text-white/45 select-none transition-colors duration-300">
              {assembled ? '( assembled ✓ )' : '( hover or tap to assemble )'}
            </p>
          </div>
        </div>

        {/* ── Bottom Stats & Scroll Cue ── */}
        <div className="mt-6 md:mt-10 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-8 md:gap-12">
            <div className="flex items-center gap-3">
              <span className="font-heading font-bold text-[24px] md:text-[30px] text-white leading-none">
                12+
              </span>
              <span className="text-[11px] md:text-[12px] text-white/50 leading-tight">
                Live products
                <br />
                designed
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-heading font-bold text-[24px] md:text-[30px] text-white leading-none">
                3+
              </span>
              <span className="text-[11px] md:text-[12px] text-white/50 leading-tight">
                Years crafting
                <br />
                digital products
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <span className="font-heading font-bold text-[20px] md:text-[24px] text-accent leading-none">
                ET AI &apos;26
              </span>
              <span className="text-[11px] md:text-[12px] text-white/50 leading-tight">
                Shortlisted for
                <br />
                SalesCoach AI
              </span>
            </div>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-white/50 hover:text-accent transition-colors"
          >
            <span>Scroll</span>
            <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center">
              <ArrowDown size={13} />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
