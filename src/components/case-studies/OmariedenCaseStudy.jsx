import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Globe, Layers, Quote, Sparkles } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'

const TOC = [
  { id: 'overview', label: 'At a Glance & Launch' },
  { id: 'try-it', label: 'Try It Yourself (Interactive)' },
  { id: 'discovery', label: 'Problem & Discovery' },
  { id: 'decisions', label: 'Decisions & Trade-offs' },
  { id: 'system', label: 'Design System & LTR/RTL' },
  { id: 'collaboration', label: 'Role & Collaboration' },
  { id: 'validation', label: 'Outcome & Honest Status' },
]

const DECISIONS = [
  {
    num: '01',
    title: 'Homepage as a Progressive Trust Ramp',
    choice:
      'Sequenced the homepage as Hero → Categories → Picked Products → Featured Brands → Shop the Look instead of dropping a 40-product grid immediately below the fold.',
    reason:
      'First-time visitors had zero prior online relationship with Omarieden; dumping products too early would feel like a generic discount marketplace rather than a luxury destination.',
    tradeOff:
      'Delays direct SKU browsing slightly for returning shoppers who want immediate filtering.',
  },
  {
    num: '02',
    title: 'Navigation Rebuild: Static Dropdown → Merchandised Mega Menu',
    choice:
      'Rebuilt the initial plain-text category dropdown into an interactive mega menu pairing category hierarchy with featured brands and editorial cards (Summer Styles, Linen Shop, Not So Basic).',
    reason:
      'Stakeholders flagged the first version as "too static" and utility-like for a luxury department store.',
    tradeOff:
      'Requires ongoing editorial photography and merchandising curation instead of low-maintenance text links.',
  },
  {
    num: '03',
    title: 'Decision-Led PDP Information Architecture',
    choice:
      'Ordered the Product Detail Page around the buyer’s natural evaluation sequence: Visual Understanding → Identity & Price → Size & Availability → Trust Signals → Purchase.',
    reason:
      'Flat catalog schemas scatter fit guidance, care, and return policies; high-ticket buyers need confidence signals before committing.',
    tradeOff:
      'Creates a taller vertical PDP scroll on mobile to accommodate Details & Care, Shipping & Returns, Registry, and Complete the Look.',
  },
  {
    num: '04',
    title: 'Bidirectional "Complete the Look" System',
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
  { stat: '2 Guides', label: 'Dedicated Image Size Guide (13 frames) & Motion Guide (15 frames)' },
]

export default function OmariedenCaseStudy({ onBack }) {
  const [navMode, setNavMode] = useState('after')
  const [dirMode, setDirMode] = useState('ltr')

  return (
    <CaseStudyLayout
      title="Omarieden"
      subtitle="0→1 Luxury Retail Platform for Saudi Arabia (116+ Component LTR/RTL System)"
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
      {/* 1. Overview & Live Launch */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <div className="p-5 md:p-6 rounded-2xl bg-accent/10 border border-accent/35 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex items-start gap-3.5">
            <Quote className="text-accent shrink-0 mt-1" size={22} />
            <div>
              <p className="text-white font-medium text-[14px] md:text-[16px] italic">
                &ldquo;This is exactly what we wanted. You did a great job, we loved it. It reflects our physical store digitally.&rdquo;
              </p>
              <p className="text-accent text-[12px] font-semibold mt-1">
                OMARIEDEN · PROJECT STAKEHOLDER (LIVE SINCE NOV 2025)
              </p>
            </div>
          </div>
          <a
            href="https://omarieden.com"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 px-4 py-2 rounded-lg bg-accent text-[#1A1C1E] text-[13px] font-semibold hover:bg-accent-hover transition-colors"
          >
            Visit omarieden.com
          </a>
        </div>

        <div>
          <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white mb-3">
            The 0→1 Challenge
          </h2>
          <p className="text-white/75 text-[15px] md:text-[17px] leading-relaxed">
            Omarieden is a curated physical luxury department store in Saudi Arabia spanning fashion, jewelry, home, and travel. With zero existing website, analytics, or digital IA to inherit, the central question was:{' '}
            <span className="text-white font-medium">
              how do you bring a high-touch physical luxury destination online without it feeling like just another marketplace?
            </span>
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-elevated">
          <img
            src="/omarieden-cover.png"
            alt="Omarieden digital commerce platform overview"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 2. Try It Yourself Interactive Showcase */}
      <section id="try-it" className="scroll-mt-24 space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-wider text-accent font-semibold mb-1.5">
            <Sparkles size={13} />
            Try It Yourself · Before/After Iteration &amp; RTL Toggle
          </span>
          <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
            Compare the Navigation Rebuild &amp; Bilingual LTR/RTL Layout
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Interactive 1: Mega Menu Before/After */}
          <div className="rounded-2xl bg-elevated border border-white/10 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/30">
              <span className="text-[12px] font-semibold text-white">
                Decision 02: Navigation Iteration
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
                        ? 'bg-accent text-[#1A1C1E]'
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
                  <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-[13px] text-white/65 space-y-1.5">
                    <p className="text-white/85 font-medium">Women &gt; Dresses · Tops · Bags</p>
                    <p>Men &gt; Shirts · Tailoring · Accessories</p>
                    <p>Home &gt; Tableware · Textiles</p>
                  </div>
                  <p className="text-[12px] text-amber-300/90">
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
                      <span className="text-[12px] font-semibold text-white">SUMMER STYLES</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#272f22]/70 border border-white/15 flex flex-col justify-end">
                      <span className="text-[10px] uppercase tracking-wider text-white/65">Curated</span>
                      <span className="text-[12px] font-semibold text-white">LINEN SHOP</span>
                    </div>
                  </div>
                  <p className="text-[12px] text-emerald-300">
                    Signed off by stakeholders: pairs category hierarchy, featured brands, and editorial imagery.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Interactive 2: LTR / RTL Component Switch */}
          <div className="rounded-2xl bg-elevated border border-white/10 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/30">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white">
                <Globe size={13} className="text-accent" />
                Component Direction Spec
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
                        ? 'bg-accent text-[#1A1C1E]'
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
                  <span className="text-[12px] text-white/75">
                    {dirMode === 'ltr' ? 'SAR 2,450' : '٢,٤٥٠ ر.س'}
                  </span>
                </div>
                <p className="text-[14px] font-semibold text-white">
                  {dirMode === 'ltr'
                    ? 'Structured Linen Tailored Blazer'
                    : 'سترة كتان مفصلة بتصميم فاخر'}
                </p>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-accent text-[#1A1C1E] text-[11px] font-semibold">
                    {dirMode === 'ltr' ? 'Add to Bag' : 'أضف إلى الحقيبة'}
                  </span>
                  <span className="px-3 py-1.5 rounded-lg border border-white/15 text-white/75 text-[11px]">
                    {dirMode === 'ltr' ? 'Add to Registry' : 'أضف إلى السجل'}
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-white/60 mt-3">
                Built with component-level LTR/RTL alignment toggles in Figma so Arabic rollout doesn&apos;t require rebuilding UI later.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problem & Discovery */}
      <section id="discovery" className="scroll-mt-24 space-y-5">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Discovery Framing &amp; Strategy (Curate → Explore → Validate → Convert)
        </h2>

        <div className="p-5 rounded-2xl bg-elevated border border-white/10 space-y-2">
          <p className="text-[11px] uppercase tracking-wider text-accent font-semibold">
            User Archetype (Client Discovery — Not Quantitative Persona Research)
          </p>
          <p className="text-[14px] text-white/80 leading-relaxed">
            <strong>The Curated Luxury Shopper:</strong>{' '}
            <em>
              &ldquo;When shopping for luxury products, I want to explore multiple trusted brands from one destination, so I can discover what fits my taste and purchase confidently without needing to visit multiple stores.&rdquo;
            </em>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { stage: '01 Curate', desc: 'Establish brand trust: Hero → Categories → Picked Products → Featured Brands' },
            { stage: '02 Explore', desc: 'Multiple discovery paths: Mega Menu, Search, Shop the Look, Categories' },
            { stage: '03 Validate', desc: 'Resolve high-ticket doubt: Fit info, Size Guide, Stock, Shipping & Returns' },
            { stage: '04 Convert', desc: 'Keep checkout focused: Add to Bag → Cart → Order Summary → Checkout' },
          ].map((s) => (
            <div key={s.stage} className="p-4 rounded-2xl bg-elevated border border-white/10">
              <p className="text-accent font-semibold text-[13px] mb-1">{s.stage}</p>
              <p className="text-[13px] text-white/70 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Decisions & Trade-offs */}
      <section id="decisions" className="scroll-mt-24 space-y-5">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Key Decisions &amp; Explicit Trade-offs
        </h2>
        <div className="space-y-4">
          {DECISIONS.map((d) => (
            <div
              key={d.num}
              className="p-5 md:p-6 rounded-2xl bg-elevated border border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-md bg-accent/15 text-accent font-mono text-[12px] font-semibold">
                  {d.num}
                </span>
                <h3 className="font-heading font-bold text-[17px] md:text-[20px] text-white">
                  {d.title}
                </h3>
              </div>
              <p className="text-[14px] text-white/85">
                <strong className="text-white">I chose:</strong> {d.choice}
              </p>
              <p className="text-[14px] text-white/70">
                <strong className="text-white">Because:</strong> {d.reason}
              </p>
              <p className="text-[14px] text-amber-300/90 bg-amber-500/10 border border-amber-500/20 rounded-xl p-3">
                <strong>The trade-off was:</strong> {d.tradeOff}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. System & Governance */}
      <section id="system" className="scroll-mt-24 space-y-5">
        <div className="flex items-center gap-2 text-accent text-[12px] uppercase tracking-wider font-semibold">
          <Layers size={14} />
          The System Behind the Screens
        </div>
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Scalable Design System, Image Governance &amp; Motion Specs
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SYSTEM_STATS.map((item) => (
            <div key={item.stat} className="p-4 rounded-2xl bg-elevated border border-white/10">
              <p className="font-heading font-bold text-[24px] text-accent">{item.stat}</p>
              <p className="text-[13px] text-white/70 mt-1 leading-relaxed">{item.label}</p>
            </div>
          ))}
        </div>

        <p className="text-[14px] text-white/75 leading-relaxed">
          Paired <strong>Baskerville</strong> and <strong>Bricolage Grotesque</strong> with an ADA-checked color palette (Maroon, Olive, Sandstone, Ochre, Dark Olive), wrote a 13-frame <strong>Image Size Guide</strong> so multi-photographer catalog uploads stay visually consistent, and documented a 15-frame <strong>Motion Guide</strong> for developer handoff.
        </p>
      </section>

      {/* 6. Role & Collaboration */}
      <section id="collaboration" className="scroll-mt-24 space-y-4">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          End-to-End Ownership &amp; Cross-Functional Delivery
        </h2>
        <div className="p-5 md:p-6 rounded-2xl bg-elevated border border-white/10 text-[14px] text-white/80 leading-relaxed">
          As the <strong>sole UX/UI designer</strong>, I owned IA, user flows, high-fidelity UI across Desktop/Tablet/Mobile, the <strong>116+ component LTR/RTL design system</strong> (with English/Arabic variants on every card), Image &amp; Motion specs, and engineering handoff. I partnered directly with the PM, developers, QA, translator, and client stakeholders—presenting design rationale directly and reviewing live staging builds against Figma through launch.
        </div>
      </section>

      {/* 7. Outcome & Honest Status */}
      <section id="validation" className="scroll-mt-24 space-y-4">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Outcome &amp; Where This Stands, Honestly
        </h2>
        <div className="p-5 md:p-6 rounded-2xl bg-elevated border border-white/10 space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
            <p className="text-[14px] text-white/85">
              <strong>Shipped Live:</strong> Launched at{' '}
              <a
                href="https://omarieden.com"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline"
              >
                omarieden.com
              </a>{' '}
              in November 2025 with a 116+ component foundation, complete discovery-to-checkout flow, and stakeholder sign-off.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={18} />
            <p className="text-[14px] text-white/70">
              <strong>What Remains Unproven / Next Phase:</strong> No public traffic or conversion analytics are available to share (and none are invented here). Quantitative user testing was not run during the 0→1 sprint, and while LTR/RTL component architecture is ready, full Arabic translation and RTL QA remain the next rollout phase.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  )
}
