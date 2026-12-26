import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'

/**
 * bikiron.in-style phone showcase supporting:
 * - layout="grid" (4-col desktop grid -> mobile horizontal snap carousel)
 * - layout="carousel" (single-line horizontal carousel across all screens with Prev/Next + dots)
 * - bottomSheet screens anchored at the bottom over a dimmed backdrop screen
 */
export default function MobileScreenGrid({
  eyebrow,
  title,
  description,
  screens = [],
  layout = 'grid',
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
    const clamped = Math.min(screens.length - 1, Math.max(0, idx))
    const slideWidth = el.scrollWidth / screens.length
    el.scrollTo({ left: clamped * slideWidth, behavior: 'smooth' })
    setActiveIndex(clamped)
  }

  const isCarousel = layout === 'carousel'

  return (
    <div className="space-y-6">
      {(eyebrow || title || description || isCarousel) && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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

          {isCarousel && screens.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous screen"
                className="w-9 h-9 rounded-full border border-white/15 bg-[#14161D] text-white/80 hover:text-white hover:border-white/35 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === screens.length - 1}
                aria-label="Next screen"
                className="w-9 h-9 rounded-full border border-white/15 bg-[#14161D] text-white/80 hover:text-white hover:border-white/35 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Single-line horizontal carousel OR 4-col desktop grid */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className={
          isCarousel
            ? '-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2'
            : '-mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 sm:pb-0'
        }
      >
        {screens.map((screen) => (
          <figure
            key={screen.title}
            className={
              isCarousel
                ? 'shrink-0 w-[68vw] max-w-[235px] sm:w-[210px] md:w-[224px] snap-start group flex flex-col items-center'
                : 'shrink-0 w-[72vw] max-w-[260px] sm:w-auto sm:max-w-none snap-center group flex flex-col items-center'
            }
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
                {screen.bottomSheet ? (
                  <>
                    {/* Backdrop checkout screen underneath */}
                    <img
                      src={screen.backdropSrc || '/tamimi-checkout-delivery.png'}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    {/* Bottom sheet anchored at the BOTTOM of the phone */}
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-center max-h-[84%]">
                      <img
                        src={screen.src}
                        alt={screen.alt || screen.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto max-h-full object-contain object-bottom rounded-t-[18px] shadow-[0_-10px_28px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                  </>
                ) : screen.video ? (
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

      {/* Pagination dots (mobile for grid, or all sizes for single-line carousel) */}
      {screens.length > 1 && (
        <div
          className={`${
            isCarousel ? 'flex' : 'flex sm:hidden'
          } items-center justify-center gap-1.5 pt-1`}
        >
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
                {enlarged.bottomSheet ? (
                  <div className="relative w-full h-full">
                    <img
                      src={enlarged.backdropSrc || '/tamimi-checkout-delivery.png'}
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-center max-h-[85%]">
                      <img
                        src={enlarged.src}
                        alt={enlarged.alt || enlarged.title}
                        className="w-full h-auto max-h-full object-contain object-bottom rounded-t-[20px] shadow-[0_-12px_32px_rgba(0,0,0,0.5)]"
                      />
                    </div>
                  </div>
                ) : enlarged.video ? (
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
