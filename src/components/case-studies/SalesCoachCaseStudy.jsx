import { useState } from 'react'
import { Award, CheckCircle2, AlertTriangle, Sparkles, ShieldCheck, Flag } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'

const TOC = [
  { id: 'overview', label: 'At a Glance & Recognition' },
  { id: 'try-it', label: 'Try It Yourself (Interactive)' },
  { id: 'architecture', label: '4-Panel System Scope' },
  { id: 'decisions', label: 'Decisions & Trade-offs' },
  { id: 'ai-control', label: 'AI vs. Human vs. Team' },
  { id: 'edge-cases', label: 'Edge Cases & Guardrails' },
  { id: 'validation', label: 'Validation & Status' },
]

const DECISIONS = [
  {
    num: '01',
    title: 'Separating Conversion from Compliance (2×2 Quadrant)',
    choice:
      'Split rep evaluation into two independent axes—Conversion vs. Compliance—categorizing reps into Ideal, Safe but Weak, Risky Seller, and Weak & Risky.',
    reason:
      'A single blended score lets high-converting reps hide serious compliance violations (e.g., misleading claims), while compliant reps who fail to close look identical to them.',
    tradeOff:
      'Managers must interpret two dimensions instead of one headline number, adding initial cognitive load to team reviews.',
  },
  {
    num: '02',
    title: 'AI Interpretation Gate Before Practice Calls',
    choice:
      'Added a confirmation step ("What AI understood from your details") with Back / Continue controls before starting an AI Playground simulation.',
    reason:
      'Reps enter messy free-text context; confirming the AI persona and objection focus upfront prevents off-target roleplay sessions.',
    tradeOff:
      'Introduces one extra click before a practice call starts, prioritizing simulation accuracy over instant launch.',
  },
  {
    num: '03',
    title: 'Evidence-Linked Coaching with Human Override',
    choice:
      'Paired every AI finding with exact Quoted Evidence and a Suggested Alternative, plus a manual Call Outcome selector and "Report an Issue" flow for incorrect AI tagging.',
    reason:
      'A score is only actionable if a rep can see why they received it—and a compliance flag is harmful if it is wrong and cannot be challenged.',
    tradeOff:
      'Requires extra engineering for transcript-to-finding linking and a manager review queue for disputed flags.',
  },
  {
    num: '04',
    title: 'Transparent Scoring Formulas & Bayesian Leaderboard Smoothing',
    choice:
      'Exposed exact Lead Score weights (Intent 40%, Eligibility 20%, Budget 20%, Engagement 20%) and smoothed the Leaderboard Performance Index using Bayesian shrinkage (K = 10).',
    reason:
      'Without shrinkage, a rep with 1 lucky call outranks a consistent rep with 50 calls, eroding trust in the leaderboard.',
    tradeOff:
      'Requires clear tooltip documentation so reps understand why scores adjust gradually with call volume.',
  },
]

const PANELS = [
  {
    role: 'Sales Representative',
    focus: 'Daily execution, self-coaching & practice',
    modules: 'Dashboard, Weekly Report, Leaderboard, Leads (Next Steps Day 0–4+), Risks, AI Call Assist, Calls, AI Playground, Knowledge Base',
  },
  {
    role: 'Manager',
    focus: 'Team coaching & compliance oversight',
    modules: 'Team Management, Team Performance (Overview, Weekly, Members, Calls), 6-Axis Compliance Radar, Assign Practice Call, Team Risks',
  },
  {
    role: 'Organisation Admin',
    focus: 'Guardrails, integrations & org structure',
    modules: 'Org Dashboard, User Management, Team Management, Integrations, Knowledge Base & Product Rules',
  },
  {
    role: 'Super Admin',
    focus: 'Multi-tenant governance & AI cost control',
    modules: 'Organizations, Plans, Global Token Usage & Cost Analytics (GPT-4 / Gemini Pro split, Overage Alerts)',
  },
]

