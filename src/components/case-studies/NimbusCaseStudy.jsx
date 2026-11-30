import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Cpu, Package, ShieldAlert, Sparkles } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'

const TOC = [
  { id: 'overview', label: 'At a Glance & Problem' },
  { id: 'try-it', label: 'Try It Yourself (Interactive)' },
  { id: 'agent-ready', label: 'Agent-Ready Figma MCP' },
  { id: 'decisions', label: 'Decisions & Trade-offs' },
  { id: 'ai-control', label: 'Role Clarity: AI vs. Me' },
  { id: 'tradeoffs', label: 'Benefits vs. Complexities' },
  { id: 'validation', label: 'Honest Validation Status' },
]

const SIZES = [
  { id: 'a4', label: 'A4 Envelope', dims: '32 × 24 × 2 cm', maxKg: 'Up to 1 kg', docsEligible: true },
  { id: 'books', label: '2 Books', dims: '26 × 20 × 10 cm', maxKg: 'Up to 3 kg', docsEligible: false },
  { id: 'shoe', label: 'Shoe Box', dims: '34 × 22 × 13 cm', maxKg: 'Up to 5 kg', docsEligible: false },
  { id: 'moving', label: 'Moving Box', dims: '50 × 40 × 40 cm', maxKg: 'Up to 70 kg', docsEligible: false },
]

const SPECIAL_ITEMS = [
  {
    id: 'docs',
    label: 'Documents Only',
    badge: 'Fast-Track',
    rule: 'Bypasses detailed customs & special goods screening for faster airport processing.',
    requiresAck: false,
  },
  {
    id: 'li-ion',
    label: 'Phone / Lithium Battery (UN 3481)',
    badge: 'IATA DGR · ICSRs',
    rule: 'Requires Inner Container Shipping Requirements (ICSRs) check and mandatory safety T&C acceptance.',
    requiresAck: true,
  },
  {
    id: 'bio',
    label: 'Medical / Biological (UN 3373)',
    badge: 'PI 650 Required',
    rule: 'Requires Packing Instruction PI 650 document upload and temperature-sensitive declaration.',
    requiresAck: true,
  },
  {
    id: 'fragile',
    label: 'Fragile Items',
    badge: 'Protective Packaging',
    rule: 'Recommends tamper-proof hard container with air pillows to minimize transit breakage.',
    requiresAck: true,
  },
]

const AGENT_METRICS = [
  { stat: '18 / 22 / 13', label: 'Primitives, semantic color tokens & Exo 2 text styles created from 0' },
  { stat: '2,276', label: 'Fills (2,106) & strokes (170) bound to semantic tokens, replacing 28 loose hexes' },
  { stat: '3,137', label: 'Corner radii (524), gaps (1,389) & paddings (1,224) bound to spacing/radius tokens' },
  { stat: '29 / 29', label: 'Screens renamed from generic "NimbusHome" to screen/<route>--<state>' },
  { stat: '82 nodes', label: 'iOS device chrome flagged do-not-build (~800 noise nodes stripped from MCP payload)' },
  { stat: '34 notes', label: 'Dev Mode annotations added for routes, enums, validation, and safe areas' },
]

