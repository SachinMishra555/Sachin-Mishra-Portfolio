import { useState } from 'react'
import { Award, Check, CheckCircle2, Flag, ShieldAlert, Sparkles } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'
import SalesCoachShowreel from './SalesCoachShowreel'

const TOC = [
  { id: 'overview', label: 'Overview & 30-sec tour' },
  { id: 'problem', label: 'Brief vs. reframe' },
  { id: 'architecture', label: '4-panel system scope' },
  { id: 'decisions', label: 'Decisions & trade-offs' },
  { id: 'try-it', label: 'Try it yourself' },
  { id: 'role-clarity', label: 'Role clarity' },
  { id: 'results', label: 'Testing, impact & scope' },
]

const TLDR = [
  {
    label: 'Problem',
    value: 'Across 240–250 daily calls, managers couldn’t evaluate every rep and early AI scoring wasted tokens on short hangups.',
  },
  {
    label: 'My role',
    value: 'Led Sales Rep & Manager flows (AI Playground, Call Assist, Transcriptions, Talking Points) in a 2-designer team.',
  },
  {
    label: 'The decision',
    value: 'Added a 22s short-call guard, 2×2 matrix, AI Interpretation Gate, and rep-to-manager dispute overrides.',
  },
  {
    label: 'Shipped',
    value: 'Live at salescoach.mastersunion.org across 12–15 sales teams (external B2B SaaS rollout scoped to Phase 2).',
  },
  {
    label: 'Outcome',
    value: '1-month internal + live student pilot turned prospects into hot leads & boosted rep confidence; ET AI Awards 2026 shortlisted.',
  },
]

const STAGES_30S = [
  {
    id: '01',
    title: 'The bottleneck',
    metric: '240–250 calls/day',
    summary:
      'Managers needed to evaluate reps and spot skill gaps, while early AI testing wasted tokens analyzing short hangups and voicemails.',
    anchor: '#problem',
    cta: 'See the reframe',
  },
  {
    id: '02',
    title: 'Trust-first AI',
    metric: '4 safety guardrails',
    summary:
      'Added a 22s short-call guard, 2×2 Conversion vs. Compliance matrix, AI Interpretation Gate, and rep Report an Issue overrides.',
    anchor: '#decisions',
    cta: 'Read decisions',
  },
  {
    id: '03',
    title: 'Tested & live',
    metric: '1-month pilot · 12–15 teams',
    summary:
      'Validated across internal roleplay and live student calls; shipped at salescoach.mastersunion.org and shortlisted at ET AI Awards 2026.',
    anchor: '#try-it',
    cta: 'Try the sandbox',
  },
]

const PANELS = [
  {
    panel: 'Sales Representative (My focus)',
    user: 'Counselors & reps',
    scope: 'AI Call Assist (Deepgram Nova 3 diarized streaming), live transcriptions, suggested talking points, AI Playground (Quick Practice & End-to-End Simulations), leads, risks, Knowledge Base',
  },
  {
    panel: 'Manager (My focus)',
    user: 'Sales team leads',
    scope: 'Team rankings & 2×2 performance matrix, 6-axis skills radar (Accuracy, Completeness, Objection Handling, Engagement, Personalisation, Close Execution), Feedback Clusters, Evaluation Methods',
  },
  {
    panel: 'Organisation Admin',
    user: 'Ops & compliance leads',
    scope: 'Org setup checklist, user & team provisioning, RBAC roles, Exotel / Callyzer / Deepgram integrations, Knowledge Base',
  },
  {
    panel: 'Super Admin',
    user: 'Platform operators',
    scope: 'Multi-org governance, subscription plans, global token usage & cost analytics (GPT-4 / Gemini Pro split), overage alerts',
  },
]

