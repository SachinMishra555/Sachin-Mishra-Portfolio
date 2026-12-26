import { useEffect, useState } from 'react'
import { AlertTriangle, CheckCircle2, Layers, Maximize2, Quote, X } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'

const TOC = [
  { id: 'overview', label: 'Storefront & 30-sec tour' },
  { id: 'problem', label: 'Brief, discovery & reframe' },
  { id: 'decisions', label: 'Decisions & trade-offs' },
  { id: 'motion', label: 'Motion & frosted glass' },
  { id: 'system', label: '116+ LTR/RTL system' },
  { id: 'validation', label: 'Outcome & honesty' },
]

const STAGES_30S = [
  {
    id: '01',
    title: '0→1 Luxury IA',
    metric: 'Zero legacy baseline',
    summary:
      'Translated a physical luxury department store in Saudi Arabia online—sequencing Hero → Categories → Picked Products → Featured Brands → Shop the Look.',
    anchor: '#problem',
    cta: 'See problem & reframe',
  },
  {
    id: '02',
    title: '116+ LTR/RTL system',
    metric: '3 breakpoints + 2 guides',
    summary:
      'Built 116+ components solely with switchable English (LTR) & Arabic (RTL) variants, a 13-frame Image Size Guide, and a 15-frame Motion Guide.',
    anchor: '#system',
    cta: 'Inspect system',
  },
  {
    id: '03',
    title: 'Live in Saudi Arabia',
    metric: 'Shipped Nov 2025',
    summary:
      'Launched at omarieden.com with stakeholder sign-off: "This is exactly what we wanted... It reflects our physical store digitally."',
    anchor: '#validation',
    cta: 'Read honest status',
  },
]

const STOREFRONT_VIEWS = [
  {
    id: 'home',
    label: '01 · Home (1440px)',
    src: '/omarieden-home-desktop.png',
    caption:
      'Progressive trust ramp: full-bleed campaign hero, curated categories, picked products, featured brands, and Shop the Look.',
  },
  {
    id: 'pdp',
    label: '02 · Product Details (PDP)',
    src: '/omarieden-pdp-desktop.png',
    caption:
      'Decision-led PDP pairing fit guidance, Details & Care, Shipping & Returns, Registry, and bidirectional Complete the Look.',
  },
  {
    id: 'cart',
    label: '03 · Shopping Bag (Cart)',
    src: '/omarieden-cart-desktop.png',
    caption:
      'Focused conversion layout with free-shipping progress, wishlist/remove controls, promo code, and Omarieden Circle rewards.',
  },
]

const MOTION_SPECS = [
  {
    module: 'Infinite Loop Emblem',
    rule: 'English rotates counter-clockwise; Arabic rotates clockwise. Center eye icon and outline stroke stay still.',
  },
  {
    module: 'Header (Homepage & Pages)',
    rule: 'Frosted glass surface over hero photography, keeping navigation legible on scroll.',
  },
  {
    module: 'Primary & Underline Buttons',
    rule: 'Clean ease-out hover fill and directional underline reveal across desktop and touch states.',
  },
  {
    module: 'Filter Overlay & Page Transitions',
    rule: 'Slide-in filter drawer and smooth cross-fade page transitions across 15 Motion Guide frames.',
  },
]

const DECISIONS = [
  {
    num: '01',
    title: 'Homepage as a progressive trust ramp',
    choice:
      'Sequenced the homepage as Hero → Categories → Picked Products → Featured Brands → Shop the Look instead of dropping a 40-product grid immediately below the fold.',
    reason:
      'First-time visitors had zero prior online relationship with Omarieden; dumping products too early would feel like a generic discount marketplace rather than a luxury destination.',
    tradeOff:
      'Delays direct SKU browsing slightly for returning shoppers who want immediate filtering.',
  },
  {
    num: '02',
    title: 'Navigation rebuild: Static dropdown → Merchandised Mega Menu',
    choice:
      'Rebuilt the initial plain-text category dropdown into a merchandised mega menu pairing category hierarchy with featured brands and editorial cards (Summer Styles, Linen Shop, Not So Basic).',
    reason:
      'Stakeholders flagged the first version as "too static" and utility-like for a luxury department store.',
    tradeOff:
      'Requires ongoing editorial photography and merchandising curation instead of low-maintenance text links.',
  },
  {
    num: '03',
    title: 'Decision-led PDP information architecture',
    choice:
      'Ordered the Product Detail Page around the buyer’s natural evaluation sequence: Visual Understanding → Identity & Price → Size & Availability → Trust Signals → Purchase.',
    reason:
      'Flat catalog schemas scatter fit guidance, care, and return policies; high-ticket buyers need confidence signals before committing.',
    tradeOff:
      'Creates a taller vertical PDP scroll on mobile to accommodate Details & Care, Shipping & Returns, Registry, and Complete the Look.',
  },
  {
    num: '04',
    title: 'Bidirectional "Complete the Look" system',
    choice:
      'Designed a single bidirectional Look content model—opening from editorial Look → Products on the homepage, and from single Product → full Look on the PDP.',
    reason:
      'Mirrors how stylists cross-sell inside the physical Saudi store without engineering two separate recommendation systems.',
    tradeOff:
      'Requires tagging every lookbook shoot directly to live SKU inventory at upload time.',
  },
]

