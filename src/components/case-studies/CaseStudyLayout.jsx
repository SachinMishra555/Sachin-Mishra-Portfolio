import { ArrowLeft, ExternalLink } from 'lucide-react'

export default function CaseStudyLayout({
  title,
  subtitle,
  badge,
  meta = [],
  secondaryLinks = [],
  toc = [],
  onBack,
  children,
}) {
  return (
    <div className="min-h-screen bg-[#111111] text-[#C4C4C4]">
      {/* Top sticky bar */}
      <header className="sticky top-0 z-50 bg-[#111111]/85 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-elevated text-white/85 hover:text-accent border border-white/10 hover:border-accent/50 text-[13px] md:text-[14px] font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </button>

          <div className="flex items-center gap-2.5 flex-wrap justify-end">
            {secondaryLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-elevated text-white/75 hover:text-white border border-white/10 hover:border-white/25 text-[12px] md:text-[13px] font-medium transition-colors"
              >
                {link.label}
                <ExternalLink size={13} />
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-[1240px] mx-auto px-4 py-10 md:py-16">
        {/* Hero Header */}
        <section className="mb-10 md:mb-14">
          {badge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/40 text-accent text-[12px] md:text-[13px] font-medium mb-4">
              {badge}
            </div>
          )}

          <h1 className="font-heading font-bold text-[30px] md:text-[54px] leading-tight tracking-tight text-white mb-3">
            {title}
          </h1>
          <p className="font-accent italic text-accent text-[18px] md:text-[26px] mb-8">
            {subtitle}
          </p>

          {/* Upfront Metadata Strip */}
          {meta.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 p-4 md:p-6 rounded-2xl bg-elevated border border-white/10">
              {meta.map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] uppercase tracking-wider text-white/45 mb-1">
                    {item.label}
                  </p>
                  <p className="text-[13px] md:text-[15px] font-medium text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Mobile jump links */}
        {toc.length > 0 && (
          <nav
            aria-label="Case study sections"
            className="lg:hidden flex gap-2 overflow-x-auto pb-3 mb-8 border-b border-white/10"
          >
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 px-3 py-1.5 rounded-full bg-elevated border border-white/10 text-[12px] text-white/75 hover:border-accent hover:text-accent transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {/* Content + Sticky TOC */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10 items-start">
          <div className="space-y-14 min-w-0">{children}</div>

          {toc.length > 0 && (
            <aside className="hidden lg:block sticky top-24 p-5 rounded-2xl bg-elevated border border-white/10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-accent mb-4 font-semibold">
                Table of Contents
              </p>
              <ul className="space-y-2.5">
                {toc.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-center gap-2.5 text-[14px] text-white/65 hover:text-accent transition-colors"
                    >
                      <span className="text-[11px] font-mono text-white/35">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </main>
    </div>
  )
}