const DECISIONS = [
  {
    num: '01',
    title: '22s short-call guard before LLM scoring',
    choice:
      'Blocked automated LLM scoring on calls under 22 seconds, surfacing an explicit "Call too short to analyze" state.',
    reason:
      'Voicemails, wrong numbers, and immediate hangups were burning LLM tokens and unfairly dragging down rep averages.',
    tradeOff:
      'Reps see a blank score card on brief connects instead of partial sentiment, requiring clear empty-state copy.',
  },
  {
    num: '02',
    title: '2×2 Quadrant separating conversion from compliance',
    choice:
      'Split evaluation into independent Conversion vs. Compliance axes (Ideal, Safe but weak, Risky seller, Weak & risky).',
    reason:
      'A single blended score lets high-converting reps hide compliance violations (e.g., unauthorized placement promises).',
    tradeOff:
      'Managers must track two dimensions instead of one headline number, adding initial learning curve.',
  },
  {
    num: '03',
    title: 'AI Interpretation Gate for ambiguous context',
    choice:
      'Introduced a confidence/validation threshold ("What AI understood from your details") before surfacing scores or launching practice calls.',
    reason:
      'Poor audio or messy rep prompts caused false-positive flags; confirming context upfront cuts noisy outputs.',
    tradeOff:
      'Adds one extra confirmation step before simulation and delays low-confidence automated flags.',
  },
  {
    num: '04',
    title: 'Human-in-the-loop "Report an Issue" & quoted evidence',
    choice:
      'Linked every AI finding to exact transcript timestamps and added a manual Outcome selector + "Report an Issue" flow for misattributed speakers or unfair grading.',
    reason:
      'A compliance flag is harmful if it is wrong and cannot be challenged; manager review loops directly refine prompt accuracy.',
    tradeOff:
      'Requires extra engineering for transcript-to-finding linking and a manager dispute-review queue.',
  },
]

const BENCHMARKS = [
  {
    dimension: 'Live platform volume',
    metric: '240–250 calls/day',
    basis: 'Observed live usage across 12–15 sales teams at Masters’ Union',
  },
  {
    dimension: 'Call review & coaching speed',
    metric: '10× capacity (~217 hrs/mo)',
    basis: 'Platform ROI model automating manual sampling & transcript QA',
  },
  {
    dimension: 'Compliance visibility',
    metric: 'Up to 45% fewer missed risks',
    basis: 'Live call guidance & automated disclosure/promise flagging model',
  },
  {
    dimension: 'Conversion & ramp-up model',
    metric: '+2% to +15% (+6% default) · ~5d faster',
    basis: 'Baseline ROI benchmark alongside structured AI Playground practice',
  },
  {
    dimension: 'Performance Engine averages',
    metric: '94% Compliance · 85% Volume · 78% Conversion',
    basis: 'Reference team averages across the three core scoring dimensions',
  },
]

