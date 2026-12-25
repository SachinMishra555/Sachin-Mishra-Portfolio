import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Pause, PhoneCall, Play, ShoppingBag, Smartphone, Sparkles, Wallet } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'
import MobileScreenGrid from './MobileScreenGrid'

const TOC = [
  { id: 'overview', label: 'Overview & 30-sec tour' },
  { id: 'screens', label: 'Real mobile screens' },
  { id: 'problem', label: 'Brief, stakes & reframe' },
  { id: 'principles', label: 'Design principles' },
  { id: 'decisions', label: 'Decisions & edge cases' },
  { id: 'try-it', label: 'Try it yourself' },
  { id: 'role-clarity', label: 'Role clarity' },
  { id: 'results', label: 'Live launch & honesty' },
]

const CHECKOUT_SCREENS = [
  {
    src: '/tamimi-checkout-delivery.png',
    title: '01 · Delivery Checkout',
    tag: 'Main flow',
  },
  {
    src: '/tamimi-checkout-schedule.png',
    title: '02 · Delivery Slot Sheet',
    tag: 'Schedule picker',
  },
  {
    src: '/tamimi-checkout-substitution.png',
    title: '03 · Substitution Rules',
    tag: 'Out-of-stock',
  },
  {
    src: '/tamimi-checkout-payment.png',
    title: '04 · Payment & Themari',
    tag: 'Wallet & card',
  },
]

const APP_SCREENS = [
  {
    src: '/tamimi-app-home.png',
    title: 'Home & Discovery',
    tag: 'Full app scope',
  },
  {
    src: '/tamimi-app-pdp.png',
    title: 'Product Details (PDP)',
    tag: 'Services & weight',
  },
  {
    src: '/tamimi-app-cart.png',
    title: 'Active Cart',
    tag: 'Substitution note',
  },
  {
    src: '/tamimi-app-tracking.png',
    title: 'Live Order Tracking',
    tag: 'Post-checkout',
  },
]

const EDGE_STATES = [
  {
    state: 'Delivery ↔ Store Pickup switch',
    trigger: 'Shopper taps Pickup after building a Delivery basket',
    uiRule: 'Show explicit Warning-bottom-sheet + Cart-change-summary before resetting unavailable items or time slots.',
  },
  {
    state: 'Item out of stock during picking',
    trigger: 'Fresh produce or dairy runs out after order placement',
    uiRule: 'Honor shopper’s selected rule: Call me for substitutions, Auto-replace similar (capped), or Refund.',
  },
  {
    state: 'Delivery slot expires or fills up',
    trigger: 'Reserved time window closes before Place Order',
    uiRule: 'Block submission inline and open Schedule-delivery-bottom-sheet with the next available slot.',
  },
  {
    state: 'Themari Wallet partial / low balance',
    trigger: 'Loyalty balance covers only part of basket total',
    uiRule: 'Deduct available Themari points cleanly and show remaining balance due on Apple Pay / Mada / Card.',
  },
]

const TLDR = [
  {
    label: 'Problem',
    value: 'Grocery shoppers drop off when delivery slots, stock rules, and wallet totals appear late in checkout.',
  },
  {
    label: 'My role',
    value: 'Solo designer across the full Tamimi app from scratch; 1 Manager, 8 Developers, daily client standups.',
  },
  {
    label: 'The decision',
    value: 'Built a single-screen checkout with fulfilment-switch warnings and phone-call substitution.',
  },
  {
    label: 'Shipped',
    value: 'Live on Google Play Store & Apple App Store (com.zopsmart.scarlet).',
  },
  {
    label: 'Outcome',
    value: 'Shipped end-to-end grocery checkout; post-launch conversion analytics remain internal to client.',
  },
]

const STAGES_30S = [
  {
    id: '01',
    title: 'Client PRD & sprint',
    metric: '1-week checkout window',
    summary:
      'Client handed over upfront research and a full PRD. Built from scratch in daily standups with Tamimi stakeholders and 8 developers.',
    anchor: '#problem',
    cta: 'See constraints',
  },
  {
    id: '02',
    title: 'Safeguard trade-offs',
    metric: '3 core protections',
    summary:
      'Single-screen summary, explicit Delivery ↔ Pickup reset warnings, and local phone-call substitution for fresh groceries.',
    anchor: '#decisions',
    cta: 'Read decisions',
  },
  {
    id: '03',
    title: 'Live in Saudi Arabia',
    metric: 'iOS & Play Store',
    summary:
      'Adopted Tamimi’s brand design system and Themari loyalty wallet; shipped live to shoppers across Saudi Arabia.',
    anchor: '#try-it',
    cta: 'Try the checkout',
  },
]

