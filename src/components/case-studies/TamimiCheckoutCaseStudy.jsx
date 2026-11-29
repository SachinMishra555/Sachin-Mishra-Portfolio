import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'

const TOC = [
  { id: 'overview', label: 'At a Glance & Constraints' },
  { id: 'principles', label: 'Design Principles' },
  { id: 'decisions', label: 'Decisions & Trade-offs' },
  { id: 'validation', label: 'Honest Validation Status' },
]

const PRINCIPLES = [
  {
    title: 'Prevent Surprises',
    desc: 'Surface fees, delivery slots, and stock limits before the user commits to tapping Place Order.',
  },
  {
    title: 'Show Consequences',
    desc: 'Warn clearly when switching fulfilment (Delivery ↔ Pickup) will affect item availability or time slots.',
  },
  {
    title: 'Reveal Detail Progressively',
    desc: 'Keep the primary checkout scannable while tucking secondary edits (address, wallet, notes) into focused bottom sheets.',
  },
  {
    title: 'Always Give a Way Forward',
    desc: 'Provide practical fallbacks—including local phone-call substitution—when an item goes out of stock.',
  },
]

const DECISIONS = [
  {
    num: '01',
    title: 'Single-Screen Checkout Over Multi-Step Wizard',
    choice:
      'Consolidated address, fulfilment slot, substitution preference, payment (including Themari wallet), and order summary onto one scrollable screen.',
    reason:
      'Grocery shoppers already spend time building large carts; forcing them through 4 separate steps increases drop-off and hides the final total until the end.',
    tradeOff:
      'Creates a denser vertical screen that requires disciplined visual hierarchy and progressive bottom sheets.',
  },
  {
    num: '02',
    title: 'Explicit Warning Before Fulfilment Switching',
    choice:
      'Added a confirmation prompt before switching between Delivery and Pickup whenever cart items or time slots are affected.',
    reason:
      'Silent resets frustrate users who just spent 10 minutes selecting groceries.',
    tradeOff:
      'Adds one extra confirmation modal when switching modes, trading speed for zero accidental cart loss.',
  },
  {
    num: '03',
    title: 'Phone-Call Substitution Option',
    choice:
      'Included "Call me for substitutions" alongside automatic replacement or refund options.',
    reason:
      'In Saudi Arabian grocery retail, shoppers expect direct human confirmation for fresh produce and household staples.',
    tradeOff:
      'Creates operational call overhead for store pickers compared to fully automated substitution rules.',
  },
]

export default function TamimiCheckoutCaseStudy({ onBack }) {
  return (
    <CaseStudyLayout
      title="Tamimi Markets — Checkout"
      subtitle="Making Mobile Grocery Checkout Predictable (iOS)"
      badge="In Development · Explicit Trade-offs & Honest Validation"
      onBack={onBack}
      toc={TOC}
      meta={[
        { label: 'Role', value: 'Product Designer (UX/UI)' },
        { label: 'Client', value: 'Tamimi Markets (Saudi Arabia)' },
        { label: 'Window', value: '1-Week Flow Sprint' },
        { label: 'Platform', value: 'iOS Mobile App' },
        { label: 'Status', value: 'In Development' },
      ]}
      secondaryLinks={[
        {
          label: 'Inspect Figma File',
          href: 'https://www.figma.com/design/dmrmqZ6XM4CdeY8qZEub9j/Mobile-App--Developer-Handoff--?node-id=169-2788&t=g0fQZOERUoMO3vEd-1',
        },
      ]}
    >
      {/* 1. Overview & Constraints */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <div>
          <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white mb-3">
            Context &amp; Real-World Constraints
          </h2>
          <p className="text-white/75 text-[15px] md:text-[17px] leading-relaxed">
            Designed from scratch for Tamimi Markets&apos; iOS grocery app within a tight{' '}
            <strong className="text-white">1-week design window</strong>. Because there was no legacy Tamimi checkout to audit, every safeguard had to balance clarity against delivery-sprint speed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-elevated border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-accent mb-1">Scope</p>
            <p className="text-[14px] text-white/80">
              English, mobile-first checkout flow; Arabic / RTL localization deferred to a subsequent phase.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-elevated border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-accent mb-1">Baseline</p>
            <p className="text-[14px] text-white/80">
              Built from scratch with no prior analytics baseline—focused on eliminating late-stage fulfilment surprises.
            </p>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-elevated max-h-[460px]">
          <video
            src="/quick-commerce-cover.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. Design Principles */}
      <section id="principles" className="scroll-mt-24 space-y-5">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          4 Principles Guiding the Flow
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="p-5 rounded-2xl bg-elevated border border-white/10">
              <h3 className="font-heading font-bold text-[17px] text-white mb-1.5">{p.title}</h3>
              <p className="text-[13px] md:text-[14px] text-white/70 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Decisions & Trade-offs */}
      <section id="decisions" className="scroll-mt-24 space-y-5">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Every Safeguard Costs Something: Decisions &amp; Trade-offs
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

      {/* 4. Honest Validation */}
      <section id="validation" className="scroll-mt-24 space-y-4">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Where This Stands, Honestly
        </h2>
        <div className="p-5 md:p-6 rounded-2xl bg-elevated border border-white/10 space-y-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={18} />
            <p className="text-[14px] text-white/80">
              <strong>Validation Status:</strong> In development — not yet launched or validated with live usability testing. Goals (faster completion, fewer accidental slot resets, clearer substitution handling) are{' '}
              <strong>design hypotheses, not measured outcomes</strong>.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
            <p className="text-[14px] text-white/75">
              <strong>Next Verification Step:</strong> Run moderated usability tests on fulfilment switching and Themari wallet selection once the staging build is ready.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  )
}
