import { useCallback, useEffect, useRef, useState } from 'react'
import FragmentLogo from './hero/FragmentLogo'
import { LOGOS } from './hero/logoData'
import './hero/hero.css'

/* Logo placement inside the 560×600 stage (px, from the Figma "Hero / Portfolio" frame).
   `depth` = parallax strength, `floatDelay` = desynchronises the idle float. */
const STAGE_LOGOS = [
  { id: 'figma',   pos: 'left-[-14px] top-[50px]',  depth: 14, floatDelay: '0s'  },
  { id: 'claude',  pos: 'left-[404px] top-[-42px]', depth: 20, floatDelay: '.6s' },
  { id: 'framer',  pos: 'left-[-4px] top-[400px]',  depth: 18, floatDelay: '1.1s' },
  { id: 'chatgpt', pos: 'left-[404px] top-[408px]', depth: 22, floatDelay: '.3s' },
]
const TOTAL = STAGE_LOGOS.length

/* Counts up once when scrolled into view (respects reduced motion). */
function CountUp({ to, suffix = '+', duration = 1200 }) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(to); return }
    let raf = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min((t - t0) / duration, 1)
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, duration])

  return <span ref={ref}>{value}{suffix}</span>
}

export default function Hero() {
  const [done, setDone] = useState(() => new Set())
  const stageRef = useRef(null)
  const raf = useRef(0)
  const complete = done.size === TOTAL

  const assemble = useCallback((id) => {
    setDone((prev) => (prev.has(id) ? prev : new Set(prev).add(id)))
  }, [])

  const reset = useCallback(() => {
    setDone(new Set())
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  }, [])

  /* Subtle pointer parallax: writes CSS vars directly (no React re-render). */
  const onMove = useCallback((e) => {
    const el = stageRef.current
    if (!el || e.pointerType === 'touch') return
    const { clientX, clientY } = e
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--px', (((clientX - r.left) / r.width - 0.5) * 2).toFixed(3))
      el.style.setProperty('--py', (((clientY - r.top) / r.height - 0.5) * 2).toFixed(3))
    })
  }, [])

  const onLeave = useCallback(() => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty('--px', 0)
    el.style.setProperty('--py', 0)
  }, [])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  return (
    <section
      id="top"
      data-complete={complete ? '' : undefined}
      className="hero relative isolate overflow-hidden"
    >
      <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto max-w-[1280px] px-5 md:px-10 xl:px-20">
        <div className="grid grid-cols-1 items-center gap-6 py-10 lg:min-h-[640px] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-6 lg:py-16">

          {/* ── Left copy ── */}
          <div className="max-w-[720px]">
            <p className="flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-white/60 md:text-[13px] animate-fadeIn opacity-0">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Product Designer · AI &amp; SaaS
            </p>

            <h1 className="mt-6 font-heading text-[40px] font-semibold leading-[1.14] tracking-[-0.02em] text-white sm:text-[48px] lg:mt-7 lg:text-[56px]">
              <span className="block animate-revealUp opacity-0" style={{ animationDelay: '0.05s' }}>I turn scattered</span>
              <span className="block animate-revealUp opacity-0" style={{ animationDelay: '0.15s' }}>pieces into products</span>
              <span className="block animate-revealUp opacity-0" style={{ animationDelay: '0.25s' }}>
                that{' '}
                <em className="hero-accent font-accent text-[1.14em] font-bold italic leading-none tracking-normal text-accent">
                  make sense.
                </em>
              </span>
            </h1>

            <p className="mt-6 max-w-[540px] text-[16px] leading-[26px] text-white/60 md:mt-7 md:text-[18px] md:leading-[28px] animate-revealUp opacity-0" style={{ animationDelay: '0.4s' }}>
              I design AI and SaaS products, the flows, systems and details that turn messy problems into something people can use.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 md:mt-10 animate-revealUp opacity-0" style={{ animationDelay: '0.5s' }}>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-[12px] bg-accent px-7 py-4 font-heading text-[16px] font-semibold text-[#1a1305] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_30px_rgba(248,207,37,0.25)] active:translate-y-0 active:scale-[0.98]"
              >
                Explore My Work
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#about"
                className="group relative text-[16px] font-medium text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:bg-white/60 after:transition-colors hover:after:bg-accent"
              >
                About me
                <span aria-hidden="true" className="ml-1 inline-block -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">→</span>
              </a>
            </div>
          </div>

          {/* ── Right stage: portrait + fragment logos ── */}
          <div className="flex justify-center lg:justify-end animate-fadeIn opacity-0" style={{ animationDelay: '0.3s' }}>
            {/* wrapper reserves the scaled size; inner stage is always designed at 560×600 */}
            <div className="h-[360px] w-[336px] sm:h-[480px] sm:w-[448px] lg:h-[600px] lg:w-[560px]">
              <div
                ref={stageRef}
                onPointerMove={onMove}
                onPointerLeave={onLeave}
                className="relative h-[600px] w-[560px] origin-top-left scale-[0.6] sm:scale-[0.8] lg:scale-100"
              >
                <figure className="hero-photo absolute left-[120px] top-[40px] h-[500px] w-[380px]">
                  <div className="absolute inset-0 overflow-hidden rounded-[6px] bg-elevated2">
                    <img
                      src="/sachin-portrait.png"
                      alt="Sachin Mishra"
                      width="380"
                      height="500"
                      fetchPriority="high"
                      decoding="async"
                      className="hero-photo__img h-full w-full object-cover"
                    />
                  </div>
                  <div className="hero-sel" aria-hidden="true"><i /><i /><i /><i /></div>
                  <span className="absolute -top-[30px] left-[-8px] rounded-[4px] bg-accent px-2 py-1 text-[11px] font-medium leading-tight text-[#1a1305]">
                    sachin-portrait
                  </span>
                </figure>

                {STAGE_LOGOS.map(({ id, pos, depth, floatDelay }) => (
                  <FragmentLogo
                    key={id}
                    id={id}
                    logo={LOGOS[id]}
                    assembled={done.has(id)}
                    onAssemble={() => assemble(id)}
                    className={pos}
                    depth={depth}
                    floatDelay={floatDelay}
                  />
                ))}

                {/* progress hint */}
                <div
                  className="absolute left-[120px] top-[566px] flex w-[380px] items-center justify-center gap-3 text-[12px] tracking-[0.06em] text-white/45"
                  aria-live="polite"
                >
                  <span className="flex gap-1.5" aria-hidden="true">
                    {STAGE_LOGOS.map(({ id }) => (
                      <i key={id} className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${done.has(id) ? 'scale-125 bg-accent' : 'bg-white/20'}`} />
                    ))}
                  </span>
                  <span>{complete ? 'all pieces in place' : done.size ? `${done.size} / ${TOTAL} assembled` : '( hover to assemble )'}</span>
                  {done.size > 0 && (
                    <button type="button" onClick={reset} className="text-white/60 underline underline-offset-4 transition-colors hover:text-white">
                      reset
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats strip ── */}
      <div className="border-t border-white/8">
        <div className="mx-auto flex h-[88px] max-w-[1280px] items-center justify-between px-5 md:h-[100px] md:px-10 xl:px-20">
          <div className="flex gap-8 md:gap-14">
            <div className="flex items-center gap-3 md:gap-3.5">
              <span className="font-heading text-[26px] font-semibold tracking-tight text-white md:text-[32px]"><CountUp to={12} /></span>
              <span className="text-[12px] leading-[18px] text-white/55 md:text-[13px]">Live products<br />designed</span>
            </div>
            <div className="flex items-center gap-3 md:gap-3.5">
              <span className="font-heading text-[26px] font-semibold tracking-tight text-white md:text-[32px]"><CountUp to={3} /></span>
              <span className="text-[12px] leading-[18px] text-white/55 md:text-[13px]">Years crafting<br />digital products</span>
            </div>
          </div>

          <a href="#work" className="group flex items-center gap-3 text-[12px] font-medium tracking-[0.14em] text-white/55 transition-colors hover:text-white">
            <span className="hidden sm:inline">SCROLL</span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/25 text-white transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-[#1a1305]">
              <span className="hero-cue-arrow text-[14px]" aria-hidden="true">↓</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}export default function Hero() {
  return (
    <section id="top" className="relative px-3 pb-3 pt-4">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center md:min-h-[650px] py-8 md:py-16">

        {/* ── Left copy ── */}
<div className="reveal order-2 md:order-1 max-w-[700px]">
  <p className="text-white/80 text-[14px] md:text-[18px] mb-2 md:mb-3">
    नमस्ते! <span className="font-accent italic">Hello! Bonjour!</span>
  </p>

  <h1 className="font-heading font-bold text-[32px] md:text-[54px] leading-tight tracking-tight text-white mb-2 animate-revealUp opacity-0">
    I am Sachin,
  </h1>

  <div className="flex items-start gap-3 mb-4 flex-wrap relative">
    <span className="font-accent italic text-accent text-[34px] md:text-[68px] leading-none font-bold">
      Product Designer
    </span>

    <span className="absolute right-0 top-[-10px] px-3 py-1 text-[11px] md:text-[18px] font-medium text-white/70 bg-black/40 border border-white/12 rounded-[12px] md:rounded-[18px] whitespace-nowrap rotate-badge animate-badgePop opacity-0">
      AI & SaaS
    </span>
  </div>

  <p className="text-white/70 text-[14px] md:text-[20px] leading-relaxed mb-2">
  Mid Level Designer with Graphics and Visual Design Background.
  Driving growth at{" "}
  <span className="inline-flex align-middle mx-1 h-[28px] md:h-[38px] w-[110px] md:w-[140px] rounded-full bg-black px-2 overflow-hidden">
    <img
      src="/mu-logo.gif"
      alt="Master’s Union"
      className="w-full h-full object-contain"
    />
  </span>{" "}
  by day, learning AI by night
</p>
  
</div>

          {/* ── Right portrait ── */}
          <div className="reveal reveal-d1 order-1 md:order-2 flex justify-center md:justify-end md:pr-[60px]">
            <div className="relative w-full max-w-[220px] md:max-w-[340px]">

              {/* Stat chip — top right */}
              <div
                className="absolute -top-3 -right-[20%] md:-right-[30%] z-10 flex items-center gap-2 px-3 py-3 md:px-4 md:py-4 rounded-[12px] md:rounded-[16px] border border-white/10 backdrop-blur-md animate-floatY"
                style={{ backgroundImage: 'url(/hero-stat.png)', backgroundSize: 'cover', backgroundColor: 'rgba(26,26,26,0.92)' }}
              >
                <span className="font-medium text-[18px] md:text-[28px] text-white leading-none">12+</span>
                <span className="text-[10px] md:text-[14px] text-white/55 leading-snug">Live Products<br />Designed</span>
              </div>

              {/* Portrait */}
              <div className="aspect-[728/952] rounded-[24px] md:rounded-[24px] overflow-hidden bg-elevated2 hover:scale-[1.015] transition-transform duration-500">
                <img
                  src="/sachin-portrait.png"
                  alt="Sachin Mishra"
                  className="absolute inset-0 w-full h-full object-cover scale-[1.07]"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>

              {/* Stat chip — bottom left */}
              <div
                className="absolute -bottom-3 -left-[20%] md:-left-[36%] z-10 flex items-center gap-2 px-3 py-3 md:px-4 md:py-4 rounded-[12px] md:rounded-[16px] border border-white/10 backdrop-blur-md animate-floatY2"
                style={{ backgroundImage: 'url(/hero-stat.png)', backgroundSize: 'cover', backgroundColor: 'rgba(26,26,26,0.92)' }}
              >
                <span className="text-[10px] md:text-[14px] text-white/55 leading-snug">Years crafting<br />digital products</span>
                <span className="font-medium text-[18px] md:text-[28px] text-white leading-none">3+</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
