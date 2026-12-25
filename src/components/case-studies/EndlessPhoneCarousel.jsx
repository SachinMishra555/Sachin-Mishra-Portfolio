import { useEffect, useState } from 'react'
import { Maximize2, Pause, Play, X } from 'lucide-react'

/**
 * Dribbble #25938454-inspired Endless Phone Carousel:
 * - Centered active phone in real /iphone-frame.png (980x2000) with scaled/dimmed side phones
 * - After-delay auto-advance (pauses on hover, manual pause, or prefers-reduced-motion)
 * - 4-column interactive caption strip below matching the active screen
 */
export default function EndlessPhoneCarousel({
  label = 'Checkout interaction preview',
  screens = [],
}) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [enlarged, setEnlarged] = useState(null)

  const count = screens.length

  useEffect(() => {
    if (count <= 1 || paused || hovered || enlarged) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % count)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [count, paused, hovered, enlarged])

  useEffect(() => {
    if (!enlarged) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setEnlarged(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [enlarged])

  if (!count) return null

  const getOffset = (idx) => {
    let diff = idx - active
    if (diff > count / 2) diff -= count
    if (diff < -count / 2) diff += count
    return diff
  }

  return (
    <div className="space-y-4">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="rounded-[20px] border border-white/10 bg-[#14161D] overflow-hidden"
      >
        {/* Top bar */}
        <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-xs text-white/55">
          <span>{label}</span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 text-white/75 hover:text-white cursor-pointer"
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
            {paused ? 'Play loop' : 'Pause loop'}
          </button>
        </div>

        {/* Endless 3-slot coverflow stage */}
        <div className="relative overflow-hidden bg-[radial-gradient(circle_at_50%_35%,rgba(248,207,37,0.08),rgba(11,12,16,0.96)_70%)] py-7 md:py-10 px-4">
          <div className="relative mx-auto h-[370px] sm:h-[420px] md:h-[460px] max-w-[680px] flex items-center justify-center">
            {screens.map((screen, idx) => {
              const offset = getOffset(idx)
              const isCenter = offset === 0
              const isLeft = offset === -1
              const isRight = offset === 1
              const isVisible = isCenter || isLeft || isRight

              let positionClass = 'opacity-0 scale-75 pointer-events-none translate-x-0 z-0'
              if (isCenter) {
                positionClass =
                  'opacity-100 scale-100 translate-x-0 z-20 cursor-zoom-in drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]'
              } else if (isLeft) {
                positionClass =
                  'opacity-100 scale-[0.88] -translate-x-[108%] sm:-translate-x-[112%] z-10 cursor-pointer drop-shadow-[0_12px_20px_rgba(0,0,0,0.35)] hover:scale-[0.91]'
              } else if (isRight) {
                positionClass =
                  'opacity-100 scale-[0.88] translate-x-[108%] sm:translate-x-[112%] z-10 cursor-pointer drop-shadow-[0_12px_20px_rgba(0,0,0,0.35)] hover:scale-[0.91]'
              }

              return (
                <button
                  key={screen.title}
                  type="button"
                  aria-label={isCenter ? `Enlarge ${screen.title}` : `Show ${screen.title}`}
                  aria-hidden={!isVisible}
                  tabIndex={isVisible ? 0 : -1}
                  onClick={() => {
                    if (isCenter) {
                      setEnlarged(screen)
                    } else {
                      setActive(idx)
                    }
                  }}
                  className={`group absolute w-[178px] sm:w-[202px] md:w-[222px] aspect-[980/2000] transition-all duration-[580ms] ease-[cubic-bezier(0.32,0.72,0,1)] focus:outline-none ${positionClass}`}
                >
                  <div
                    className="absolute top-[2%] bottom-[2%] left-[4.7%] right-[4.7%] overflow-hidden bg-black shadow-[0_20px_44px_rgba(0,0,0,0.6)]"
                    style={{ borderRadius: '15% / 7%' }}
                  >
                    <img
                      src={screen.src}
                      alt={screen.alt || screen.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                    {isCenter && (
                      <span className="pointer-events-none absolute bottom-3 right-3 z-20 w-7 h-7 rounded-full bg-black/75 border border-white/15 text-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        <Maximize2 size={12} />
                      </span>
                    )}
                  </div>

                  <img
                    src="/iphone-frame.png"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 w-full h-full object-contain"
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* 4-column interactive caption strip below */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/10 bg-[#0E1015]">
          {screens.map((screen, idx) => {
            const isActive = idx === active
            return (
              <button
                key={screen.title}
                type="button"
                onClick={() => setActive(idx)}
                className={`relative px-3 py-3.5 text-center transition-colors duration-150 cursor-pointer border-b md:border-b-0 md:border-r last:border-r-0 border-white/[0.06] ${
                  isActive ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-accent"
                  />
                )}
                <span
                  className={`block text-xs sm:text-sm font-semibold leading-snug ${
                    isActive ? 'text-accent' : 'text-white/80'
                  }`}
                >
                  {screen.title}
                </span>
                {screen.tag && (
                  <span className="block text-[11px] sm:text-xs text-white/45 mt-0.5">
                    {screen.tag}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Lightbox Modal with real iPhone frame & full vertical scroll */}
      {enlarged && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlarged.title}
          onClick={() => setEnlarged(null)}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm p-4 md:p-8 flex flex-col items-center justify-center cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[340px] cursor-default"
          >
            <button
              type="button"
              onClick={() => setEnlarged(null)}
              aria-label="Close enlarged screen"
              className="absolute -top-2 -right-2 z-30 w-9 h-9 rounded-full bg-[#16181F] border border-white/20 text-white flex items-center justify-center hover:border-accent hover:text-accent cursor-pointer shadow-lg"
            >
              <X size={16} />
            </button>

            <div className="relative w-full aspect-[980/2000] drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]">
              <div
                className="absolute top-[2%] bottom-[2%] left-[4.7%] right-[4.7%] overflow-y-auto overflow-x-hidden bg-black no-scrollbar"
                style={{ borderRadius: '15% / 7%' }}
              >
                <img
                  src={enlarged.src}
                  alt={enlarged.alt || enlarged.title}
                  className="w-full h-auto block"
                />
              </div>

              <img
                src="/iphone-frame.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 w-full h-full object-contain"
              />
            </div>

            <div className="pt-3 text-center">
              <p className="text-sm font-semibold text-white">{enlarged.title}</p>
              {enlarged.tag && (
                <p className="text-xs text-white/50 mt-0.5">{enlarged.tag}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