const DECISIONS = [
  {
    num: '01',
    title: 'Assistive Object Sizing + Mandatory Upfront Weight',
    choice:
      'Replaced blank L×W×H inputs with real-life visual references (A4 Envelope, 2 Books, Shoe Box, Moving Box) paired with a mandatory weight field (up to 70 kg).',
    reason:
      'Ad-hoc consumers rarely carry measuring tapes, while airline belly-hold pricing and load planning break if weight is deferred to checkout.',
    tradeOff:
      'Adds a required weight step early in the flow and constrains unusual shapes to fallback manual entry.',
  },
  {
    num: '02',
    title: 'Documents-Only Fast-Track Toggle',
    choice:
      'Added a dedicated "Shipment contains exclusively Documents" toggle right before special-item screening.',
    reason:
      'Document senders should not wade through battery, biological, and customs declarations designed for physical goods.',
    tradeOff:
      'Relies on honest user declaration at booking, requiring quick visual verification at drop-off.',
  },
  {
    num: '03',
    title: 'Guided IATA Dangerous Goods & Special Items Screening',
    choice:
      'Built explicit classification cards (UN 3481 Li-ion, UN 3373 Biologicals, Dry Ice, Class 3) with Packing Instruction (PI 650) uploads and mandatory T&C checklists.',
    reason:
      'Consumers confuse passenger cabin bans with airline cargo rules; hiding compliance until airport arrival causes rejected parcels.',
    tradeOff:
      'Introduces deliberate regulatory friction and document-upload steps that slow down bookings for restricted items.',
  },
  {
    num: '04',
    title: 'Two-Tier Service + Multi-Package Upsell + Tiered Packaging',
    choice:
      'Separated Basic (airport drop & pickup) from Premium (door-to-door), offered Basic (₹900) vs. Premium (₹1,400) packaging, and added a 75%-off multi-package upsell with individual vs. merged tracking IDs.',
    reason:
      'Lets price-sensitive senders leverage low-cost airline routes while giving high-value senders door-to-door convenience and tamper-proof protection.',
    tradeOff:
      'More configuration choices before checkout, and offering merged vs. split tracking IDs increases backend shipment grouping complexity.',
  },
]

