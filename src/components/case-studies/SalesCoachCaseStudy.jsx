import { useState } from 'react'
import { Award, Check, CheckCircle2, Flag, ShieldAlert, Sparkles } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'
import SalesCoachShowreel from './SalesCoachShowreel'

const TOC = [
  { id: 'overview', label: 'Annotated report & reel' },
  { id: 'problem', label: 'Brief vs. reframe' },
  { id: 'architecture', label: '4-panel system scope' },
  { id: 'decisions', label: 'Decisions & trade-offs' },
  { id: 'try-it', label: 'Try it yourself' },
  { id: 'role-clarity', label: 'Role clarity' },
  { id: 'results', label: 'Observed rollout & ROI model' },
]

const TLDR = [
  {
    label: 'Problem',
    value: 'Across 240–250 daily calls, naive AI scoring broke rep trust via noisy flags and short-hangup distortion.',
  },
  {
    label: 'My role',
    value: 'Led sales rep and manager workflows on a 2-designer team (2nd designer owned Org & Super Admin).',
  },
  {
    label: 'The decision',
    value: 'Paired AI summaries with transcript evidence, a rep-confirmed outcome, and a structured dispute form.',
  },
  {
    label: 'Shipped',
    value: 'Live at salescoach.mastersunion.org across 12–15 sales teams (external B2B SaaS scoped to Phase 2).',
  },
  {
    label: 'Outcome',
    value: '1-month internal + live student pilot boosted rep confidence & hot leads; ET AI Awards 2026 shortlisted.',
  },
]

const PANELS = [
  {
    panel: 'Sales Representative',
    owner: 'Led by me',
    scope: 'AI Call Assist (Deepgram Nova 3 diarized streaming), live transcriptions, suggested talking points, AI Playground (scenario creation & launch), post-call report & dispute form',
  },
  {
    panel: 'Manager',
    owner: 'Led by me',
    scope: 'Team rankings, 2×2 performance matrix, 6-axis skills radar, Assign Practice Call, Feedback Clusters, Evaluation Methods',
  },
  {
    panel: 'Organisation Admin',
    owner: '2nd designer (reviewed by me)',
    scope: 'Org setup checklist, user & team provisioning, RBAC roles, Exotel / Callyzer / Deepgram integrations, Knowledge Base',
  },
  {
    panel: 'Super Admin',
    owner: '2nd designer (reviewed by me)',
    scope: 'Multi-org governance, subscription plans, global token usage & cost analytics (GPT-4 / Gemini Pro split)',
  },
]

const DECISIONS = [
  {
    num: '01',
    title: '22s short-call guard before LLM scoring',
    choice:
      'Designed skipped/empty call states around the 22-second threshold proposed by leadership (via PM Gaurav), blocking LLM scoring on brief hangups.',
    reason:
      'Voicemails, wrong numbers, and immediate hangups under 22s were wasting LLM tokens and dragging down rep averages during testing.',
    tradeOff:
      'A practical v1 cutoff: brief connects under 22s do not receive automated scoring even if a short line was spoken.',
  },
  {
    num: '02',
    title: '2×2 Quadrant separating conversion from compliance',
    choice:
      'Split evaluation into independent Conversion vs. Compliance axes (Ideal, Safe but weak, Risky seller, Weak & risky).',
    reason:
      'A single blended score lets high-converting reps hide compliance violations (e.g., unauthorized placement guarantees).',
    tradeOff:
      'Managers must track two dimensions instead of one headline number, adding initial learning curve.',
  },
  {
    num: '03',
    title: 'Separating practice-intent confirmation from low-confidence scoring',
    choice:
      'In AI Playground, added a pre-launch intent check ("What AI understood") before starting roleplay; in post-call reports, surfaced explicit evidence gaps (e.g., Tone & Energy scored from transcript without audio).',
    reason:
      'Combining both under one generic AI score hides whether an issue came from a bad practice prompt or missing audio signal.',
    tradeOff:
      'Adds one confirmation step before practice launch and requires explicit "Transcript only" honesty beside text-inferred scores.',
  },
  {
    num: '04',
    title: 'Structured "Report an Issue" dispute form beside the AI summary',
    choice:
      'Gave reps a structured dispute modal ("What went wrong?", exact inaccurate line/insight, and optional suggested correction) alongside the rep-confirmed commercial outcome.',
    reason:
      'A compliance flag is harmful if it is wrong and cannot be challenged; reps need to separate AI call evaluation from what actually happened commercially.',
    tradeOff:
      'Requires a manager review queue for disputed tickets (ticket submission and manager resolution remain unverified in this demo).',
  },
]