const PRINCIPLES = [
  {
    principle: 'Prevent surprises',
    ui: 'Surface delivery fees, time slots, and stock limits before the user taps Place Order.',
  },
  {
    principle: 'Show consequences',
    ui: 'Warn clearly before switching Delivery ↔ Pickup whenever cart items or time slots will reset.',
  },
  {
    principle: 'Reveal detail progressively',
    ui: 'Keep the main checkout scannable while tucking address, Themari wallet, and notes into bottom sheets.',
  },
  {
    principle: 'Always give a way forward',
    ui: 'Offer phone-call substitution, auto-replace, or refund options when fresh items go out of stock.',
  },
]

const DECISIONS = [
  {
    num: '01',
    title: 'Single-screen checkout over a multi-step wizard',
    choice:
      'Consolidated address, fulfilment slot, substitution rule, Themari wallet/payment, and order total onto one scrollable screen.',
    reason:
      'Grocery shoppers build large baskets; forcing 4 separate steps increases drop-off and hides the final total until the end.',
    tradeOff:
      'Creates a denser vertical screen that relies on strict hierarchy and bottom sheets for secondary edits.',
  },
  {
    num: '02',
    title: 'Explicit warning before fulfilment switching',
    choice:
      'Added a confirmation prompt before switching between Delivery and Store Pickup whenever cart stock or slots change.',
    reason:
      'Silent cart or slot resets frustrate shoppers who spent 10 minutes building a weekly grocery basket.',
    tradeOff:
      'Adds one extra confirmation modal when switching modes, trading speed for zero accidental data loss.',
  },
  {
    num: '03',
    title: 'Phone-call substitution option for fresh items',
    choice:
      'Included "Call me for substitutions" alongside automatic replacement or refund.',
    reason:
      'In Saudi Arabian grocery retail, shoppers expect direct human confirmation for fresh produce and household staples.',
    tradeOff:
      'Creates operational phone-call overhead for store pickers compared to fully automated substitution.',
  },
]