export default function NimbusCaseStudy({ onBack }) {
  const [sizeId, setSizeId] = useState('shoe')
  const [itemId, setItemId] = useState('li-ion')
  const [serviceTier, setServiceTier] = useState('basic')
  const [packagingTier, setPackagingTier] = useState('premium')
  const [secondPkg, setSecondPkg] = useState(false)
  const [mergeTracking, setMergeTracking] = useState(true)
  const [ackAccepted, setAckAccepted] = useState(true)

  const selectedSize = SIZES.find((s) => s.id === sizeId) || SIZES[2]
  const selectedItem = SPECIAL_ITEMS.find((i) => i.id === itemId) || SPECIAL_ITEMS[1]
  const packPrice = packagingTier === 'premium' ? 1400 : 900
  const baseServiceCost = serviceTier === 'premium' ? 1200 : 650
  const multiPkgCost = secondPkg ? Math.round(baseServiceCost * 0.25) : 0
  const estimatedTotal = baseServiceCost + packPrice + multiPkgCost
  const canProceed = !selectedItem.requiresAck || ackAccepted

  return (
    <CaseStudyLayout
      title="Nimbus Mobile App"
      subtitle="Airline Belly-Hold Courier for iOS · Agent-Ready Figma MCP System"
      badge="Includes AI Workflow · 29 Agent-Ready Screens · 6-Week Concept Sprint"
      onBack={onBack}
      toc={TOC}
      meta={[
        { label: 'Role', value: 'Product Designer (iOS)' },
        { label: 'Stakeholders', value: 'Client · PM · Developers' },
        { label: 'Timeline', value: '6-Week Sprint' },
        { label: 'AI Workflow', value: 'Agent-Ready Figma MCP' },
        { label: 'Status', value: 'Concept Sprint (Pre-Testing)' },
      ]}
      secondaryLinks={[
        {
          label: 'Inspect Figma File',
          href: 'https://www.figma.com/design/g4YGAG0SkiL80YjJ1PlUV2/Nimbus-Mobile-App?node-id=0-1&p=f&t=wM5op2ispFs1VyTD-0',
        },
        {
          label: 'View Figma Slides',
          href: 'https://www.figma.com/deck/d8tOUUrTFdthdaujcfjYI4/Case-Study-Nimbus?node-id=1-42&viewport=74%2C10%2C0.38&t=WwNaYrLtHhSiFTFh-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
        },
      ]}
    >
      {/* 1. Overview & Problem */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <div>
          <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white mb-3">
            The Problem &amp; Opportunity
          </h2>
          <p className="text-white/75 text-[15px] md:text-[17px] leading-relaxed">
            Sending a smartphone (lithium-ion battery) or fragile urgent parcel through traditional consumer couriers in India often hits ground-transport delays, opaque packaging rules, and restrictive air-freight rejections. Meanwhile, low-cost domestic airlines already run high-frequency flights with underutilized belly-hold cargo capacity (<strong>AFTK</strong>). Nimbus explores how an airline could offer a consumer-friendly{' '}
            <span className="text-white font-medium">&ldquo;next flight out&rdquo; courier experience</span>{' '}
            while turning regulatory compliance into a guided mobile flow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-elevated border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-accent font-semibold mb-1.5">
              Research Basis (Honest Scope)
            </p>
            <p className="text-[13px] md:text-[14px] text-white/75 leading-relaxed">
              Triggered by personal friction shipping a phone, followed by competitive benchmarking across <strong>DHL, FedEx, UPS</strong>, and domestic airline cargo arms—uncovering 4 core pain points: slow delivery, high urgent pricing, confusing packaging rules, and unclear Li-ion/fragile restrictions.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-elevated border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-accent font-semibold mb-1.5">
              8-Step User Flow
            </p>
            <p className="text-[13px] md:text-[14px] text-white/75 leading-relaxed">
              Landing → Package Sizing &amp; Weight → Special Items → Dangerous Goods T&amp;C → Receiver &amp; Service Tier → Packaging Tier → Payment → Live Shipment Tracking.
            </p>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-elevated">
          <img
            src="/nimbus-cover.png"
            alt="Nimbus Mobile App iOS screens overview"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 2. Try It Yourself Interactive Flow */}
      <section id="try-it" className="scroll-mt-24 space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-wider text-accent font-semibold mb-1.5">
            <Sparkles size={13} />
            Try It Yourself · Interactive Booking &amp; Compliance Simulator
          </span>
          <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
            Test Nimbus&apos;s Sizing, IATA DGR &amp; Tier Trade-offs
          </h2>
          <p className="text-white/65 text-[14px] md:text-[15px] mt-1">
            Because Figma prototypes require login, test how assistive sizing, dangerous-goods rules, and multi-package trade-offs interact here.
          </p>
        </div>

        <div className="rounded-2xl bg-elevated border border-white/10 p-5 md:p-6 space-y-6">
          {/* Step 1: Assistive Sizing */}
          <div className="space-y-2.5">
            <p className="text-[12px] uppercase tracking-wider text-white/55 font-semibold">
              1. Assistive Sizing (Real-Life Object Reference)
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
              {SIZES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSizeId(s.id)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    sizeId === s.id
                      ? 'bg-accent/15 border-accent text-white'
                      : 'bg-black/30 border-white/10 text-white/70 hover:border-white/25'
                  }`}
                >
                  <p className="font-semibold text-[13px]">{s.label}</p>
                  <p className="text-[11px] text-white/55 mt-0.5">{s.dims}</p>
                  <p className="text-[11px] text-accent mt-0.5">{s.maxKg}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Special / Dangerous Goods */}
          <div className="space-y-2.5">
            <p className="text-[12px] uppercase tracking-wider text-white/55 font-semibold">
              2. Item Classification &amp; IATA DGR Screening
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SPECIAL_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setItemId(item.id)
                    setAckAccepted(!item.requiresAck)
                  }}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    itemId === item.id
                      ? 'bg-accent/15 border-accent text-white'
                      : 'bg-black/30 border-white/10 text-white/70 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[13px]">{item.label}</span>
                    <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] text-accent font-mono">
                      {item.badge}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-[12px] md:text-[13px] text-white/80">{selectedItem.rule}</p>
              </div>
              {selectedItem.requiresAck && (
                <button
                  type="button"
                  onClick={() => setAckAccepted((v) => !v)}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-[12px] font-medium border cursor-pointer ${
                    ackAccepted
                      ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300'
                      : 'bg-amber-500/15 border-amber-400/50 text-amber-300'
                  }`}
                >
                  {ackAccepted ? 'Compliance T&C Accepted ✓' : 'Accept Safety T&C'}
                </button>
              )}
            </div>
          </div>

          {/* Step 3: Tiers & Multi-Package */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-white/10">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-wider text-white/50">Service Tier</p>
              <div className="flex gap-2">
                {[
                  { id: 'basic', label: 'Basic (Airport · ₹650)' },
                  { id: 'premium', label: 'Premium (Door · ₹1,200)' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setServiceTier(t.id)}
                    className={`flex-1 p-2.5 rounded-lg text-[12px] border cursor-pointer ${
                      serviceTier === t.id
                        ? 'bg-accent text-[#1A1C1E] border-accent font-semibold'
                        : 'border-white/10 text-white/70'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-wider text-white/50">Packaging Tier</p>
              <div className="flex gap-2">
                {[
                  { id: 'basic', label: 'Basic (₹900)' },
                  { id: 'premium', label: 'Premium Hard Box (₹1,400)' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPackagingTier(p.id)}
                    className={`flex-1 p-2.5 rounded-lg text-[12px] border cursor-pointer ${
                      packagingTier === p.id
                        ? 'bg-accent text-[#1A1C1E] border-accent font-semibold'
                        : 'border-white/10 text-white/70'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-wider text-white/50">Multi-Package Upsell</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSecondPkg((v) => !v)}
                  className={`flex-1 p-2.5 rounded-lg text-[12px] border cursor-pointer ${
                    secondPkg
                      ? 'bg-accent/20 border-accent text-accent font-medium'
                      : 'border-white/10 text-white/70'
                  }`}
                >
                  {secondPkg ? '+2nd Pkg (-75% Added)' : '+ Add 2nd Pkg (-75%)'}
                </button>
                {secondPkg && (
                  <button
                    type="button"
                    onClick={() => setMergeTracking((v) => !v)}
                    className="px-3 py-2 rounded-lg text-[11px] border border-white/15 text-white/80 cursor-pointer"
                  >
                    {mergeTracking ? '1 Merged ID' : '2 Separate IDs'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Summary bar */}
          <div className="p-4 rounded-xl bg-black/45 border border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Package className="text-accent shrink-0" size={20} />
              <div className="text-[12px] md:text-[13px] text-white/80">
                <span className="text-white font-semibold">{selectedSize.label}</span> ({selectedSize.maxKg}) ·{' '}
                <span>{selectedItem.label}</span> ·{' '}
                <span>{secondPkg ? (mergeTracking ? 'Merged Tracking ID' : 'Split Tracking IDs') : 'Single Parcel'}</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-white/50 block">Illustrative Quote</span>
              <span className={`font-heading font-bold text-[18px] ${canProceed ? 'text-accent' : 'text-amber-400'}`}>
                ₹{estimatedTotal.toLocaleString('en-IN')} · {canProceed ? 'Ready to Book' : 'Needs T&C Acceptance'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Agent-Ready Figma MCP Workflow */}
      <section id="agent-ready" className="scroll-mt-24 space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-wider text-accent font-semibold mb-1.5">
            <Cpu size={13} />
            AI-Era Design Engineering · Agent Ready Page
          </span>
          <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
            Restructuring 1,753 Frames for Figma MCP Codegen
          </h2>
          <p className="text-white/70 text-[14px] md:text-[16px] leading-relaxed mt-2">
            Beyond the iOS product flow, I built a dedicated <strong>Agent Ready</strong> page documented with{' '}
            <code>README--agent-ready-conventions</code>—no visual redesign, purely restructuring the serialized layer tree so AI coding agents consuming the file via Figma MCP produce clean, token-backed production code.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {AGENT_METRICS.map((m) => (
            <div key={m.stat} className="p-4 rounded-2xl bg-elevated border border-white/10">
              <p className="font-heading font-bold text-[22px] md:text-[26px] text-accent">{m.stat}</p>
              <p className="text-[12px] md:text-[13px] text-white/70 mt-1 leading-relaxed">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="p-5 rounded-2xl bg-elevated border border-amber-500/25 space-y-2.5">
          <p className="text-[12px] uppercase tracking-wider text-amber-300 font-semibold">
            What I Rejected &amp; Still Documented as Outstanding (Honesty Check)
          </p>
          <ul className="space-y-1.5 text-[13px] text-white/75 list-disc pl-5">
            <li>
              <strong>Componentization pending:</strong> 1,753 frames still rely on copy-pasted UI rather than instances—next step is extracting <code>Button</code>, <code>OptionCard</code>, <code>FormField</code>, <code>StatusChip</code>, and <code>BottomTabBar</code>.
            </li>
            <li>
              <strong>Font cleanup pending:</strong> 61 text nodes still use <code>Inter</code> instead of <code>Exo 2</code>.
            </li>
            <li>
              <strong>Instance hygiene &amp; Code Connect:</strong> 126 default-named instance layers remain inside existing instances, and Figma Code Connect awaits componentization + Enterprise seat setup.
            </li>
          </ul>
        </div>
      </section>

      {/* 4. Decisions & Trade-offs */}
      <section id="decisions" className="scroll-mt-24 space-y-5">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Key Product Decisions &amp; Trade-offs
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

      {/* 5. Role Clarity */}
      <section id="ai-control" className="scroll-mt-24 space-y-5">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Role Clarity: AI Workflow vs. Me vs. Stakeholders
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-elevated border border-white/10 space-y-2">
            <p className="text-[12px] uppercase tracking-wider text-accent font-semibold">
              What AI Consumes (Figma MCP)
            </p>
            <ul className="space-y-2 text-[13px] text-white/75 list-disc pl-4">
              <li>Semantic tokens (<code>bg/*</code>, <code>text/*</code>, <code>border/*</code>) instead of raw hex values</li>
              <li>Clean <code>screen/&lt;route&gt;--&lt;state&gt;</code> hierarchy minus 82 noise nodes</li>
              <li>34 Dev Mode annotations covering enums, validation, and safe areas</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-elevated border border-accent/30 space-y-2">
            <p className="text-[12px] uppercase tracking-wider text-accent font-semibold">
              What I Designed &amp; Structured
            </p>
            <ul className="space-y-2 text-[13px] text-white/75 list-disc pl-4">
              <li>Competitive benchmarking, hand-drawn wireframes, &amp; 8-step iOS flow</li>
              <li>29 high-fidelity screens including IATA DGR / ICSRs compliance</li>
              <li>Created the entire <code>Agent Ready</code> token &amp; naming spec from scratch</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-elevated border border-white/10 space-y-2">
            <p className="text-[12px] uppercase tracking-wider text-accent font-semibold">
              Stakeholders &amp; Engineering
            </p>
            <ul className="space-y-2 text-[13px] text-white/75 list-disc pl-4">
              <li>Client &amp; PM aligned on airline AFTK cargo economics and tier model</li>
              <li>Developers reviewed Dev Mode annotations and MCP readiness</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. System Benefits vs Complexities */}
      <section id="tradeoffs" className="scroll-mt-24 space-y-5">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Business Trade-offs: Benefits vs. Complexities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-elevated border border-emerald-500/25 space-y-2">
            <p className="text-[12px] uppercase tracking-wider text-emerald-400 font-semibold">
              Projected Benefits
            </p>
            <ul className="space-y-1.5 text-[13px] md:text-[14px] text-white/80 list-disc pl-4">
              <li>Monetizes underutilized belly-hold capacity (AFTK) on existing routes</li>
              <li>Diversifies seasonal airline revenue with ancillary courier &amp; packaging tiers</li>
              <li>Captures urgent short-haul non-flyer demand</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-elevated border border-amber-500/25 space-y-2">
            <p className="text-[12px] uppercase tracking-wider text-amber-300 font-semibold">
              Operational Complexities
            </p>
            <ul className="space-y-1.5 text-[13px] md:text-[14px] text-white/80 list-disc pl-4">
              <li>Last-mile delivery &amp; warehousing sit outside core airline competency</li>
              <li>High upfront capex for ground fleet, staff, and security screening</li>
              <li>Strict regional cargo regulations &amp; brand dilution risk if SLAs slip</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Honest Validation */}
      <section id="validation" className="scroll-mt-24 space-y-4">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Where This Stands, Honestly
        </h2>
        <div className="p-5 md:p-6 rounded-2xl bg-elevated border border-white/10 space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
            <p className="text-[14px] text-white/85">
              <strong>Verified Artifact:</strong> Complete 29-screen iOS design, 15-slide strategic deck, and a quantified <code>Agent Ready</code> Figma MCP specification ready for AI-assisted handoff.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={18} />
            <p className="text-[14px] text-white/70">
              <strong>What Remains Unproven:</strong> This was a 6-week concept sprint. User research relied on personal shipping friction and desk competitive benchmarking rather than user interviews, and projected metrics (AFTK utilization, NPS, conversion lift) are{' '}
              <strong>design hypotheses not yet validated through usability testing or live launch</strong>.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  )
}