const DISPUTE_REASONS = [
  'AI Misinterpreted The Conversation',
  'Important Context Was Missed',
  'Incorrect Tagging (Compliance / Conversion)',
  'Wrong Sentiment / Behaviour Analysis',
  'Generic Or Irrelevant Feedback',
  'Other',
]

const ROI_BENCHMARKS = [
  {
    dimension: 'Call review & coaching speed (ROI model)',
    metric: '10× capacity (~217 hrs/mo)',
    basis: 'Platform ROI model automating manual sampling & transcript QA',
  },
  {
    dimension: 'Compliance visibility (ROI model)',
    metric: 'Up to 45% fewer missed risks',
    basis: 'Modeled impact of live call guidance & automated flagging',
  },
  {
    dimension: 'Conversion & ramp-up (ROI model)',
    metric: '+2% to +15% (+6% default) · ~5d faster',
    basis: 'Baseline ROI benchmark alongside AI Playground practice',
  },
  {
    dimension: 'Performance Engine reference averages',
    metric: '94% Compliance · 85% Volume · 78% Conversion',
    basis: 'Reference team averages displayed in Let’s Dojo framework',
  },
]

export default function SalesCoachCaseStudy({ onBack }) {
  const [sandboxTab, setSandboxTab] = useState('coaching')
  const [outcome, setOutcome] = useState('Follow-up scheduled (Thu 2:00 PM)')
  const [disputeReason, setDisputeReason] = useState(DISPUTE_REASONS[0])
  const [disputeLine, setDisputeLine] = useState('')
  const [disputeSuggestion, setDisputeSuggestion] = useState('')
  const [showTranscriptTag, setShowTranscriptTag] = useState(true)
  const [gateConfirmed, setGateConfirmed] = useState(false)
  const [shortCall, setShortCall] = useState(false)

  return (
    <CaseStudyLayout
      title="SalesCoach"
      subtitle="At Master’s Union, I led the sales rep and manager workflows for an AI coaching tool. After early testing surfaced unreliable scores and misattributed flags, I designed ways for reps to inspect the evidence and challenge the AI’s judgment."
      badge="Live at salescoach.mastersunion.org · 240–250 daily calls"
      onBack={onBack}
      toc={TOC}
      tldr={TLDR}
      railMeta={[
        { label: 'Year', value: '2026' },
        { label: 'Client', value: "Masters' Union" },
        { label: 'Status', value: 'Live in production' },
        { label: 'Scope', value: 'Rep & Manager lead' },
      ]}
      meta={[
        { label: 'Role', value: 'Led Rep & Manager (1 of 2)' },
        { label: 'Team', value: 'PM Gaurav · 6 SDEs (2 AI)' },
        { label: 'Timeline', value: '2 months + 1-mo pilot' },
        { label: 'Live scale', value: '240–250 calls/day' },
        { label: 'Teams', value: '12–15 sales teams' },
      ]}
      secondaryLinks={[
        { label: 'Live product', href: 'https://salescoach.mastersunion.org/' },
        {
          label: 'Figma file',
          href: 'https://www.figma.com/design/APxEfnWetlEnbGTb0jKNjQ/SalesCoach---Masters-Union?node-id=60-6132&t=Xfu0uidmglKPhb5Q-1',
        },
        {
          label: 'ET AI shortlist',
          href: 'https://economictimes.indiatimes.com/et-spotlight/et-ai-awards-2026/shortlisted',
        },
      ]}
    >
      {/* 1. Annotated Production Sequence + Walkthrough Reel */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        {/* Annotated Sequence (Northstar fictional demo call, node 60-6132) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading font-semibold text-xl md:text-2xl text-white">
                How a rep reviews and challenges an AI score
              </h2>
              <p className="text-sm text-white/55">
                Annotated flow from a synthetic Northstar demo call (<code>96/100</code> demo data; dispute form shown before submission).
              </p>
            </div>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
            <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] p-4 md:p-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-4 rounded-[12px] bg-white/[0.02] border border-accent/35 space-y-1.5">
                  <span className="text-xs font-mono text-accent">01 · AI assessment at a glance</span>
                  <p className="text-base font-heading font-bold text-white">96 / 100 (Synthetic demo)</p>
                  <p className="text-xs text-white/65 leading-relaxed">
                    Summarizes the demo call&apos;s AI evaluation alongside the rep-confirmed commercial outcome.
                  </p>
                </div>
                <div className="p-4 rounded-[12px] bg-white/[0.02] border border-accent/35 space-y-1.5">
                  <span className="text-xs font-mono text-accent">02 · Reasoning a rep can inspect</span>
                  <p className="text-sm font-semibold text-white">Price, policy &amp; next step</p>
                  <p className="text-xs text-white/65 leading-relaxed">
                    Summary cites the USD 600 fee, 6-week duration, explicit no-placement-guarantee rule, and Thursday 2:00 PM follow-up.
                  </p>
                </div>
                <div className="p-4 rounded-[12px] bg-white/[0.02] border border-accent/35 space-y-1.5">
                  <span className="text-xs font-mono text-accent">03 · Challenge the assessment</span>
                  <p className="text-sm font-semibold text-white">Report an Issue modal</p>
                  <p className="text-xs text-white/65 leading-relaxed">
                    Rep selects what went wrong, points out the exact inaccurate line, and optionally suggests a correction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Coded Product Showreel */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-white/55">Product walkthrough reel</p>
            <span className="text-xs text-white/40">Interactive · 4 scenes</span>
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

        <div className="space-y-2.5">
          <p className="text-xs font-medium text-white/45">Key insights &amp; honest limitation</p>
          <ul className="space-y-2 text-sm text-white/80">
            <li className="p-3 rounded-[12px] bg-[#14161D] border border-white/10">
              I found during testing that AI was analyzing short hangups and wasting tokens, which led me to design around leadership&apos;s <strong>22s Short-Call Guard</strong> (communicated via PM Gaurav).
            </li>
            <li className="p-3 rounded-[12px] bg-[#14161D] border border-white/10">
              I found that reps felt discouraged when AI misflagged a good call, which led me to give reps a structured <strong>Report an Issue</strong> flow to pinpoint the exact line and suggest a better interpretation.
            </li>
            <li className="p-3 rounded-[12px] bg-[#14161D] border border-amber-500/25">
              <strong>Real product limitation caught:</strong> The report scored <strong>Tone &amp; Energy at 7.5/10</strong> while noting it assessed the transcript without audio analysis. A stronger UI places a <code>Transcript only</code> badge right beside the score so reps know what evidence AI actually used.
            </li>
          </ul>
        </div>
      </section>

      {/* 3. 4-Panel System Scope (with explicit ownership) */}
      <section id="architecture" className="scroll-mt-24 space-y-4">
        <p className="text-xs font-medium text-white/45">System architecture</p>
        <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white">
          System scope across four role panels
        </h2>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/50">
                  <th className="px-4 py-2.5">Panel</th>
                  <th className="px-4 py-2.5">Design ownership</th>
                  <th className="px-4 py-2.5">Core modules</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {PANELS.map((row) => (
                  <tr key={row.panel} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-4 font-medium text-white whitespace-nowrap align-top">
                      {row.panel}
                    </td>
                    <td className={`px-4 py-4 whitespace-nowrap align-top font-medium ${row.owner === 'Led by me' ? 'text-accent' : 'text-white/55'}`}>
                      {row.owner}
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
              <p className="text-sm text-amber-200/90 bg-amber-500/[0.07] border border-amber-500/20 rounded-[8px] px-4 py-3 leading-relaxed">
                <span className="font-medium">Trade-off: </span>
                {d.tradeOff}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Try It Yourself Interactive Sandbox (Real Dispute Form + Demo Evaluation) */}
      <section id="try-it" className="scroll-mt-24 space-y-4">
        <div>
          <p className="text-xs font-medium text-white/45 flex items-center gap-1.5">
            <Sparkles size={13} className="text-accent" />
            Interactive sandbox
          </p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Inspect the evaluation &amp; real dispute form
          </h2>
          <p className="text-sm text-white/60 mt-1">
            Explore the synthetic Northstar demo evaluation (<code>96/100</code>), toggle the <code>Transcript only</code> honesty tag, or test the real dispute fields.
          </p>
        </div>

        <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
          <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
              <div className="flex gap-1.5">
                {[
                  { id: 'coaching', label: 'Post-call report & dispute' },
                  { id: 'gate', label: 'AI Playground (Scenario launch)' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSandboxTab(tab.id)}
                    className={`h-8 px-3 rounded-[8px] text-xs font-medium active:translate-y-[1px] transition-all duration-200 cursor-pointer ${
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
                  className={`h-8 px-3 rounded-[8px] text-xs font-medium border active:translate-y-[1px] transition-all cursor-pointer ${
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
                      AI data is not available, call duration (18s) is under the 22s threshold
                    </p>
                    <p className="text-xs text-white/60 mt-1">
                      Leadership and PM Gaurav scoped 22s as the v1 cutoff so voicemails and immediate hangups do not burn LLM tokens or skew rep averages.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-5 space-y-5">
                  {/* Synthetic Demo Evaluation + Rep Outcome */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-[12px] bg-white/[0.02] border border-white/10 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-white/55">Northstar demo evaluation</span>
                        <span className="px-2 py-0.5 rounded bg-accent/15 text-accent text-xs font-semibold">
                          96 / 100 (Synthetic)
                        </span>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed">
                        AI recognized the <strong>USD 600</strong> fee, 6-week duration, explicit clarification that job placement was never guaranteed, and Thursday 2:00 PM follow-up.
                      </p>
                      <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                        <div className="text-xs text-white/80">
                          Tone &amp; Energy: <strong>7.5/10</strong>{' '}
                          {showTranscriptTag && (
                            <span className="ml-1 px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/30 text-amber-200 text-[10px]">
                              Transcript only (no audio)
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowTranscriptTag((v) => !v)}
                          className="text-[11px] text-accent underline cursor-pointer shrink-0"
                        >
                          {showTranscriptTag ? 'Hide tag' : 'Show tag'}
                        </button>
                      </div>
                    </div>

                    <div className="p-4 rounded-[12px] bg-white/[0.02] border border-white/10 space-y-2.5">
                      <p className="text-xs font-medium text-white/55">Rep-confirmed commercial outcome</p>
                      <div className="flex flex-wrap gap-1.5">
                        {['Converted', 'Follow-up scheduled (Thu 2:00 PM)', 'Lost'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setOutcome(opt)}
                            className={`px-2.5 py-1 rounded-md text-xs border cursor-pointer transition-all ${
                              outcome === opt
                                ? 'bg-white/10 border-accent text-accent font-medium'
                                : 'border-white/10 text-white/60 hover:text-white'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      <p className="text-xs text-white/65">
                        AI evaluates conversation quality while the rep records what actually happened commercially.
                      </p>
                    </div>
                  </div>

                  {/* Real Dispute Form (Pre-submission preview) */}
                  <div className="p-4 rounded-[12px] bg-white/[0.02] border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                        <Flag size={12} className="text-accent" />
                        Report an Issue — DEMO (Form preview before submission)
                      </p>
                      <span className="text-[11px] text-white/45">Manager resolution unverified</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {DISPUTE_REASONS.map((reason) => (
                        <button
                          key={reason}
                          type="button"
                          onClick={() => setDisputeReason(reason)}
                          className={`px-3 py-2 rounded-[8px] border text-left text-xs transition-colors cursor-pointer ${
                            disputeReason === reason
                              ? 'bg-accent/15 border-accent text-white font-medium'
                              : 'border-white/10 text-white/65 hover:border-white/25'
                          }`}
                        >
                          {reason}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={disputeLine}
                        onChange={(e) => setDisputeLine(e.target.value)}
                        placeholder="What did AI get wrong? (Point out exact line...)"
                        className="w-full h-9 px-3 rounded-[8px] bg-black/40 border border-white/15 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent"
                      />
                      <input
                        type="text"
                        value={disputeSuggestion}
                        onChange={(e) => setDisputeSuggestion(e.target.value)}
                        placeholder="What could AI have said instead? (Optional)"
                        className="w-full h-9 px-3 rounded-[8px] bg-black/40 border border-white/15 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>
                </div>
              )
            ) : (
              <div className="p-5 space-y-4">
                <p className="text-xs font-medium text-accent">
                  AI Playground · Scenario creation, assignment &amp; launch
                </p>
                <div className="p-4 rounded-[12px] bg-white/[0.02] border border-white/10 space-y-1">
                  <p className="text-xs text-white/45">Practice-intent confirmation before launch:</p>
                  <p className="text-sm text-white/85 leading-relaxed">
                    &ldquo;Prospect is comparing with a competitor and questioning tuition ROI. Test rep on value framing without making placement guarantees.&rdquo;
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-white/55">
                    {gateConfirmed
                      ? 'Scenario confirmed & launched (post-practice voice report not shown here).'
                      : 'Confirm intent before launching voice practice.'}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setGateConfirmed(false)}
                      className="h-8 px-3 rounded-[8px] border border-white/15 text-xs text-white/75 hover:text-white active:translate-y-[1px] cursor-pointer"
                    >
                      Edit scenario
                    </button>
                    <button
                      type="button"
                      onClick={() => setGateConfirmed(true)}
                      className="inline-flex items-center gap-1.5 h-8 px-4 rounded-[8px] bg-accent text-[#141518] text-xs font-semibold hover:bg-accent-hover active:translate-y-[1px] cursor-pointer"
                    >
                      {gateConfirmed && <Check size={13} />}
                      {gateConfirmed ? 'Launched' : 'Confirm & launch'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Role Clarity */}
      <section id="role-clarity" className="scroll-mt-24 space-y-4">
        <p className="text-xs font-medium text-white/45">Role clarity</p>
        <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white">
          Who owned what across the team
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
                  My ownership (1 of 2 designers)
                </td>
                <td className="px-4 py-4 text-white/85 leading-relaxed">
                  Led the <strong>Sales Representative</strong> and <strong>Manager</strong> workflows, designing AI Playground (scenario creation &amp; launch), AI Call Assist, live diarized transcriptions, suggested talking points, the 2×2 matrix, and the Report an Issue dispute flow.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-4 font-medium text-white whitespace-nowrap align-top">
                  2nd designer
                </td>
                <td className="px-4 py-4 text-white/75 leading-relaxed">
                  Owned the <strong>Organisation Admin</strong> and <strong>Super Admin</strong> panels (reviewed by me for system consistency).
                </td>
              </tr>
              <tr>
                <td className="px-4 py-4 font-medium text-white whitespace-nowrap align-top">
                  Leadership, PM &amp; 6 SDEs
                </td>
                <td className="px-4 py-4 text-white/75 leading-relaxed">
                  Leadership proposed the 22s cutoff (communicated by PM Gaurav); 6 SDEs (including AI engineers Pankaj &amp; Rahul) built the Deepgram/LLM scoring pipelines and web app.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. Observed Rollout (First) + Modeled ROI & Benchmarks (Separated Below) */}
      <section id="results" className="scroll-mt-24 space-y-6">
        <div>
          <p className="text-xs font-medium text-white/45">Results &amp; transparency</p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Observed rollout &amp; 1-month pilot
          </h2>
        </div>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] p-5 space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={17} />
            <p className="text-white/85">
              <strong>Live rollout scale:</strong> Production at{' '}
              <a
                href="https://salescoach.mastersunion.org/"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline"
              >
                salescoach.mastersunion.org
              </a>{' '}
              handling <strong>240–250 calls/day</strong> across <strong>12–15 sales teams</strong>.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={17} />
            <p className="text-white/85">
              <strong>1-Month Pilot Observations:</strong> Tested across internal roleplay (team members posing as prospective higher-ed students) and live student calls. Prospects were impressed by rep readiness and turned into hot leads, while reps and managers reported stronger confidence on calls.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Award className="text-accent shrink-0 mt-0.5" size={17} />
            <p className="text-white/85">
              <strong>External recognition:</strong> Shortlisted at ET Most Innovative AI Product Awards 2026 (SME Track).
            </p>
          </div>
          <p className="text-xs text-white/55 pl-7">
            <strong>Scope &amp; verification boundaries:</strong> External B2B SaaS subscription rollout was scoped out of v1 into Phase 2. Manager ticket resolution after dispute submission and completed AI Playground voice-practice reports remain unverified in the live demo.
          </p>
        </div>

        {/* Clearly separated ROI Model & Benchmarks */}
        <div className="space-y-3">
          <div>
            <p className="text-xs font-medium text-white/45">Modeled projections (not measured post-launch deltas)</p>
            <h3 className="font-heading font-semibold text-lg text-white mt-0.5">
              Platform ROI model &amp; reference benchmarks
            </h3>
          </div>

          <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/50">
                    <th className="px-4 py-2.5">Model / Benchmark</th>
                    <th className="px-4 py-2.5">Figure</th>
                    <th className="px-4 py-2.5">Basis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {ROI_BENCHMARKS.map((b) => (
                    <tr key={b.dimension} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3.5 font-medium text-white">{b.dimension}</td>
                      <td className="px-4 py-3.5 font-semibold text-white/85 whitespace-nowrap">{b.metric}</td>
                      <td className="px-4 py-3.5 text-white/65">{b.basis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  )
}
