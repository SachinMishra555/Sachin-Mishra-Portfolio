import { useEffect, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'

/**
 * bikiron.in-style 4-column desktop phone grid -> mobile horizontal scroll-snap carousel
 * using the real silver iPhone bezel PNG (/iphone-frame.png, 980x2000) layered over
 * the inset display, with centered captions, pagination dots, and Escape-dismissible lightbox.
 */
export default function MobileScreenGrid({
  eyebrow,
  title,
  description,
  screens = [],
}) {
  const scrollerRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [enlarged, setEnlarged] = useState(null)

  useEffect(() => {
    if (!enlarged) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setEnlarged(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [enlarged])

  const handleScroll = () => {
    const el = scrollerRef.current
    if (!el || !screens.length) return
    const slideWidth = el.scrollWidth / screens.length
    if (slideWidth <= 0) return
    const idx = Math.min(
      screens.length - 1,
      Math.max(0, Math.round(el.scrollLeft / slideWidth))
    )
    setActiveIndex(idx)
  }

  const scrollToSlide = (idx) => {
    const el = scrollerRef.current
    if (!el || !screens.length) return
    const slideWidth = el.scrollWidth / screens.length
    el.scrollTo({ left: idx * slideWidth, behavior: 'smooth' })
    setActiveIndex(idx)
  }

  return (
    <div className="space-y-6">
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

      {/* Desktop: 4-col grid | Tablet: 2-col grid | Mobile (<640px): horizontal snap carousel */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="-mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 sm:pb-0"
      >
        {screens.map((screen) => (
          <figure
            key={screen.title}
            className="shrink-0 w-[72vw] max-w-[260px] sm:w-auto sm:max-w-none snap-center group flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setEnlarged(screen)}
              aria-label={`Enlarge ${screen.title}`}
              className="relative w-full aspect-[980/2000] drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)] group-hover:-translate-y-1 transition-transform duration-200 cursor-zoom-in text-left focus:outline-none"
            >
              {/* Inset display matching bikiron.in (.display) */}
              <div
                className="absolute top-[2%] bottom-[2%] left-[4.7%] right-[4.7%] overflow-hidden bg-black"
                style={{ borderRadius: '15% / 7%' }}
              >
                {screen.video ? (
                  <video
                    src={screen.video}
                    poster={screen.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <img
                    src={screen.src}
                    alt={screen.alt || screen.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                )}

                {/* Subtle hover zoom cue */}
                <span className="pointer-events-none absolute bottom-3 right-3 z-20 w-7 h-7 rounded-full bg-black/75 border border-white/15 text-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  <Maximize2 size={12} />
                </span>
              </div>

              {/* Real silver iPhone bezel overlay */}
              <img
                src="/iphone-frame.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 w-full h-full object-contain"
              />
            </button>

            <figcaption className="mt-3 text-center">
              <span className="block text-sm font-semibold text-white leading-snug">
                {screen.title}
              </span>
              {screen.tag && (
                <time className="block text-xs font-medium text-white/45 mt-1">
                  {screen.tag}
                </time>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Mobile carousel pagination dots */}
      {screens.length > 1 && (
        <div className="flex sm:hidden items-center justify-center gap-1.5 pt-1">
          {screens.map((screen, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={screen.title}
                type="button"
                aria-label={`View ${screen.title}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => scrollToSlide(idx)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  active ? 'w-5 bg-accent' : 'w-2 bg-white/25 hover:bg-white/45'
                }`}
              />
            )
          })}
        </div>
      )}

      {/* Lightbox Modal with real iPhone frame (Escape or click outside to close) */}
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
                {enlarged.video ? (
                  <video
                    src={enlarged.video}
                    poster={enlarged.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <img
                    src={enlarged.src}
                    alt={enlarged.alt || enlarged.title}
                    className="w-full h-auto block"
                  />
                )}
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