export default function TamimiCheckoutCaseStudy({ onBack }) {
  const [stageIdx, setStageIdx] = useState(2)
  const [videoPlaying, setVideoPlaying] = useState(true)
  const [fulfilment, setFulfilment] = useState('delivery')
  const [pendingSwitch, setPendingSwitch] = useState(null)
  const [subRule, setSubRule] = useState('call')
  const [useThemari, setUseThemari] = useState(true)
  const [placed, setPlaced] = useState(false)

  const activeStage = STAGES_30S[stageIdx]
  const baseSubtotal = 248
  const deliveryFee = fulfilment === 'delivery' ? 15 : 0
  const walletDiscount = useThemari ? 25 : 0
  const total = baseSubtotal + deliveryFee - walletDiscount

  const handleFulfilmentClick = (nextMode) => {
    if (nextMode === fulfilment) return
    setPendingSwitch(nextMode)
  }

  return (
    <CaseStudyLayout
      title="Tamimi Markets — Checkout"
      subtitle="Designing a predictable mobile grocery checkout from scratch for Saudi Arabia’s Tamimi Markets."
      badge="Live on Play Store & App Store · Solo Designer (Full App)"
      onBack={onBack}
      toc={TOC}
      tldr={TLDR}
      railMeta={[
        { label: 'Client', value: 'Tamimi Markets (KSA)' },
        { label: 'Agency', value: 'Skyview Smart Solutions' },
        { label: 'Scope', value: 'Full App · Checkout Focus' },
        { label: 'Status', value: 'Live (Play & App Store)' },
      ]}
      meta={[
        { label: 'Role', value: 'Solo Product Designer' },
        { label: 'Team', value: '1 Manager · 8 Developers' },
        { label: 'Sprint', value: '1-week checkout flow' },
        { label: 'System', value: 'Tamimi Brand & Themari' },
        { label: 'Status', value: 'Live (com.zopsmart.scarlet)' },
      ]}
      secondaryLinks={[
        {
          label: 'Google Play Store',
          href: 'https://play.google.com/store/apps/details?id=com.zopsmart.scarlet&hl=en_IN',
        },
        {
          label: 'Figma file',
          href: 'https://www.figma.com/design/dmrmqZ6XM4CdeY8qZEub9j/Mobile-App--Developer-Handoff--?node-id=169-2788&t=g0fQZOERUoMO3vEd-1',
        },
      ]}
    >
      {/* 1. Overview & 30-second tour */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        {/* Live App Store / Play Store Callout */}
        <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
          <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Smartphone className="text-accent shrink-0 mt-1" size={20} />
              <div>
                <p className="text-sm font-semibold text-white">
                  Shipped &amp; live on Google Play Store and Apple App Store
                </p>
                <p className="text-xs md:text-sm text-white/65 mt-1">
                  Built the entire Tamimi Markets D2C grocery app from scratch; this case study focuses on the checkout architecture.
                </p>
              </div>
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=com.zopsmart.scarlet&hl=en_IN"
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center justify-center h-9 px-4 rounded-[8px] bg-accent text-[#141518] text-xs font-semibold hover:bg-accent-hover active:translate-y-[1px] transition-all"
            >
              View on Play Store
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
                From client PRD to a live Saudi grocery checkout flow.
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
                      className={`px-3 py-3 text-left border-r last:border-r-0 border-white/10 transition-colors duration-200 cursor-pointer ${
                        active ? 'bg-white/[0.07] text-white' : 'text-white/50 hover:text-white/80'
                      }`}
                    >
                      <span className={`text-[11px] font-mono block ${active ? 'text-accent' : 'text-white/35'}`}>
                        {stage.id}
                      </span>
                      <span className="text-xs md:text-sm font-medium block truncate">
                        {stage.title}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2 max-w-[500px]">
                  <p className="text-lg font-heading font-bold text-accent">
                    {activeStage.metric}
                  </p>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {activeStage.summary}
                  </p>
                </div>
                <a
                  href={activeStage.anchor}
                  className="shrink-0 inline-flex items-center justify-center h-9 px-4 rounded-[8px] border border-white/15 text-xs font-medium text-white hover:border-accent hover:text-accent active:translate-y-[1px] transition-all"
                >
                  {activeStage.cta}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Product Walkthrough Video (20px outer - 4px padding = 16px inner) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-white/55">Checkout interaction preview</p>
            <button
              type="button"
              onClick={() => {
                const vid = document.getElementById('tamimi-video')
                if (!vid) return
                if (vid.paused) {
                  vid.play()
                  setVideoPlaying(true)
                } else {
                  vid.pause()
                  setVideoPlaying(false)
                }
              }}
              className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white cursor-pointer"
            >
              {videoPlaying ? <Pause size={12} /> : <Play size={12} />}
              {videoPlaying ? 'Pause clip' : 'Play clip'}
            </button>
          </div>
          <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
            <div className="rounded-[16px] overflow-hidden border border-white/[0.06] bg-[#0E1015] max-h-[440px]">
              <video
                id="tamimi-video"
                src="/quick-commerce-cover.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Real Mobile Screens (2x PNGs from Figma inside iOS frames) */}
      <section id="screens" className="scroll-mt-24 space-y-12 pt-2">
        <MobileScreenGrid
          eyebrow="Tamimi Checkout · 2× Figma exports"
          title="Key checkout screens & bottom sheets"
          description="Exported directly from the developer handoff file. Click any phone to inspect the full-height screen."
          screens={CHECKOUT_SCREENS}
        />

        <MobileScreenGrid
          eyebrow="End-to-End App Context · Solo Designer"
          title="Selected screens across the full Tamimi app"
          description="Beyond checkout, I designed the end-to-end shopper journey from home discovery and PDP services to cart and live order tracking."
          screens={APP_SCREENS}
        />
      </section>

      {/* 3. The Problem, Stakes & Brief vs. Frame */}
      <section id="problem" className="scroll-mt-24 space-y-5">
        <p className="text-xs font-medium text-white/45">Problem framing &amp; constraints</p>
        <h2 className="font-heading font-bold text-2xl md:text-[30px] leading-tight text-white">
          Weekly grocery baskets break when slots, stock, and wallet totals appear too late.
        </h2>
        <p className="text-base text-white/75 leading-relaxed">
          Tamimi Markets handed over upfront research and a full product requirements document (PRD), reviewed daily in standups with client stakeholders inside a 1-week checkout sprint. Shoppers building large weekly baskets in Saudi Arabia needed confidence that switching between Delivery and Store Pickup wouldn&apos;t silently wipe their cart, that fresh items had clear substitution rules, and that their Themari loyalty balance applied transparently before tapping Place Order.
        </p>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/50">
                  <th className="px-4 py-2.5">Client PRD brief</th>
                  <th className="px-4 py-2.5">How we framed the design</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr>
                  <td className="px-4 py-4 text-white/75 leading-relaxed align-top border-r border-white/10 sm:w-1/2">
                    Deliver the complete Tamimi grocery checkout flow (delivery, store pickup, scheduling, substitutions, and Themari loyalty) from the client PRD within a 1-week sprint.
                  </td>
                  <td className="px-4 py-4 text-white/85 leading-relaxed align-top sm:w-1/2">
                    Instead of a 4-step wizard that hides fees and stock rules until the end, consolidate core decisions onto one scannable screen and isolate secondary edits and reset warnings in bottom sheets.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Design Principles (Untitled UI 1px-divided table) */}
      <section id="principles" className="scroll-mt-24 space-y-4">
        <p className="text-xs font-medium text-white/45">Design principles</p>
        <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white">
          Four rules guiding the checkout flow
        </h2>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/50">
                  <th className="px-4 py-2.5">Principle</th>
                  <th className="px-4 py-2.5">How it shows up in UI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {PRINCIPLES.map((p) => (
                  <tr key={p.principle} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-4 font-medium text-white sm:whitespace-nowrap align-top">
                      {p.principle}
                    </td>
                    <td className="px-4 py-4 text-white/75 leading-relaxed">{p.ui}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Decisions, Trade-offs & Edge Cases */}
      <section id="decisions" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-white/45">Design decisions</p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Every safeguard costs something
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
                <span className="text-white/50 font-medium">Choice: </span>
                {d.choice}
              </p>
              <p className="text-sm md:text-[15px] text-white/70 leading-relaxed">
                <span className="text-white/50 font-medium">Why: </span>
                {d.reason}
              </p>
              <p className="text-sm text-amber-200/90 bg-amber-500/[0.07] border border-amber-500/20 rounded-[8px] px-4 py-3 leading-relaxed">
                <span className="font-medium">Trade-off: </span>
                {d.tradeOff}
              </p>
            </article>
          ))}
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-heading font-semibold text-lg text-white">
            UI states &amp; edge cases handled
          </h3>
          <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/50">
                    <th className="px-4 py-2.5">State / edge case</th>
                    <th className="px-4 py-2.5">Trigger</th>
                    <th className="px-4 py-2.5">UI behavior</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {EDGE_STATES.map((row) => (
                    <tr key={row.state} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3.5 font-medium text-white sm:whitespace-nowrap align-top">
                        {row.state}
                      </td>
                      <td className="px-4 py-3.5 text-white/65 align-top">{row.trigger}</td>
                      <td className="px-4 py-3.5 text-white/80 leading-relaxed align-top">{row.uiRule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Try It Yourself Interactive Checkout Simulator */}
      <section id="try-it" className="scroll-mt-24 space-y-4">
        <div>
          <p className="text-xs font-medium text-white/45 flex items-center gap-1.5">
            <Sparkles size={13} className="text-accent" />
            Interactive sandbox
          </p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Test the checkout safeguards yourself
          </h2>
          <p className="text-sm text-white/60 mt-1">
            Switch between Delivery and Pickup to trigger the slot-reset warning, choose a substitution rule, and apply the Themari wallet.
          </p>
        </div>

        <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
          <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] p-5 space-y-5 relative">
            {/* Fulfilment Switch */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <ShoppingBag size={16} className="text-accent" />
                <span className="text-sm font-medium text-white">Fulfilment mode</span>
              </div>
              <div className="flex gap-1 p-1 rounded-[12px] bg-white/[0.04] border border-white/10">
                {[
                  { id: 'delivery', label: 'Delivery (SAR 15)' },
                  { id: 'pickup', label: 'Store pickup (Free)' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleFulfilmentClick(m.id)}
                    className={`h-8 px-3 rounded-[8px] text-xs font-medium transition-all cursor-pointer ${
                      fulfilment === m.id
                        ? 'bg-accent text-[#141518]'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Warning Modal on Fulfilment Switch */}
            {pendingSwitch && (
              <div className="p-4 rounded-[12px] bg-amber-500/10 border border-amber-400/40 space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="text-amber-300 shrink-0 mt-0.5" size={16} />
                  <div>
                    <p className="text-sm font-medium text-white">
                      Switch to {pendingSwitch === 'pickup' ? 'Store pickup' : 'Delivery'}?
                    </p>
                    <p className="text-xs text-white/70 mt-1">
                      Changing fulfilment mode will clear your current time slot (4:00–6:00 PM) and re-check fresh produce stock.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setPendingSwitch(null)}
                    className="h-8 px-3 rounded-[8px] border border-white/15 text-xs text-white/75 hover:text-white cursor-pointer"
                  >
                    Keep {fulfilment}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFulfilment(pendingSwitch)
                      setPendingSwitch(null)
                      setPlaced(false)
                    }}
                    className="h-8 px-3 rounded-[8px] bg-accent text-[#141518] text-xs font-semibold cursor-pointer"
                  >
                    Confirm switch
                  </button>
                </div>
              </div>
            )}

            {/* Substitution Preference */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-white/55 flex items-center gap-1.5">
                <PhoneCall size={13} className="text-accent" />
                If an item is out of stock
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'call', label: 'Call me for substitutions' },
                  { id: 'auto', label: 'Auto-replace similar' },
                  { id: 'refund', label: 'Refund unavailable item' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSubRule(opt.id)
                      setPlaced(false)
                    }}
                    className={`p-3 rounded-[12px] border text-left text-xs font-medium transition-all cursor-pointer ${
                      subRule === opt.id
                        ? 'bg-accent/15 border-accent text-white'
                        : 'bg-white/[0.02] border-white/10 text-white/65 hover:border-white/25'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Themari Wallet & Order Summary */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setUseThemari((v) => !v)
                  setPlaced(false)
                }}
                className={`inline-flex items-center gap-2 h-9 px-3 rounded-[8px] border text-xs font-medium cursor-pointer transition-all ${
                  useThemari
                    ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                    : 'border-white/15 text-white/70'
                }`}
              >
                <Wallet size={13} />
                {useThemari ? 'Themari Wallet applied (-SAR 25)' : 'Apply Themari Wallet (-SAR 25)'}
              </button>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-[11px] text-white/45">Total ({fulfilment})</p>
                  <p className="text-base font-heading font-bold text-white">SAR {total}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlaced(true)}
                  className="h-9 px-4 rounded-[8px] bg-accent text-[#141518] text-xs font-semibold hover:bg-accent-hover active:translate-y-[1px] transition-all cursor-pointer"
                >
                  {placed ? 'Order simulated ✓' : 'Place order'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Role Clarity & AI Honesty */}
      <section id="role-clarity" className="scroll-mt-24 space-y-4">
        <p className="text-xs font-medium text-white/45">Role clarity</p>
        <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white">
          Solo design ownership across a 9-person delivery team
        </h2>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/50">
                <th className="px-4 py-2.5">Owner</th>
                <th className="px-4 py-2.5">Responsibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm">
              <tr>
                <td className="px-4 py-4 font-medium text-accent whitespace-nowrap align-top">
                  Solo designer (Me)
                </td>
                <td className="px-4 py-4 text-white/85 leading-relaxed">
                  Designed the entire Tamimi Markets mobile application from scratch—translating the client PRD into IA, user flows, checkout architecture, edge states, and developer handoff while adopting Tamimi&apos;s brand system.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-4 font-medium text-white whitespace-nowrap align-top">
                  Client &amp; 1 Manager
                </td>
                <td className="px-4 py-4 text-white/75 leading-relaxed">
                  Tamimi Markets stakeholders supplied upfront research and the full requirements document; reviewed progress in daily standups with 1 delivery manager.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-4 font-medium text-white whitespace-nowrap align-top">
                  8 Developers
                </td>
                <td className="px-4 py-4 text-white/75 leading-relaxed">
                  Built the production iOS and Android apps (powered by ZopSmart retail infrastructure) and integrated Themari wallet and store-slot APIs.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-4 font-medium text-white/60 whitespace-nowrap align-top">
                  AI usage
                </td>
                <td className="px-4 py-4 text-white/65 leading-relaxed">
                  Minimal AI used in UI design—this was a human-led sprint grounded directly in Tamimi&apos;s established brand system and client PRD.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. Live Launch & Honesty */}
      <section id="results" className="scroll-mt-24 space-y-4">
        <p className="text-xs font-medium text-white/45">Outcome &amp; transparency</p>
        <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white">
          Live on iOS &amp; Android, with honest metric boundaries
        </h2>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] p-5 space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={17} />
            <p className="text-white/85">
              <strong>Verified Live App:</strong> Published on{' '}
              <a
                href="https://play.google.com/store/apps/details?id=com.zopsmart.scarlet&hl=en_IN"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline"
              >
                Google Play Store (com.zopsmart.scarlet)
              </a>{' '}
              and Apple App Store for shoppers across Saudi Arabia.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={17} />
            <p className="text-white/65">
              <strong>What Remains Private:</strong> Post-launch checkout conversion and order-volume analytics are internal to Tamimi Markets and not publicly disclosed—so no fabricated metrics are claimed here.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  )
}