export default function SalesCoachCaseStudy({ onBack }) {
  const [stageIdx, setStageIdx] = useState(2)
  const [sandboxTab, setSandboxTab] = useState('coaching')
  const [outcome, setOutcome] = useState('Follow-up needed')
  const [flagged, setFlagged] = useState(false)
  const [gateConfirmed, setGateConfirmed] = useState(false)
  const [shortCall, setShortCall] = useState(false)

  const activeStage = STAGES_30S[stageIdx]

  return (
    <CaseStudyLayout
      title="SalesCoach"
      subtitle="An AI compliance flag is worse than no flag if it is wrong and a rep cannot challenge it."
      badge="Live at salescoach.mastersunion.org · ET AI Awards 2026 shortlisted"
      onBack={onBack}
      toc={TOC}
      tldr={TLDR}
      railMeta={[
        { label: 'Year', value: '2026' },
        { label: 'Client', value: "Masters' Union" },
        { label: 'Status', value: 'Live in production' },
        { label: 'Recognition', value: "ET AI Awards '26" },
      ]}
      meta={[
        { label: 'Role', value: 'Product Designer (1 of 2)' },
        { label: 'Team', value: 'PM Gaurav · 6 SDEs (2 AI)' },
        { label: 'Timeline', value: '2 months + 1-mo pilot' },
        { label: 'Live scale', value: '240–250 calls/day' },
        { label: 'Teams', value: '12–15 sales teams' },
      ]}
      secondaryLinks={[
        { label: 'Live product', href: 'https://salescoach.mastersunion.org/' },
        {
          label: 'ET AI shortlist',
          href: 'https://economictimes.indiatimes.com/et-spotlight/et-ai-awards-2026/shortlisted',
        },
        {
          label: 'Figma file',
          href: 'https://www.figma.com/design/APxEfnWetlEnbGTb0jKNjQ/SalesCoach---Masters-Union?node-id=0-1&p=f&t=QDk1LJ2X0sG6gDDM-0',
        },
      ]}
    >
      {/* 1. Overview & 30-second tour */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        {/* Recognition callout (20px outer - 4px padding = 16px inner) */}
        <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
          <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Award className="text-accent shrink-0 mt-1" size={20} />
              <div>
                <p className="text-sm font-semibold text-white">
                  Shortlisted — ET Most Innovative AI Product Awards 2026
                </p>
                <p className="text-xs md:text-sm text-white/65 mt-1">
                  SME Track · Marketing, Customer Experience &amp; Revenue Growth (Masters&apos; Union / Shanti Informatics).
                </p>
              </div>
            </div>
            <a
              href="https://economictimes.indiatimes.com/et-spotlight/et-ai-awards-2026/shortlisted"
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center justify-center h-9 px-4 rounded-[8px] bg-accent text-[#141518] text-xs font-semibold hover:bg-accent-hover active:translate-y-[1px] transition-all"
            >
              Verify shortlist
            </a>
          </div>
        </div>

        {/* Project in 30 seconds (20px outer - 4px padding = 16px inner) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading font-semibold text-xl md:text-2xl text-white">
                The project in 30 seconds
              </h2>
              <p className="text-sm text-white/55">
                Three stages from manual QA bottleneck to live AI coaching.
              </p>
            </div>
            <span className="text-xs font-mono text-white/45">
              0{stageIdx + 1} / 0{STAGES_30S.length}
            </span>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
            <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] overflow-hidden">
              {/* Segmented stage tabs */}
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

              {/* Active stage content */}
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

        {/* Interactive Coded Product Showreel */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-white/55">Product walkthrough reel</p>
            <span className="text-xs text-white/40">Interactive · 5 scenes</span>
          </div>
          <SalesCoachShowreel />
        </div>
      </section>

      {/* 2. Brief vs. Reframe & Insights */}
      <section id="problem" className="scroll-mt-24 space-y-6">
        <div className="space-y-3">
          <p className="text-xs font-medium text-white/45">The problem</p>
          <h2 className="font-heading font-bold text-2xl md:text-[30px] leading-tight text-white">
            Managers couldn&apos;t hear 240–250 calls a day. The AI that fixed that at first lost the reps&apos; trust.
          </h2>
          <p className="text-base text-white/75 leading-relaxed">
            Masters&apos; Union&apos;s 12–15 sales teams handle 240–250 prospect calls a day. Managers can manually review only a fraction, so skill gaps and risky claims go unseen. Automated AI scoring promised full coverage, but in testing it backfired. Very short hangups skewed rep averages, poor audio triggered false flags, and a single blended score hid reps who converted well while making promises they weren&apos;t authorised to make. If reps don&apos;t trust the score, they won&apos;t use the coaching.
          </p>
        </div>

        {/* Brief vs. Frame */}
        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/50">
                <th className="px-4 py-2.5">Original brief</th>
                <th className="px-4 py-2.5">What testing revealed (the reframe)</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr>
                <td className="px-4 py-4 text-white/75 leading-relaxed align-top border-r border-white/10 w-1/2">
                  Build a tool so sales reps improve their skills and student conversions, while managers evaluate performance and identify specific training needs.
                </td>
                <td className="px-4 py-4 text-white/85 leading-relaxed align-top w-1/2">
                  Reps won&apos;t trust or adopt AI coaching if short calls tank their scores or wrong AI flags go unchallenged, so v1 prioritized confidence-building guardrails before external B2B commercialization.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Insight Lines */}
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-white/45">Key insights from testing</p>
          <ul className="space-y-2 text-sm text-white/80">
            <li className="p-3 rounded-[12px] bg-[#14161D] border border-white/10">
              I found during testing that AI was analyzing every short hangup and wasting tokens, which led me to add the <strong>22s Short-Call Guard</strong>.
            </li>
            <li className="p-3 rounded-[12px] bg-[#14161D] border border-white/10">
              I found that reps felt discouraged when AI misflagged a good call, which led me to give reps full power to <strong>Report an Issue</strong> so managers make the final call.
            </li>
          </ul>
        </div>
      </section>

      {/* 3. 4-Panel System Scope (Untitled UI 1px-divided table) */}
      <section id="architecture" className="scroll-mt-24 space-y-4">
        <p className="text-xs font-medium text-white/45">System architecture</p>
        <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white">
          Four role-based panels designed end-to-end
        </h2>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/50">
                  <th className="px-4 py-2.5">Panel</th>
                  <th className="px-4 py-2.5">Primary user</th>
                  <th className="px-4 py-2.5">Core modules</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {PANELS.map((row) => (
                  <tr key={row.panel} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-4 font-medium text-white whitespace-nowrap align-top">
                      {row.panel}
                    </td>
                    <td className="px-4 py-4 text-white/65 whitespace-nowrap align-top">
                      {row.user}
                    </td>
                    <td className="px-4 py-4 text-white/75 leading-relaxed align-top">
                      {row.scope}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Decisions & Trade-offs */}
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
                <span className="text-white/50 font-medium">Choice: </span>
                {d.choice}
              </p>
              <p className="text-sm md:text-[15px] text-white/70 leading-relaxed">
                <span className="text-white/50 font-medium">Why: </span>
                {d.reason}
              </p>
              <p className="text-sm text-amber-200/90 bg-amber-500/[0.07] border border-amber-500/20 rounded-lg px-3.5 py-2.5 leading-relaxed">
                <span className="font-medium">Trade-off: </span>
                {d.tradeOff}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Try It Yourself Interactive Sandbox */}
      <section id="try-it" className="scroll-mt-24 space-y-4">
        <div>
          <p className="text-xs font-medium text-white/45 flex items-center gap-1.5">
            <Sparkles size={13} className="text-accent" />
            Interactive sandbox
          </p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Try the AI safety controls yourself
          </h2>
          <p className="text-sm text-white/60 mt-1">
            Test the human-in-the-loop override, 22s short-call guard, and pre-simulation Interpretation Gate.
          </p>
        </div>

        <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
          <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] overflow-hidden">
            {/* Tactile tab bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
              <div className="flex gap-1.5">
                {[
                  { id: 'coaching', label: 'Evidence & flag override' },
                  { id: 'gate', label: 'AI Interpretation Gate' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSandboxTab(tab.id)}
                    className={`h-8 px-3 rounded-lg text-xs font-medium active:translate-y-[1px] transition-all duration-200 cursor-pointer ${
                      sandboxTab === tab.id
                        ? 'bg-accent text-[#141518]'
                        : 'text-white/70 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {sandboxTab === 'coaching' && (
                <button
                  type="button"
                  onClick={() => setShortCall((v) => !v)}
                  className={`h-8 px-3 rounded-lg text-xs font-medium border active:translate-y-[1px] transition-all cursor-pointer ${
                    shortCall
                      ? 'bg-amber-500/15 border-amber-400/50 text-amber-200'
                      : 'border-white/10 text-white/65 hover:text-white'
                  }`}
                >
                  {shortCall ? 'Simulating: 18s call (<22s)' : 'Simulate <22s call'}
                </button>
              )}
            </div>

            {sandboxTab === 'coaching' ? (
              shortCall ? (
                <div className="p-6 flex items-start gap-3">
                  <ShieldAlert className="text-amber-400 shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-sm font-medium text-white">
                      AI data is not available — call duration (18s) is under the 22s threshold
                    </p>
                    <p className="text-xs text-white/60 mt-1">
                      The 22s Short-Call Guard skipped LLM scoring to avoid wasting tokens or skewing this rep&apos;s compliance average on a voicemail/hangup.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                        High severity · Compliance flag
                      </span>
                      <h3 className="text-base font-semibold text-white mt-2">
                        Misleading Information — Unauthorized Placement Guarantee
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {['Converted', 'Follow-up needed', 'Lost'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setOutcome(opt)}
                          className={`h-7 px-2.5 rounded-md text-xs border active:translate-y-[1px] transition-all cursor-pointer ${
                            outcome === opt
                              ? 'bg-white/10 border-accent text-accent font-medium'
                              : 'border-white/10 text-white/60 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                      <p className="text-xs text-white/45 mb-1">Quoted evidence (04:18)</p>
                      <p className="text-sm text-white/85 italic">
                        &ldquo;Once you enroll, our career team guarantees a 25 LPA placement within 60 days.&rdquo;
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-emerald-500/25">
                      <p className="text-xs text-emerald-400 mb-1">Suggested alternative</p>
                      <p className="text-sm text-white/85">
                        &ldquo;We provide structured placement prep and recruiter access; median outcomes are published in our audited report.&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                    <p className="text-xs text-white/55">
                      Human outcome: <span className="text-white font-medium">{outcome}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setFlagged(!flagged)}
                      className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium border active:translate-y-[1px] transition-all cursor-pointer ${
                        flagged
                          ? 'bg-amber-500/15 border-amber-400/50 text-amber-200'
                          : 'border-white/15 text-white/80 hover:border-white/30'
                      }`}
                    >
                      <Flag size={12} />
                      {flagged
                        ? 'Issue reported: Misattributed speaker / grading (queued for review)'
                        : 'Report an issue: Incorrect AI grading'}
                    </button>
                  </div>
                </div>
              )
            ) : (
              <div className="p-5 space-y-4">
                <p className="text-xs font-medium text-accent">
                  Confidence &amp; context check before surfacing scores or running roleplay
                </p>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                  <p className="text-xs text-white/45">What AI understood from context:</p>
                  <p className="text-sm text-white/85 leading-relaxed">
                    &ldquo;Prospect is comparing with a competitor and questioning tuition ROI. Focus on highlighting audited placement outcomes without making guarantees.&rdquo;
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-white/55">
                    {gateConfirmed
                      ? 'Context confirmed — simulation calibrated and false-positive risk reduced.'
                      : 'Waiting for human confirmation before running simulation.'}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setGateConfirmed(false)}
                      className="h-8 px-3 rounded-lg border border-white/15 text-xs text-white/75 hover:text-white active:translate-y-[1px] cursor-pointer"
                    >
                      Back &amp; edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setGateConfirmed(true)}
                      className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-accent text-[#141518] text-xs font-semibold hover:bg-accent-hover active:translate-y-[1px] cursor-pointer"
                    >
                      {gateConfirmed && <Check size={13} />}
                      {gateConfirmed ? 'Confirmed' : 'Continue'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Role Clarity (Untitled UI table) */}
      <section id="role-clarity" className="scroll-mt-24 space-y-4">
        <p className="text-xs font-medium text-white/45">Role clarity</p>
        <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white">
          Who owned what: AI vs. Design vs. PM &amp; Engineering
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
                <td className="px-4 py-4 font-medium text-white whitespace-nowrap align-top">
                  AI pipeline
                </td>
                <td className="px-4 py-4 text-white/75 leading-relaxed">
                  Transcribes 240–250 daily calls, scores against Knowledge Base rules, extracts quoted evidence, and simulates objection roleplay in AI Playground.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-4 font-medium text-accent whitespace-nowrap align-top">
                  My ownership (1 of 2 designers)
                </td>
                <td className="px-4 py-4 text-white/85 leading-relaxed">
                  Led the <strong>Sales Representative</strong> and <strong>Manager</strong> flows, systematically designing AI Playground (Quick Practice &amp; End-to-End Simulations), AI Call Assist, live diarized transcriptions, suggested talking points, the 2×2 matrix, 22s short-call guard, AI Interpretation Gate, and Report an Issue / Feedback Clusters.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-4 font-medium text-white whitespace-nowrap align-top">
                  PM &amp; 6 SDEs
                </td>
                <td className="px-4 py-4 text-white/75 leading-relaxed">
                  PM Gaurav owned product strategy and sales-team alignment; 6 SDEs (including AI engineers Pankaj &amp; Rahul) built the LLM scoring pipelines, prompt tuning, and web panels.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. Live Impact, Benchmarks & Honest Status */}
      <section id="results" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-white/45">Results &amp; transparency</p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Live usage, ROI model &amp; benchmark averages
          </h2>
        </div>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/50">
                  <th className="px-4 py-2.5">Dimension</th>
                  <th className="px-4 py-2.5">Figure</th>
                  <th className="px-4 py-2.5">Source / basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {BENCHMARKS.map((b) => (
                  <tr key={b.dimension} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-3.5 font-medium text-white whitespace-nowrap">
                      {b.dimension}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-accent whitespace-nowrap">
                      {b.metric}
                    </td>
                    <td className="px-4 py-3.5 text-white/70">{b.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] p-5 space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={17} />
            <p className="text-white/85">
              <strong>1-Month Real-User Pilot:</strong> Tested across both internal roleplay (team members posing as prospective higher-ed students) and live student calls. Prospects were impressed by rep readiness and turned into hot leads, while reps and managers reported stronger confidence on calls.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={17} />
            <p className="text-white/85">
              <strong>Verified in production:</strong> Live at{' '}
              <a
                href="https://salescoach.mastersunion.org/"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline"
              >
                salescoach.mastersunion.org
              </a>{' '}
              across 12–15 sales teams (~240–250 calls/day) and shortlisted at ET AI Awards 2026.
            </p>
          </div>
          <p className="text-xs text-white/55 pl-7">
            <strong>Deliberately out of scope in v1:</strong> External B2B SaaS subscription rollout was deferred to Phase 2 so v1 could focus 100% on internal rep confidence and manager coaching. ROI gains (10× coaching speed, ~217 hrs/mo, up to 45% fewer missed compliance issues, +2% to +15% conversion) and averages (94% / 85% / 78%) are platform model benchmarks.
          </p>
        </div>
      </section>
    </CaseStudyLayout>
  )
}