export default function SalesCoachCaseStudy({ onBack }) {
  const [sandboxTab, setSandboxTab] = useState('coaching')
  const [outcome, setOutcome] = useState('Follow-up needed')
  const [flagged, setFlagged] = useState(false)
  const [gateConfirmed, setGateConfirmed] = useState(false)

  return (
    <CaseStudyLayout
      title="SalesCoach"
      subtitle="AI-Powered Sales Coaching & Compliance Intelligence"
      badge="ET AI Awards 2026 Shortlisted · Built with AI & Human-in-the-Loop"
      onBack={onBack}
      toc={TOC}
      meta={[
        { label: 'Role', value: 'Sole Product Designer' },
        { label: 'Team', value: '1 PM · 6 Engineers' },
        { label: 'Timeline', value: '2 Months' },
        { label: 'Scope', value: 'Web · 4 Role Panels' },
        { label: 'Company', value: "Masters' Union (Shanti Informatics)" },
      ]}
      secondaryLinks={[
        {
          label: 'ET AI Awards Shortlist',
          href: 'https://economictimes.indiatimes.com/et-spotlight/et-ai-awards-2026/shortlisted',
        },
        {
          label: 'Inspect Figma File',
          href: 'https://www.figma.com/design/APxEfnWetlEnbGTb0jKNjQ/SalesCoach---Masters-Union?node-id=0-1&p=f&t=QDk1LJ2X0sG6gDDM-0',
        },
        {
          label: 'Behance Visuals',
          href: 'https://www.behance.net/gallery/257142097/AI-Powered-SalesCoach',
        },
      ]}
    >
      {/* 1. Overview & Recognition */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <div className="p-5 md:p-6 rounded-2xl bg-accent/10 border border-accent/35 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex items-start gap-3.5">
            <Award className="text-accent shrink-0 mt-1" size={24} />
            <div>
              <p className="text-white font-semibold text-[15px] md:text-[17px]">
                Shortlisted at The Economic Times AI Awards 2026
              </p>
              <p className="text-white/75 text-[13px] md:text-[14px] mt-0.5">
                SME Track — <em>Marketing, Customer Experience &amp; Revenue Growth</em> for{' '}
                <strong>Sales Coach – AI Sales Coaching and Performance Intelligence Platform</strong>.
              </p>
            </div>
          </div>
          <a
            href="https://economictimes.indiatimes.com/et-spotlight/et-ai-awards-2026/shortlisted"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 px-4 py-2 rounded-lg bg-accent text-[#1A1C1E] text-[13px] font-semibold hover:bg-accent-hover transition-colors"
          >
            Verify Shortlist
          </a>
        </div>

        <div>
          <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white mb-3">
            The Core Design Problem
          </h2>
          <p className="text-white/75 text-[15px] md:text-[17px] leading-relaxed">
            Sales representatives need real-time guidance during calls and safe practice before high-stakes conversations, while managers need to coach teams without listening to every recording. The central UX challenge wasn&apos;t generating AI scores—it was{' '}
            <span className="text-white font-medium">
              making AI judgments transparent, verifiable, and challengeable at the moment they matter.
            </span>
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-elevated">
          <img
            src="/salescoach-cover.png"
            alt="SalesCoach UI overview"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 2. Interactive Try It Yourself Sandbox */}
      <section id="try-it" className="scroll-mt-24 space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-wider text-accent font-semibold mb-1.5">
            <Sparkles size={13} />
            Try It Yourself · Interactive Flow Preview
          </span>
          <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
            Test the Human-in-the-Loop Controls
          </h2>
          <p className="text-white/65 text-[14px] md:text-[15px] mt-1">
            Because Figma prototypes require login, you can test two of SalesCoach&apos;s core AI safety patterns directly here.
          </p>
        </div>

        <div className="rounded-2xl bg-elevated border border-white/10 overflow-hidden">
          <div className="flex border-b border-white/10 bg-black/30">
            <button
              type="button"
              onClick={() => setSandboxTab('coaching')}
              className={`px-5 py-3 text-[13px] md:text-[14px] font-medium transition-colors cursor-pointer ${
                sandboxTab === 'coaching'
                  ? 'bg-accent text-[#1A1C1E]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              1. Evidence &amp; Flag Override
            </button>
            <button
              type="button"
              onClick={() => setSandboxTab('gate')}
              className={`px-5 py-3 text-[13px] md:text-[14px] font-medium transition-colors cursor-pointer ${
                sandboxTab === 'gate'
                  ? 'bg-accent text-[#1A1C1E]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              2. AI Interpretation Gate
            </button>
          </div>

          {sandboxTab === 'coaching' ? (
            <div className="p-5 md:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="px-2.5 py-1 rounded-md bg-red-500/15 text-red-400 border border-red-500/30 text-[11px] font-semibold">
                    Compliance Flag · High Severity
                  </span>
                  <h3 className="text-white font-semibold text-[16px] md:text-[18px] mt-2">
                    Misleading Information — Guaranteed Placement Claim
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-white/50">Human Outcome:</span>
                  {['Converted', 'Follow-up needed', 'Lost'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setOutcome(opt)}
                      className={`px-2.5 py-1 rounded-lg text-[12px] border cursor-pointer transition-colors ${
                        outcome === opt
                          ? 'bg-accent/20 border-accent text-accent'
                          : 'border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-black/35 border border-white/10">
                  <p className="text-[11px] uppercase tracking-wider text-white/45 mb-1.5">
                    Quoted Evidence (04:18)
                  </p>
                  <p className="text-[13px] text-white/85 italic">
                    &ldquo;Once you enroll, our career team guarantees a 25 LPA placement within 60 days.&rdquo;
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-black/35 border border-emerald-500/25">
                  <p className="text-[11px] uppercase tracking-wider text-emerald-400 mb-1.5">
                    Suggested Alternative
                  </p>
                  <p className="text-[13px] text-white/85">
                    &ldquo;We provide structured placement prep and recruiter access; median outcomes are shared in our audited report.&rdquo;
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <p className="text-[12px] text-white/55">
                  Logged Outcome: <strong className="text-white">{outcome}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setFlagged(!flagged)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[12px] font-medium border cursor-pointer transition-colors ${
                    flagged
                      ? 'bg-amber-500/15 border-amber-400/50 text-amber-300'
                      : 'bg-white/5 border-white/15 text-white/80 hover:border-accent/50'
                  }`}
                >
                  <Flag size={13} />
                  {flagged ? 'Issue Reported: Incorrect Tagging (Sent to Manager)' : 'Report an Issue: Incorrect Tagging'}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-5 md:p-6 space-y-4">
              <p className="text-[12px] uppercase tracking-wider text-accent font-semibold">
                Pre-Simulation Confirmation · AI Playground
              </p>
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <p className="text-[12px] text-white/50">What AI understood from your prompt:</p>
                <p className="text-[14px] text-white leading-relaxed">
                  &ldquo;Customer is comparing with a competitor and is concerned about pricing. Focus on highlighting unique value and handling objections confidently.&rdquo;
                </p>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] text-white/55">
                  {gateConfirmed
                    ? 'Simulation unlocked — AI persona calibrated to pricing objection.'
                    : 'Waiting for rep confirmation before spending simulation tokens.'}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setGateConfirmed(false)}
                    className="px-3.5 py-2 rounded-lg border border-white/15 text-white/75 text-[12px] hover:text-white cursor-pointer"
                  >
                    Back &amp; Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setGateConfirmed(true)}
                    className="px-4 py-2 rounded-lg bg-accent text-[#1A1C1E] text-[12px] font-semibold hover:bg-accent-hover cursor-pointer"
                  >
                    {gateConfirmed ? 'Confirmed ✓' : 'Continue'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. 4-Panel System Scope */}
      <section id="architecture" className="scroll-mt-24 space-y-5">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          4 Role-Based Panels Designed End-to-End
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PANELS.map((panel) => (
            <div
              key={panel.role}
              className="p-5 rounded-2xl bg-elevated border border-white/10 space-y-2"
            >
              <h3 className="font-heading font-bold text-[18px] text-white">{panel.role}</h3>
              <p className="text-[13px] text-accent font-medium">{panel.focus}</p>
              <p className="text-[13px] text-white/65 leading-relaxed">{panel.modules}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Decisions & Trade-offs */}
      <section id="decisions" className="scroll-mt-24 space-y-5">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Key Design Decisions &amp; Trade-offs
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

      {/* 5. AI vs Human vs Team */}
      <section id="ai-control" className="scroll-mt-24 space-y-5">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Role Clarity: AI vs. Me vs. Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-elevated border border-white/10 space-y-2">
            <p className="text-[12px] uppercase tracking-wider text-accent font-semibold">
              What AI Does (In Product)
            </p>
            <ul className="space-y-2 text-[13px] text-white/75 list-disc pl-4">
              <li>Transcribes calls &amp; scores against org Knowledge Base criteria</li>
              <li>Surfaces quoted transcript evidence &amp; suggested alternatives</li>
              <li>Simulates objection-handling scenarios in AI Playground</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-elevated border border-accent/30 space-y-2">
            <p className="text-[12px] uppercase tracking-wider text-accent font-semibold">
              What I Designed &amp; Decided
            </p>
            <ul className="space-y-2 text-[13px] text-white/75 list-disc pl-4">
              <li>All 4 role-based panels, flows, &amp; 25+ email workflow templates</li>
              <li>2×2 Compliance/Conversion matrix &amp; AI Interpretation Gate</li>
              <li>Human override flows, edge-case states, &amp; Super Admin token cost specs</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-elevated border border-white/10 space-y-2">
            <p className="text-[12px] uppercase tracking-wider text-accent font-semibold">
              What the Team Built
            </p>
            <ul className="space-y-2 text-[13px] text-white/75 list-disc pl-4">
              <li>1 PM defined business KPIs &amp; compliance rubric</li>
              <li>6 Engineers built transcription, GPT-4/Gemini Pro pipelines &amp; web panels</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Edge Cases */}
      <section id="edge-cases" className="scroll-mt-24 space-y-4">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Designing for AI Uncertainty &amp; Edge Cases
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-elevated border border-white/10 flex gap-3">
            <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={18} />
            <div>
              <h3 className="text-white font-semibold text-[15px]">Short-Call Guard (22s Calls)</h3>
              <p className="text-[13px] text-white/70 mt-1">
                Instead of hallucinating a score on a 22-second hangup, the UI explicitly displays:{' '}
                <em>&ldquo;AI data is not available as the call is too short to analyze.&rdquo;</em>
              </p>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-elevated border border-white/10 flex gap-3">
            <ShieldCheck className="text-emerald-400 shrink-0 mt-0.5" size={18} />
            <div>
              <h3 className="text-white font-semibold text-[15px]">Explicit Report &amp; Risk States</h3>
              <p className="text-[13px] text-white/70 mt-1">
                Every call report surfaces clear system status (<code>Generated</code>, <code>Processing</code>, <code>Failed</code>, <code>Not Scoreable</code>) and risk resolution states (<code>Not started</code>, <code>In Progress</code>, <code>Completed</code>).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Validation & Honest Status */}
      <section id="validation" className="scroll-mt-24 space-y-4">
        <h2 className="font-heading font-bold text-[22px] md:text-[30px] text-white">
          Validation &amp; Current Status
        </h2>
        <div className="p-5 md:p-6 rounded-2xl bg-elevated border border-white/10 space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
            <p className="text-[14px] text-white/85">
              <strong>Verified External Recognition:</strong> Shortlisted at the{' '}
              <strong>ET Most Innovative AI Product Awards 2026</strong> (SME Track — Marketing, Customer Experience &amp; Revenue Growth).
            </p>
          </div>
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={18} />
            <p className="text-[14px] text-white/70">
              <strong>What Remains Unproven Here:</strong> Dashboard numbers shown in design mocks (e.g., 87/100 compliance, 82% conversion probability) are illustrative UI states; formal post-launch rep conversion lift metrics are not yet published.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  )
}