const SYSTEM_STATS = [
  { stat: '116+', label: 'Components built solely by me, with LTR/RTL variants on every card' },
  { stat: 'LTR / RTL', label: 'Switchable English & Arabic variants across cards and layouts' },
  { stat: '3 Sizes', label: 'Responsive breakpoints (1440+/1920+, Tablet, Mobile)' },
  { stat: '2 Guides', label: '13-frame Image Size Guide & 15-frame Motion Guide' },
]

export default function OmariedenCaseStudy({ onBack }) {
  const [stageIdx, setStageIdx] = useState(2)
  const [viewId, setViewId] = useState('home')
  const [enlarged, setEnlarged] = useState(null)

  const activeStage = STAGES_30S[stageIdx]
  const activeView = STOREFRONT_VIEWS.find((v) => v.id === viewId) || STOREFRONT_VIEWS[0]

  useEffect(() => {
    if (!enlarged) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setEnlarged(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [enlarged])

  return (
    <CaseStudyLayout
      title="Omarieden"
      subtitle="Translating a physical Saudi luxury department store into a bilingual, motion-guided digital flagship."
      badge="Live Since Nov 2025 · Sole Product Designer · 116+ Components"
      onBack={onBack}
      toc={TOC}
      tldr={[
        { label: 'Problem', value: 'Translate a physical luxury store in Saudi Arabia online without feeling like a generic marketplace.' },
        { label: 'My role', value: 'Sole Product Designer end-to-end, including building the 116+ component LTR/RTL system.' },
        { label: 'The decision', value: 'Rebuilt static nav into a merchandised Mega Menu and built bidirectional Complete the Look.' },
        { label: 'Shipped', value: 'Live at omarieden.com since Nov 2025 (Arabic translation & RTL QA in next phase).' },
        { label: 'Outcome', value: 'Stakeholder sign-off & 116+ component system; no public traffic/conversion figures.' },
      ]}
      railMeta={[
        { label: 'Year', value: '2025' },
        { label: 'Client', value: 'Omarieden (KSA)' },
        { label: 'System', value: '116+ Components' },
        { label: 'Status', value: 'Live (omarieden.com)' },
      ]}
      meta={[
        { label: 'Role', value: 'Sole Product Designer' },
        { label: 'Scope', value: '0→1 · Discovery → Launch' },
        { label: 'Market', value: 'Saudi Arabia · LTR/RTL ready' },
        { label: 'System', value: '116+ Components · 3 Breakpoints' },
        { label: 'Status', value: 'Live (omarieden.com)' },
      ]}
      secondaryLinks={[
        { label: 'Visit Live Site', href: 'https://omarieden.com' },
        {
          label: 'Inspect Figma File',
          href: 'https://www.figma.com/design/xvbVjvWc2pbznI2lSl6p6S/Omarieden-_-Website-Design.?node-id=1-6&p=f&t=xwYNdjZFtzDcyE5B-0',
        },
        {
          label: 'View Figma Slides',
          href: 'https://www.figma.com/deck/GKjlE3LDhdJj8mqwYPuQqv/Omariedean-%E2%80%94-Case-Study-Presentation?node-id=3-13&viewport=-101%2C-109%2C0.52&t=yAUIfTl8IEQ5YOtv-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
        },
      ]}
    >
      {/* 1. Editorial Stakeholder Sign-off + 30-sec Tour + Real Storefront Gallery (Home / PDP / Cart) */}
      <section id="overview" className="scroll-mt-24 space-y-8">
        <div className="rounded-[20px] border border-[#C7A987]/25 bg-gradient-to-br from-[#2B1117] via-[#1B1216] to-[#121318] p-5 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-3.5">
            <Quote className="text-[#E6D7C3] shrink-0 mt-1" size={20} />
            <div>
              <p className="font-accent italic text-base md:text-lg text-[#FBF6EE] leading-relaxed">
                &ldquo;This is exactly what we wanted. You did a great job, we loved it. It reflects our physical store digitally.&rdquo;
              </p>
              <p className="text-xs text-[#C7A987] mt-1.5 tracking-wide">
                Omarieden project stakeholder · Live at omarieden.com since Nov 2025
              </p>
            </div>
          </div>
          <a
            href="https://omarieden.com"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center justify-center h-9 px-4 rounded-full bg-[#E6D7C3] text-[#2B1117] text-xs font-semibold hover:bg-white active:scale-[0.96] transition-all"
          >
            Visit omarieden.com
          </a>
        </div>

        {/* Real Storefront Screens: Home, PDP, and Shopping Bag */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#C7A987]">
                Real storefront UI · Home, PDP &amp; Shopping Bag
              </p>
              <h2 className="font-accent text-2xl md:text-[32px] text-[#FBF6EE] mt-1">
                From editorial discovery to product evaluation and bag
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {STOREFRONT_VIEWS.map((view) => {
                const active = view.id === viewId
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setViewId(view.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#E6D7C3] text-[#2B1117]'
                        : 'border border-white/15 text-white/70 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {view.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="rounded-[20px] border border-[#C7A987]/20 bg-[#141317] p-1">
            <div className="rounded-[16px] overflow-hidden border border-white/[0.06] bg-[#0E1015]">
              <div className="px-4 py-2.5 border-b border-white/10 bg-[#151318] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <span className="text-[11px] font-mono text-white/45">
                  omarieden.com · {activeView.label}
                </span>
                <button
                  type="button"
                  onClick={() => setEnlarged(activeView)}
                  className="inline-flex items-center gap-1 text-[11px] text-[#E6D7C3] hover:text-white cursor-pointer"
                >
                  <Maximize2 size={12} />
                  Expand
                </button>
              </div>
              <div className="max-h-[540px] overflow-y-auto overflow-x-hidden">
                <img
                  src={activeView.src}
                  alt={`Omarieden ${activeView.label}`}
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>

          <p className="text-xs md:text-sm text-[#C7A987]/90 leading-relaxed">
            {activeView.caption}
          </p>
        </div>

        {/* Project in 30 seconds */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-accent text-xl md:text-2xl text-[#FBF6EE]">
                The project in 30 seconds
              </h2>
              <p className="text-sm text-white/55">
                Three pillars from 0→1 discovery to a bilingual luxury flagship.
              </p>
            </div>
            <span className="text-xs font-mono text-[#C7A987]">
              0{stageIdx + 1} / 0{STAGES_30S.length}
            </span>
          </div>

          <div className="rounded-[20px] border border-[#C7A987]/20 bg-[#161419] p-1">
            <div className="rounded-[16px] border border-white/[0.06] bg-[#100F13] overflow-hidden">
              <div className="grid grid-cols-3 border-b border-white/10 bg-white/[0.02]">
                {STAGES_30S.map((stage, idx) => {
                  const active = idx === stageIdx
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setStageIdx(idx)}
                      className={`px-3 md:px-4 py-3 text-left border-r last:border-r-0 border-white/10 cursor-pointer transition-colors ${
                        active ? 'bg-[#3E131B]/45' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <p className={`text-[11px] font-mono ${active ? 'text-[#E6D7C3]' : 'text-white/40'}`}>
                        {stage.id}
                      </p>
                      <p className={`text-xs md:text-sm font-medium mt-0.5 ${active ? 'text-white' : 'text-white/60'}`}>
                        {stage.title}
                      </p>
                    </button>
                  )
                })}
              </div>

              <div className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="font-accent italic text-xl md:text-2xl text-[#E6D7C3]">
                    {activeStage.metric}
                  </p>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {activeStage.summary}
                  </p>
                </div>
                <a
                  href={activeStage.anchor}
                  className="shrink-0 inline-flex items-center justify-center h-9 px-4 rounded-full border border-[#C7A987]/35 text-xs font-medium text-[#FBF6EE] hover:bg-[#E6D7C3] hover:text-[#2B1117] active:scale-[0.96] transition-all"
                >
                  {activeStage.cta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Problem Framing & Discovery */}
      <section id="problem" className="scroll-mt-24 space-y-5">
        <p className="text-xs font-medium text-[#C7A987]">Problem framing &amp; discovery</p>
        <h2 className="font-accent text-2xl md:text-[32px] leading-tight text-[#FBF6EE]">
          Luxury shoppers leave when a department store feels like a generic marketplace.
        </h2>
        <p className="text-base text-white/80 leading-relaxed">
          Omarieden had a curated physical store in Saudi Arabia spanning fashion, jewelry, home, and travel, but zero website, analytics, or digital IA to inherit. First-time visitors needed editorial pacing, clear sizing and return confidence, and native Arabic (RTL) readiness—not a dense utility catalog.
        </p>

        <div className="rounded-[16px] border border-[#C7A987]/20 bg-[#151318] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-[#C7A987]">
                  <th className="px-4 py-2.5">Initial assumption / V1</th>
                  <th className="px-4 py-2.5">What stakeholder reviews showed (the reframe)</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr>
                  <td className="px-4 py-4 text-white/75 leading-relaxed align-top border-r border-white/10 sm:w-1/2">
                    Standard e-commerce dropdown navigation and immediate product grids would help visitors browse categories faster.
                  </td>
                  <td className="px-4 py-4 text-white/90 leading-relaxed align-top sm:w-1/2">
                    Stakeholders flagged V1 as &ldquo;too static.&rdquo; High-ticket shoppers needed an editorial trust ramp, a merchandised Mega Menu, and stylist-led &ldquo;Complete the Look&rdquo; discovery.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { stage: '01 · Curate', desc: 'Establish brand trust: Hero → Categories → Picked Products → Featured Brands' },
            { stage: '02 · Explore', desc: 'Multiple discovery paths: Mega Menu, Search, Shop the Look, Categories' },
            { stage: '03 · Validate', desc: 'Resolve high-ticket doubt: Fit info, Size Guide, Stock, Shipping & Returns' },
            { stage: '04 · Convert', desc: 'Keep checkout focused: Add to Bag → Cart → Order Summary → Checkout' },
          ].map((s) => (
            <div key={s.stage} className="p-4 rounded-[16px] bg-[#151318] border border-[#C7A987]/15">
              <p className="text-[#E6D7C3] font-semibold text-xs mb-1">{s.stage}</p>
              <p className="text-xs text-white/75 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Decisions & Trade-offs */}
      <section id="decisions" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-[#C7A987]">Design decisions</p>
          <h2 className="font-accent text-2xl md:text-[30px] text-[#FBF6EE] mt-1">
            Key decisions &amp; explicit trade-offs
          </h2>
        </div>

        <div className="divide-y divide-[#C7A987]/15 border-y border-[#C7A987]/15">
          {DECISIONS.map((d) => (
            <article key={d.num} className="py-6 space-y-2.5">
              <div className="flex items-baseline gap-3">
                <span className="text-xs font-mono text-[#C7A987]">{d.num}</span>
                <h3 className="font-accent text-lg md:text-xl text-[#FBF6EE]">
                  {d.title}
                </h3>
              </div>
              <p className="text-sm md:text-[15px] text-white/85 leading-relaxed">
                <span className="text-white/50 font-medium">I chose: </span>
                {d.choice}
              </p>
              <p className="text-sm md:text-[15px] text-white/70 leading-relaxed">
                <span className="text-white/50 font-medium">Because: </span>
                {d.reason}
              </p>
              <p className="text-sm text-[#F5DFC2] bg-[#3E131B]/35 border border-[#C7A987]/25 rounded-[8px] px-4 py-3 leading-relaxed">
                <span className="font-medium">Trade-off: </span>
                {d.tradeOff}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Motion Guide & Frosted Glass */}
      <section id="motion" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-[#C7A987]">
            Motion Guide · 15 documented specs
          </p>
          <h2 className="font-accent text-2xl md:text-[30px] text-[#FBF6EE] mt-1">
            Frosted glass navigation &amp; bilingual motion rules
          </h2>
        </div>

        <div className="rounded-[20px] border border-[#C7A987]/20 bg-[#151318] p-1">
          <div className="rounded-[16px] border border-white/[0.06] bg-gradient-to-br from-[#3E131B]/70 via-[#22191C] to-[#121115] p-5 space-y-4">
            <p className="text-xs font-medium text-[#E6D7C3]">
              Motion 07 · Frosted glass homepage header
            </p>
            <div className="rounded-[12px] border border-white/20 bg-white/10 backdrop-blur-md px-4 py-3 flex items-center justify-between shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
              <span className="font-accent text-base tracking-wide text-white">
                OMARIEDEN
              </span>
              <div className="hidden sm:flex items-center gap-5 text-xs text-white/85">
                <span className="hover:text-[#E6D7C3] transition-colors">Women</span>
                <span className="hover:text-[#E6D7C3] transition-colors">Men</span>
                <span className="hover:text-[#E6D7C3] transition-colors">Jewelry</span>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/15 text-white">
                Bag (1)
              </span>
            </div>
            <p className="text-xs text-white/75 leading-relaxed">
              Translucent frosted glass keeps navigation legible over full-bleed campaign photography while preserving editorial depth.
            </p>
          </div>
        </div>

        <div className="rounded-[16px] border border-[#C7A987]/20 bg-[#151318] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                {MOTION_SPECS.map((m) => (
                  <tr key={m.module} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-medium text-[#FBF6EE] sm:whitespace-nowrap align-top">
                      {m.module}
                    </td>
                    <td className="px-4 py-3 text-white/75 leading-relaxed">
                      {m.rule}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. 116+ Component Bilingual Design System & Ownership */}
      <section id="system" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-[#C7A987] flex items-center gap-1.5">
            <Layers size={13} />
            The system behind the screens
          </p>
          <h2 className="font-accent text-2xl md:text-[30px] text-[#FBF6EE] mt-1">
            116+ bilingual components, image governance &amp; ownership
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SYSTEM_STATS.map((item) => (
            <div key={item.stat} className="p-4 rounded-[16px] bg-[#151318] border border-[#C7A987]/20">
              <p className="font-accent text-2xl text-[#E6D7C3]">{item.stat}</p>
              <p className="text-xs text-white/75 mt-1 leading-relaxed">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[16px] border border-[#C7A987]/20 bg-[#151318] p-5 text-sm text-white/80 leading-relaxed space-y-2">
          <p>
            As the <strong>sole UX/UI designer</strong>, I owned IA, user flows, high-fidelity UI across Desktop/Tablet/Mobile, the <strong>116+ component LTR/RTL design system</strong> (with English/Arabic variants on every card), the 13-frame <strong>Image Size Guide</strong> (pairing <strong>Baskerville</strong> and <strong>Bricolage Grotesque</strong> with an ADA-checked Maroon, Olive, Sandstone, and Ochre palette), and the 15-frame <strong>Motion Guide</strong>.
          </p>
          <p className="text-white/65">
            Partnered directly with the PM, developers, QA, translator, and client stakeholders through staging QA and November 2025 launch.
          </p>
        </div>
      </section>

      {/* 6. Outcome & Honest Status */}
      <section id="validation" className="scroll-mt-24 space-y-4">
        <h2 className="font-accent text-2xl md:text-[30px] text-[#FBF6EE]">
          Outcome &amp; where this stands, honestly
        </h2>
        <div className="rounded-[16px] border border-[#C7A987]/20 bg-[#151318] p-5 space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
            <p className="text-sm text-white/85 leading-relaxed">
              <strong>Shipped live:</strong> Launched at{' '}
              <a
                href="https://omarieden.com"
                target="_blank"
                rel="noreferrer"
                className="text-[#E6D7C3] underline"
              >
                omarieden.com
              </a>{' '}
              in November 2025 with a 116+ component LTR/RTL foundation, complete discovery-to-checkout flow, and stakeholder sign-off.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={18} />
            <p className="text-sm text-white/70 leading-relaxed">
              <strong>What remains unproven / next phase:</strong> No public traffic or conversion analytics are available to share (and none are invented here). Quantitative user testing was not run during the 0→1 sprint, and while LTR/RTL component architecture is ready, full Arabic translation and RTL QA remain the next rollout phase.
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Enlarged Storefront View */}
      {enlarged && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlarged.label}
          onClick={() => setEnlarged(null)}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[1160px] w-full max-h-[90vh] rounded-[20px] border border-[#C7A987]/30 bg-[#121115] p-2 cursor-default flex flex-col"
          >
            <button
              type="button"
              onClick={() => setEnlarged(null)}
              aria-label="Close enlarged view"
              className="absolute -top-3 -right-3 z-20 w-9 h-9 rounded-full bg-[#16181F] border border-white/20 text-white flex items-center justify-center hover:border-[#E6D7C3] hover:text-[#E6D7C3] cursor-pointer"
            >
              <X size={16} />
            </button>
            <div className="overflow-y-auto rounded-[14px]">
              <img
                src={enlarged.src}
                alt={`Enlarged Omarieden ${enlarged.label}`}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}
    </CaseStudyLayout>
  )
}
