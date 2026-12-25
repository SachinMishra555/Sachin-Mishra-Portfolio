import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Globe, Layers, Quote, RotateCcw, RotateCw, Sparkles } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'
import MobileScreenGrid from './MobileScreenGrid'

const TOC = [
  { id: 'overview', label: 'Overview & 30-sec tour' },
  { id: 'screens', label: 'Real mobile screens' },
  { id: 'problem', label: 'Brief, discovery & reframe' },
  { id: 'motion', label: 'Motion guide & frosted glass' },
  { id: 'decisions', label: 'Decisions & trade-offs' },
  { id: 'try-it', label: 'Try it yourself' },
  { id: 'system', label: '116+ component system' },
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
    anchor: '#motion',
    cta: 'Explore motion guide',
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

const CORE_MOBILE_SCREENS = [
  {
    src: '/omarieden-home.png',
    title: '01 · Luxury Home',
    tag: 'Editorial trust ramp',
  },
  {
    src: '/omarieden-plp.png',
    title: '02 · Collection (PLP)',
    tag: 'Filter & browse',
  },
  {
    src: '/omarieden-pdp.png',
    title: '03 · Product Details',
    tag: 'Complete the Look',
  },
  {
    src: '/omarieden-cart.png',
    title: '04 · Shopping Bag',
    tag: 'Conversion & shipping',
  },
]

const MOTION_SPECS = [
  {
    module: 'Infinite Loop Emblem',
    rule: 'English rotates counter-clockwise; Arabic rotates clockwise. Center eye icon and outline stroke stay still.',
  },
  {
    module: 'Header (Homepage & Pages)',
    rule: 'Frosted glass surface over hero photography, transitioning smoothly on scroll without obscuring navigation.',
  },
  {
    module: 'Primary & Underline Buttons',
    rule: 'Clean ease-out hover fill and directional underline reveal across desktop & touch states.',
  },
  {
    module: 'Filter Overlay & Page Transitions',
    rule: 'Slide-in filter drawer and smooth cross-fade page transitions documented across 15 Motion Guide frames.',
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
      'Rebuilt the initial plain-text category dropdown into an interactive mega menu pairing category hierarchy with featured brands and editorial cards (Summer Styles, Linen Shop, Not So Basic).',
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
  const [emblemDir, setEmblemDir] = useState('en')
  const [navMode, setNavMode] = useState('after')
  const [dirMode, setDirMode] = useState('ltr')

  const activeStage = STAGES_30S[stageIdx]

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
      {/* 1. Overview & 30-second tour */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
          <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Quote className="text-accent shrink-0 mt-1" size={20} />
              <div>
                <p className="text-sm font-medium text-white italic">
                  &ldquo;This is exactly what we wanted. You did a great job, we loved it. It reflects our physical store digitally.&rdquo;
                </p>
                <p className="text-xs text-white/55 mt-1">
                  Omarieden project stakeholder · Live at omarieden.com since Nov 2025
                </p>
              </div>
            </div>
            <a
              href="https://omarieden.com"
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center justify-center h-9 px-4 rounded-[8px] bg-accent text-[#141518] text-xs font-semibold hover:bg-accent-hover active:scale-[0.96] transition-all"
            >
              Visit omarieden.com
            </a>
          </div>
        </div>

        {/* Project in 30 seconds */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading font-semibold text-xl md:text-2xl text-white">
                The project in 30 seconds
              </h2>
              <p className="text-sm text-white/55">
                Three pillars from 0→1 discovery to a bilingual luxury flagship.
              </p>
            </div>
            <span className="text-xs font-mono text-white/45">
              0{stageIdx + 1} / 0{STAGES_30S.length}
            </span>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
            <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] overflow-hidden">
              <div className="grid grid-cols-3 border-b border-white/10 bg-white/[0.02]">
                {STAGES_30S.map((stage, idx) => {
                  const active = idx === stageIdx
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setStageIdx(idx)}
                      className={`px-3 md:px-4 py-3 text-left border-r last:border-r-0 border-white/10 cursor-pointer transition-colors ${
                        active ? 'bg-white/[0.06]' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <p className={`text-[11px] font-mono ${active ? 'text-accent' : 'text-white/40'}`}>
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
                  <p className="font-heading font-bold text-xl md:text-2xl text-accent">
                    {activeStage.metric}
                  </p>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {activeStage.summary}
                  </p>
                </div>
                <a
                  href={activeStage.anchor}
                  className="shrink-0 inline-flex items-center justify-center h-9 px-4 rounded-[8px] border border-white/15 text-xs font-medium text-white hover:border-accent hover:text-accent active:scale-[0.96] transition-all"
                >
                  {activeStage.cta}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
          <div className="rounded-[16px] overflow-hidden border border-white/[0.06] bg-[#0E1015]">
            <img
              src="/omarieden-cover.png"
              alt="Omarieden digital commerce platform overview"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Real Mobile Screens (2x PNGs from Figma inside iOS frames) */}
      <section id="screens" className="scroll-mt-24 pt-2">
        <MobileScreenGrid
          eyebrow="01_Core Pages · 2× Figma exports"
          title="Selected mobile screens across the luxury storefront"
          description="Exported directly from Omarieden’s core mobile flows—from editorial discovery and PLP filtering to PDP trust signals and shopping bag."
          screens={CORE_MOBILE_SCREENS}
        />
      </section>

      {/* 3. Problem Framing & Discovery */}
      <section id="problem" className="scroll-mt-24 space-y-5">
        <p className="text-xs font-medium text-white/45">Problem framing &amp; discovery</p>
        <h2 className="font-heading font-bold text-2xl md:text-[30px] leading-tight text-white">
          Luxury shoppers leave when a department store feels like a generic marketplace.
        </h2>
        <p className="text-base text-white/75 leading-relaxed">
          Omarieden had a curated physical store in Saudi Arabia spanning fashion, jewelry, home, and travel, but zero website, analytics, or digital IA to inherit. First-time visitors needed editorial pacing, clear sizing and return confidence, and native Arabic (RTL) readiness—not a dense utility catalog.
        </p>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/50">
                  <th className="px-4 py-2.5">Initial assumption / V1</th>
                  <th className="px-4 py-2.5">What stakeholder reviews showed (the reframe)</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr>
                  <td className="px-4 py-4 text-white/75 leading-relaxed align-top border-r border-white/10 sm:w-1/2">
                    Standard e-commerce dropdown navigation and immediate product grids would help visitors browse categories faster.
                  </td>
                  <td className="px-4 py-4 text-white/85 leading-relaxed align-top sm:w-1/2">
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
            <div key={s.stage} className="p-4 rounded-[16px] bg-[#14161D] border border-white/10">
              <p className="text-accent font-semibold text-xs mb-1">{s.stage}</p>
              <p className="text-xs text-white/70 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Motion Guide & Frosted Glass Showcase */}
      <section id="motion" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-white/45 flex items-center gap-1.5">
            <Sparkles size={13} className="text-accent" />
            Motion Guide · 15 documented specs
          </p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Revolving bilingual emblem, frosted glass &amp; smooth transitions
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Interactive Infinite Loop Emblem */}
          <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
            <div className="rounded-[16px] border border-white/[0.06] bg-[#3E131B] overflow-hidden flex flex-col justify-between h-full">
              <div className="px-4 py-3 border-b border-white/10 bg-black/25 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-white/85">
                  Motion 03 · Infinite Loop Emblem
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEmblemDir('en')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                      emblemDir === 'en'
                        ? 'bg-accent text-[#141518]'
                        : 'text-white/75 hover:text-white border border-white/15'
                    }`}
                  >
                    <RotateCcw size={11} />
                    English (CCW)
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmblemDir('ar')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                      emblemDir === 'ar'
                        ? 'bg-accent text-[#141518]'
                        : 'text-white/75 hover:text-white border border-white/15'
                    }`}
                  >
                    <RotateCw size={11} />
                    Arabic (CW)
                  </button>
                </div>
              </div>

              <div className="p-6 flex flex-col items-center justify-center gap-4">
                <style>{`
                  @keyframes omariedenSpinCw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                  @keyframes omariedenSpinCcw { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
                `}</style>
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <img
                    src="/omarieden-emblem.png"
                    alt="Omarieden Infinite Loop Emblem"
                    className="w-full h-full object-contain rounded-full"
                    style={{
                      animation: `${emblemDir === 'en' ? 'omariedenSpinCcw' : 'omariedenSpinCw'} 22s linear infinite`,
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-full border border-white/25" />
                </div>
                <p className="text-xs text-white/80 text-center max-w-[36ch]">
                  {emblemDir === 'en'
                    ? 'English mode: Emblem ring rotates counter-clockwise while the center eye and outer stroke stay still.'
                    : 'Arabic mode: Emblem ring reverses to clockwise rotation to match RTL reading flow.'}
                </p>
              </div>
            </div>
          </div>

          {/* Frosted Glass Header + Motion Specs */}
          <div className="space-y-4">
            <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
              <div className="rounded-[16px] border border-white/[0.06] bg-gradient-to-br from-[#3A2B22] via-[#1C1F26] to-[#111318] p-5 space-y-4">
                <p className="text-xs font-medium text-white/55">
                  Motion 07 · Frosted glass homepage header
                </p>
                <div className="rounded-[12px] border border-white/20 bg-white/10 backdrop-blur-md px-4 py-3 flex items-center justify-between shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
                  <span className="font-heading text-sm font-semibold tracking-wide text-white">
                    OMARIEDEN
                  </span>
                  <div className="hidden sm:flex items-center gap-4 text-xs text-white/85">
                    <span className="hover:text-accent transition-colors">Women</span>
                    <span className="hover:text-accent transition-colors">Men</span>
                    <span className="hover:text-accent transition-colors">Jewelry</span>
                  </div>
                  <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/15 text-white">
                    Bag (1)
                  </span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  Translucent frosted glass (`backdrop-blur`) keeps navigation legible over full-bleed campaign photography while preserving editorial depth.
                </p>
              </div>
            </div>

            <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                    {MOTION_SPECS.map((m) => (
                      <tr key={m.module} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3 font-medium text-white sm:whitespace-nowrap align-top">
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
          </div>
        </div>
      </section>

      {/* 5. Decisions & Trade-offs */}
      <section id="decisions" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-white/45">Design decisions</p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Key decisions &amp; explicit trade-offs
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {DECISIONS.map((d) => (
            <article key={d.num} className="py-6 space-y-2.5">
              <div className="flex items-baseline gap-3">
                <span className="text-xs font-mono text-accent">{d.num}</span>
                <h3 className="font-heading font-semibold text-lg text-white">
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
              <p className="text-sm text-amber-200/90 bg-amber-500/[0.07] border border-amber-500/20 rounded-[8px] px-4 py-3 leading-relaxed">
                <span className="font-medium">Trade-off: </span>
                {d.tradeOff}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Try It Yourself Interactive Showcase */}
      <section id="try-it" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-white/45 flex items-center gap-1.5">
            <Sparkles size={13} className="text-accent" />
            Interactive sandbox · Navigation &amp; LTR/RTL parity
          </p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Compare the navigation rebuild &amp; bilingual card variants
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Interactive 1: Mega Menu Before/After */}
          <div className="rounded-[16px] bg-[#14161D] border border-white/10 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
              <span className="text-xs font-semibold text-white">
                Decision 02: Navigation iteration
              </span>
              <div className="flex gap-1.5">
                {[
                  { id: 'before', label: 'Before (Rejected)' },
                  { id: 'after', label: 'After (Shipped)' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setNavMode(m.id)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                      navMode === m.id
                        ? 'bg-accent text-[#141518]'
                        : 'text-white/65 hover:text-white border border-white/10'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 min-h-[210px] flex flex-col justify-between">
              {navMode === 'before' ? (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-xs text-white/65 space-y-1.5">
                    <p className="text-white/85 font-medium">Women &gt; Dresses · Tops · Bags</p>
                    <p>Men &gt; Shirts · Tailoring · Accessories</p>
                    <p>Home &gt; Tableware · Textiles</p>
                  </div>
                  <p className="text-xs text-amber-300/90">
                    Stakeholder critique: &ldquo;Too static — reads like a utility menu rather than a curated luxury destination.&rdquo;
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-[11px] text-white/75 space-y-1">
                      <p className="text-accent font-semibold">Categories</p>
                      <p>Ready to Wear</p>
                      <p>Fine Jewelry</p>
                      <p>Home &amp; Travel</p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#3a1a10]/60 border border-accent/30 flex flex-col justify-end">
                      <span className="text-[10px] uppercase tracking-wider text-accent">Editorial</span>
                      <span className="text-xs font-semibold text-white">Summer Styles</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#272f22]/70 border border-white/15 flex flex-col justify-end">
                      <span className="text-[10px] uppercase tracking-wider text-white/65">Curated</span>
                      <span className="text-xs font-semibold text-white">Linen Shop</span>
                    </div>
                  </div>
                  <p className="text-xs text-emerald-300">
                    Signed off by stakeholders: pairs category hierarchy, featured brands, and editorial imagery.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Interactive 2: LTR / RTL Component Switch */}
          <div className="rounded-[16px] bg-[#14161D] border border-white/10 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <Globe size={13} className="text-accent" />
                Component direction spec
              </span>
              <div className="flex gap-1.5">
                {[
                  { id: 'ltr', label: 'English (LTR)' },
                  { id: 'rtl', label: 'Arabic (RTL)' },
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDirMode(d.id)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                      dirMode === d.id
                        ? 'bg-accent text-[#141518]'
                        : 'text-white/65 hover:text-white border border-white/10'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 min-h-[210px] flex flex-col justify-between">
              <div
                dir={dirMode}
                className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-wider text-accent">
                    {dirMode === 'ltr' ? 'OMARIEDEN · CURATED' : 'عمر إيدن · مختارات'}
                  </span>
                  <span className="text-xs text-white/75">
                    {dirMode === 'ltr' ? 'SAR 2,450' : '٢,٤٥٠ ر.س'}
                  </span>
                </div>
                <p className="text-sm font-semibold text-white">
                  {dirMode === 'ltr'
                    ? 'Structured Linen Tailored Blazer'
                    : 'سترة كتان مفصلة بتصميم فاخر'}
                </p>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-accent text-[#141518] text-[11px] font-semibold">
                    {dirMode === 'ltr' ? 'Add to Bag' : 'أضف إلى الحقيبة'}
                  </span>
                  <span className="px-3 py-1.5 rounded-lg border border-white/15 text-white/75 text-[11px]">
                    {dirMode === 'ltr' ? 'Add to Registry' : 'أضف إلى السجل'}
                  </span>
                </div>
              </div>
              <p className="text-xs text-white/60 mt-3">
                Built with component-level LTR/RTL variants across all 116+ components so Arabic rollout doesn&apos;t require rebuilding UI later.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 116+ Component Bilingual Design System & Ownership */}
      <section id="system" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-white/45 flex items-center gap-1.5">
            <Layers size={13} className="text-accent" />
            The system behind the screens
          </p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            116+ bilingual components, image governance &amp; ownership
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SYSTEM_STATS.map((item) => (
            <div key={item.stat} className="p-4 rounded-[16px] bg-[#14161D] border border-white/10">
              <p className="font-heading font-bold text-2xl text-accent">{item.stat}</p>
              <p className="text-xs text-white/70 mt-1 leading-relaxed">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] p-5 text-sm text-white/80 leading-relaxed space-y-2">
          <p>
            As the <strong>sole UX/UI designer</strong>, I owned IA, user flows, high-fidelity UI across Desktop/Tablet/Mobile, the <strong>116+ component LTR/RTL design system</strong> (with English/Arabic variants on every card), the 13-frame <strong>Image Size Guide</strong> (pairing <strong>Baskerville</strong> and <strong>Bricolage Grotesque</strong> with an ADA-checked Maroon/Olive/Sandstone/Ochre palette), and the 15-frame <strong>Motion Guide</strong>.
          </p>
          <p className="text-white/65">
            Partnered directly with the PM, developers, QA, translator, and client stakeholders through staging QA and November 2025 launch.
          </p>
        </div>
      </section>

      {/* 8. Outcome & Honest Status */}
      <section id="validation" className="scroll-mt-24 space-y-4">
        <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white">
          Outcome &amp; where this stands, honestly
        </h2>
        <div className="rounded-[16px] border border-white/10 bg-[#14161D] p-5 space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
            <p className="text-sm text-white/85 leading-relaxed">
              <strong>Shipped live:</strong> Launched at{' '}
              <a
                href="https://omarieden.com"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline"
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
    </CaseStudyLayout>
  )
}
