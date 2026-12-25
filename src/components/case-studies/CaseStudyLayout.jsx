import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export default function CaseStudyLayout({
  title,
  subtitle,
  badge,
  meta = [],
  tldr = [],
  railMeta = [],
  secondaryLinks = [],
  toc = [],
  onBack,
  children,
}) {
  const [activeId, setActiveId] = useState(toc[0]?.id || '')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0
      setProgress(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!toc.length) return
    const sections = toc
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [toc])

  return (
    <div className="min-h-screen bg-[#0E1015] text-[#C4C4C4]">
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-white/5 pointer-events-none">
        <div
          className="h-full bg-accent transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Top sticky header (Untitled UI hairline bar) */}
      <header className="sticky top-0 z-50 bg-[#0E1015]/85 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-4 md:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onBack}
            className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 sm:gap-2 h-9 px-2.5 sm:px-3.5 rounded-lg bg-[#16181F] text-white/85 hover:text-white border border-white/10 hover:border-white/25 text-xs sm:text-sm font-medium active:scale-[0.96] transition-all duration-150 cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span className="sm:hidden">Back</span>
            <span className="hidden sm:inline">Back to portfolio</span>
          </button>

          <div className="min-w-0 flex-1 flex items-center justify-end gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
            {secondaryLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 sm:gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-lg bg-[#16181F] text-white/75 hover:text-white border border-white/10 hover:border-white/25 text-[11px] sm:text-xs md:text-sm font-medium active:scale-[0.96] transition-all duration-150"
              >
                {link.label}
                <ArrowUpRight size={13} className="shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </header>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[210px_minmax(0,720px)] xl:grid-cols-[210px_minmax(0,720px)_240px] justify-between gap-8 xl:gap-10 items-start">
          {/* Left Sticky Rail: Sentence-case TOC + Rail Metadata */}
          <aside className="hidden lg:block sticky top-24 space-y-6">
            <div>
              <p className="text-xs font-medium text-white/45 mb-3 px-2.5">
                Contents
              </p>
              <nav aria-label="Case study sections">
                <ul className="space-y-0.5">
                  {toc.map((item, idx) => {
                    const isActive = activeId === item.id
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] transition-colors duration-150 ${
                            isActive
                              ? 'bg-white/[0.07] text-white font-medium'
                              : 'text-white/55 hover:text-white/90 hover:bg-white/[0.03]'
                          }`}
                        >
                          <span
                            className={`text-[11px] font-mono ${
                              isActive ? 'text-accent' : 'text-white/35'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span className="truncate">{item.label}</span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>
            </div>

            {railMeta.length > 0 && (
              <div className="pt-5 border-t border-white/10 px-2.5 space-y-3">
                {railMeta.map((item) => (
                  <div key={item.label}>
                    <p className="text-xs text-white/40">{item.label}</p>
                    <p className="text-[13px] font-medium text-white/85 mt-0.5">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </aside>

          {/* Center Reading Column (720px max measure) */}
          <main className="min-w-0 space-y-12 md:space-y-16">
            {/* Hero Header */}
            <header className="space-y-5 pb-8 border-b border-white/10">
              {badge && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/85 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {badge}
                </div>
              )}

              <div>
                <h1 className="font-heading font-bold text-[32px] md:text-[44px] leading-[1.15] tracking-[-0.02em] text-white">
                  {title}
                </h1>
                <p className="text-white/65 text-lg md:text-xl leading-relaxed mt-3">
                  {subtitle}
                </p>
              </div>

              {/* Untitled UI 1px-divided metadata strip */}
              {meta.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 pt-5 border-t border-white/10">
                  {meta.map((item) => (
                    <div key={item.label}>
                      <p className="text-xs text-white/45 mb-1">{item.label}</p>
                      <p className="text-sm font-medium text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              )}
            </header>

            {/* Mobile TOC */}
            {toc.length > 0 && (
              <nav
                aria-label="Mobile case study sections"
                className="lg:hidden flex gap-1.5 overflow-x-auto pb-3 border-b border-white/10"
              >
                {toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-[#16181F] border border-white/10 text-xs text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            )}

            {/* Mobile/Tablet inline TL;DR (hidden on xl where right rail shows) */}
            {tldr.length > 0 && (
              <section className="xl:hidden rounded-[20px] border border-white/10 bg-[#14161D] p-1">
                <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] p-5 space-y-3">
                  <p className="text-sm font-semibold text-white">TL;DR</p>
                  <div className="divide-y divide-white/10">
                    {tldr.map((row) => (
                      <div key={row.label} className="py-3 first:pt-0 last:pb-0">
                        <p className="text-xs font-medium text-white/45">{row.label}</p>
                        <p className="text-sm text-white/85 mt-1 leading-relaxed">{row.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Case study sections */}
            <div className="space-y-14">{children}</div>
          </main>

          {/* Right Sticky Rail: TL;DR Summary */}
          {tldr.length > 0 && (
            <aside className="hidden xl:block sticky top-24">
              <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
                <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-white">TL;DR</p>
                    <span className="text-[11px] text-white/40">15-sec read</span>
                  </div>
                  <div className="divide-y divide-white/10">
                    {tldr.map((row) => (
                      <div key={row.label} className="py-2.5 first:pt-1 last:pb-0">
                        <p className="text-[11px] font-medium text-white/45">{row.label}</p>
                        <p className="text-[12.5px] text-white/80 mt-0.5 leading-[1.45]">
                          {row.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  )
}
