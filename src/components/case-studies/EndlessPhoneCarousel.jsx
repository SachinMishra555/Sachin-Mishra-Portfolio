import { useEffect, useState } from 'react'
import { Maximize2, X } from 'lucide-react'

/**
 * Box-free Dribbble #25938454-inspired Endless Phone Carousel:
 * - Sits directly on the page background (no outer box, header bar, or bordered footer)
 * - Centered active phone in real /iphone-frame.png (980x2000) with scaled side phones
 * - After-delay auto-advance (pauses on hover, lightbox, or prefers-reduced-motion)
 * - Clean borderless 4-column captions directly underneath (matching MobileScreenGrid)
 */
export default function EndlessPhoneCarousel({
  eyebrow,
  title,
  description,
  screens = [],
}) {
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [enlarged, setEnlarged] = useState(null)

  const count = screens.length

  useEffect(() => {
    if (count <= 1 || hovered || enlarged) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % count)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [count, hovered, enlarged])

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
    <div
      className="space-y-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {(eyebrow || title || description) && (
        <div className="space-y-2">
          {eyebrow && (
            <p className="text-xs font-medium text-white/45">{eyebrow}</p>
          )}
          {title && (
            <h3 className="font-heading font-bold text-xl md:text-2xl text-white">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-sm text-white/70 max-w-[65ch] leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Box-free Endless 3-slot stage directly on page canvas */}
      <div className="relative overflow-hidden py-2">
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
                  className={`absolute top-[2%] bottom-[2%] left-[4.7%] right-[4.7%] overflow-hidden ${
                    screen.topSafeArea ? 'bg-white pt-[11%]' : 'bg-black'
                  }`}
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

      {/* Clean borderless 4-column captions directly below */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        {screens.map((screen, idx) => {
          const isActive = idx === active
          return (
            <button
              key={screen.title}
              type="button"
              onClick={() => setActive(idx)}
              className="group py-1 text-center cursor-pointer focus:outline-none"
            >
              <span
                className={`block text-sm font-semibold leading-snug transition-colors duration-150 ${
                  isActive ? 'text-accent' : 'text-white/85 group-hover:text-white'
                }`}
              >
                {screen.title}
              </span>
              {screen.tag && (
                <span className="block text-xs font-medium text-white/45 mt-1">
                  {screen.tag}
                </span>
              )}
            </button>
          )
        })}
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
                className={`absolute top-[2%] bottom-[2%] left-[4.7%] right-[4.7%] overflow-y-auto overflow-x-hidden no-scrollbar ${
                  enlarged.topSafeArea ? 'bg-white pt-[11%]' : 'bg-black'
                }`}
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
