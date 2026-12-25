import { ArrowRight, Download } from 'lucide-react'

export default function Hero() {
  return (
    <section id="top" className="relative px-3 pb-6 pt-4">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center md:min-h-[560px] py-8 md:py-12">

          {/* ── Left copy ── */}
          <div className="order-2 md:order-1 max-w-[660px]">
            <p className="text-accent text-xs md:text-sm font-medium tracking-wide mb-3">
              Product Designer · AI &amp; B2B SaaS
            </p>

            <h1 className="font-heading font-bold text-[34px] md:text-[54px] leading-[1.12] tracking-tight text-white mb-4">
              I am Sachin,{' '}
              <span className="font-accent italic text-accent font-bold">
                Product Designer.
              </span>
            </h1>

            <p className="text-white/75 text-[15px] md:text-[19px] leading-relaxed mb-7">
              Product designer for AI and B2B SaaS. 3+ years designing web and mobile products for teams in India and Saudi Arabia—currently at Master&apos;s Union, where SalesCoach (Let&apos;s Dojo AI) was shortlisted at the ET AI Awards 2026.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[11px] bg-accent text-[#141518] text-[15px] md:text-[16px] font-semibold hover:bg-accent-hover hover:-translate-y-0.5 transition-all duration-200"
              >
                View Selected Work
                <ArrowRight size={16} strokeWidth={2.2} />
              </a>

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
