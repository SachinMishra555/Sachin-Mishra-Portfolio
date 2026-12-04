import { useState } from 'react'
import { Award, Check, CheckCircle2, Flag, Maximize2, ShieldAlert, Sparkles, X } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'
import SalesCoachShowreel from './SalesCoachShowreel'

const TOC = [
  { id: 'overview', label: 'Annotated report & reel' },
  { id: 'problem', label: 'Brief, pilot & reframe' },
  { id: 'architecture', label: 'Manager & 4-panel scope' },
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
    value: 'Built for Master’s Union (240–250 calls/day across 12–15 teams), now publicly productized as Let’s Dojo AI.',
  },
  {
    label: 'Outcome',
    value: 'Reps and managers reported greater confidence during the one-month pilot; ET AI Awards 2026 shortlisted.',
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
    scope: '2×2 performance matrix, Bayesian leaderboard, 6-axis skills radar, Assign Practice Call, Feedback Clusters, Evaluation Methods',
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
    title: '2×2 Quadrant alongside the Bayesian Performance Index',
    choice:
      'Split evaluation into independent Conversion vs. Compliance axes (Ideal, Safe but weak, Risky seller, Weak & risky) rather than relying on a single leaderboard rank.',
    reason:
      'A single blended score lets high-converting reps hide compliance violations (e.g., unauthorized placement guarantees).',
    tradeOff:
      'Managers must track two dimensions instead of one headline number, adding initial learning curve.',
  },
  {
    num: '03',
    title: 'Separating scenario launch from post-call evidence disclosure',
    choice:
      'In AI Playground, reps review the generated scenario description before Save to Library / Save & Assign; in post-call reports, AI discloses text-only constraints (e.g., Tone & Energy 7.5/10 assessed from transcript without audio).',
    reason:
      'Combining practice creation and low-confidence call scoring under one label hides whether an issue came from a prompt or missing audio.',
    tradeOff:
      'Live reports currently disclose transcript-only scoring inside explanatory copy; adding an inline "Transcript only" badge beside the score is a proposed improvement.',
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
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [sandboxTab, setSandboxTab] = useState('coaching')
  const [outcome, setOutcome] = useState('Interested – Follow up needed')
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
      badge="Built for Master’s Union (salescoach.mastersunion.org) · Now Let’s Dojo AI"
      onBack={onBack}
      toc={TOC}
      tldr={TLDR}
      railMeta={[
        { label: 'Year', value: '2026' },
        { label: 'Deployment', value: "Masters' Union" },
        { label: 'Public product', value: "Let's Dojo AI" },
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
        { label: 'Live deployment', href: 'https://salescoach.mastersunion.org/' },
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
      {/* 1. Real Annotated Report + Rep-Confirmed Outcome + Illustrative Walkthrough */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <p className="text-xs text-white/60 leading-relaxed">
          Originally built and deployed for Master&apos;s Union (<code>salescoach.mastersunion.org</code>); now publicly productized as <strong>Let&apos;s Dojo AI</strong> (<code>letsdojo.ai</code>).
        </p>

        {/* Real Annotated Figma Frame (Click to Enlarge) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading font-semibold text-xl md:text-2xl text-white">
                How a rep reviews and challenges an AI score
              </h2>
              <p className="text-sm text-white/55">
                Production UI from a fictional Northstar demo call. Click to enlarge.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[8px] border border-white/15 text-xs text-white/80 hover:border-accent hover:text-accent cursor-pointer transition-colors"
            >
              <Maximize2 size={12} />
              Enlarge frame
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="w-full text-left rounded-[20px] border border-white/10 bg-[#14161D] p-1 hover:border-accent/50 transition-colors cursor-zoom-in"
          >
            <div className="rounded-[16px] overflow-hidden border border-white/[0.06] bg-[#0B0C10]">
              {/* Desktop full annotated frame */}
              <img
                src="/salescoach-annotated-report.png"
                alt="Annotated SalesCoach live report and Report an Issue dispute form"
                className="hidden sm:block w-full h-auto object-cover"
              />
              {/* Mobile split: full overview + zoomed dispute form */}
              <div className="sm:hidden space-y-2 p-2">
                <img
                  src="/salescoach-annotated-report.png"
                  alt="Annotated SalesCoach live report"
                  className="w-full h-auto rounded-[12px]"
                />
                <img
                  src="/salescoach-annotated-right.png"
                  alt="Report an Issue dispute form close-up"
                  className="w-full h-auto rounded-[12px]"
                />
              </div>
            </div>
          </button>

          {/* Paired Calls Row: AI Score 96 + Rep-Confirmed Commercial Outcome */}
          <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
              <span className="text-xs font-medium text-white/65">
                Calls row pairing: AI evaluation + rep-confirmed commercial outcome
              </span>
              <span className="text-[11px] font-mono text-white/40">Synthetic Northstar call</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="h-9 border-b border-white/10 text-xs text-white/45">
                    <th className="px-4 py-2">Call</th>
                    <th className="px-4 py-2">AI score</th>
                    <th className="px-4 py-2">Rep-confirmed outcome</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-3 text-white font-medium">
                      DEMO — Northstar pricing &amp; placement call
                    </td>
                    <td className="px-4 py-3 font-semibold text-emerald-400 whitespace-nowrap">
                      96 / 100
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/15 border border-accent/35 text-accent text-xs font-medium">
                        Interested – Follow up needed
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Illustrative Walkthrough Reel */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-white/55">
              Illustrative walkthrough (coded UI sequence, not a raw screen recording)
            </p>
            <span className="text-xs text-white/40">4 scenes</span>
          </div>
          <SalesCoachShowreel />
        </div>
      </section>

      {/* 2. Brief, Pilot Observation & Reframe */}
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

        {/* One Concrete Pilot Example */}
        <div className="rounded-[16px] border border-white/10 bg-[#14161D] p-4 md:p-5 space-y-2 text-sm">
          <p className="text-xs font-medium text-accent">
            Pilot observation that changed the design (anonymized example)
          </p>
          <p className="text-white/80 leading-relaxed">
            <strong>Original AI behavior:</strong> Early pilot runs scored every call indiscriminately—including 15–20s voicemails and noisy prospect lines where speaker diarization misattributed phrasing, flagging compliant reps for missing disclosures.
          </p>
          <p className="text-white/75 leading-relaxed">
            <strong>What we learned &amp; changed:</strong> Reps felt penalized for hangups and audio artifacts they couldn&apos;t control. Leadership (via PM Gaurav) set a <strong>22s short-call cutoff</strong>, and I designed skipped-call states plus the <strong>Report an Issue</strong> form so reps can challenge bad flags before managers act on them.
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
      </section>

      {/* 3. Manager Workflow Example + 4-Panel System Scope */}
      <section id="architecture" className="scroll-mt-24 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-medium text-white/45">Manager workflow &amp; system scope</p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white">
            How a manager coaches a high-converting, low-compliance rep
          </h2>
        </div>

        {/* Concrete Manager Example */}
        <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
          <div className="rounded-[16px] border border-white/[0.06] bg-[#0E1015] p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-[12px] bg-red-500/[0.07] border border-red-500/25 space-y-1">
                <span className="text-[11px] font-mono text-red-300">Step 01 · Spot in 2×2 Matrix</span>
                <p className="font-semibold text-white">89% Conv. · 71% Comp. (Illustrative)</p>
                <p className="text-xs text-white/65">
                  In the 2×2 view, this illustrative rep stands out as a <strong>Risky seller</strong>, hidden if you only looked at a blended leaderboard rank.
                </p>
              </div>
              <div className="p-3.5 rounded-[12px] bg-white/[0.03] border border-white/10 space-y-1">
                <span className="text-[11px] font-mono text-accent">Step 02 · Inspect 6-Axis Radar</span>
                <p className="font-semibold text-white">Pinpoint Accuracy vs. Close gap</p>
                <p className="text-xs text-white/65">
                  Manager checks the 6-axis Skills Radar (Accuracy, Completeness, Objection Handling, Engagement, Personalisation, Close Execution).
                </p>
              </div>
              <div className="p-3.5 rounded-[12px] bg-white/[0.03] border border-white/10 space-y-1">
                <span className="text-[11px] font-mono text-emerald-400">Step 03 · Open AI Playground</span>
                <p className="font-semibold text-white">Configure &amp; Save &amp; Assign</p>
                <p className="text-xs text-white/65">
                  Manager opens <code>AI Playground</code> separately to configure a targeted no-guarantee pricing drill and click <code>Save &amp; Assign</code>.
                </p>
              </div>
            </div>
            <p className="text-xs text-white/55">
              <strong>How 2×2 relates to the Performance Index:</strong> The Bayesian-smoothed Performance Index (<code>K = 10</code>) ranks overall volume-adjusted consistency on the Leaderboard, while the 2×2 matrix separates Conversion from Compliance so high-closing risky reps cannot hide.
            </p>
          </div>
        </div>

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

      {/* 5. Try It Yourself Interactive Sandbox */}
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
            Explore the synthetic Northstar demo evaluation (<code>96/100</code>), toggle the proposed <code>Transcript only</code> badge, or test the real dispute fields.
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
                      <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs text-white/80">
                          Tone &amp; Energy: <strong>7.5/10</strong>{' '}
                          {showTranscriptTag && (
                            <span className="ml-1 px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/30 text-amber-200 text-[10px]">
                              Proposed improvement: Transcript only
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowTranscriptTag((v) => !v)}
                          className="text-[11px] text-accent underline cursor-pointer shrink-0"
                        >
                          {showTranscriptTag ? 'Hide proposed badge' : 'Show proposed badge'}
                        </button>
                      </div>
                    </div>

                    <div className="p-4 rounded-[12px] bg-white/[0.02] border border-white/10 space-y-2.5">
                      <p className="text-xs font-medium text-white/55">Rep-confirmed commercial outcome</p>
                      <div className="flex flex-wrap gap-1.5">
                        {['Converted', 'Interested – Follow up needed', 'Lost'].map((opt) => (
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
                        placeholder="What exactly did AI get wrong? (Point out exact line...)"
                        className="w-full h-9 px-3 rounded-[8px] bg-black/40 border border-white/15 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent"
                      />
                      <input
                        type="text"
                        value={disputeSuggestion}
                        onChange={(e) => setDisputeSuggestion(e.target.value)}
                        placeholder="What could the AI have said instead? (Optional)"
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
                  <p className="text-xs text-white/45">Generated scenario description:</p>
                  <p className="text-sm text-white/85 leading-relaxed">
                    &ldquo;Prospect is comparing with a competitor and questioning tuition ROI. Test rep on value framing without making placement guarantees.&rdquo;
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-white/55">
                    {gateConfirmed
                      ? 'Saved & assigned to rep (post-practice voice feedback report not yet verified).'
                      : 'Review generated scenario before saving to library or assigning.'}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setGateConfirmed(false)}
                      className="h-8 px-3 rounded-[8px] border border-white/15 text-xs text-white/75 hover:text-white active:translate-y-[1px] cursor-pointer"
                    >
                      Save to Library
                    </button>
                    <button
                      type="button"
                      onClick={() => setGateConfirmed(true)}
                      className="inline-flex items-center gap-1.5 h-8 px-4 rounded-[8px] bg-accent text-[#141518] text-xs font-semibold hover:bg-accent-hover active:translate-y-[1px] cursor-pointer"
                    >
                      {gateConfirmed && <Check size={13} />}
                      {gateConfirmed ? 'Saved & Assigned' : 'Save & Assign'}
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

      {/* 7. Observed Rollout + Modeled ROI */}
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
              (productized as Let&apos;s Dojo AI) handling <strong>240–250 calls/day</strong> across <strong>12–15 sales teams</strong>.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={17} />
            <p className="text-white/85">
              <strong>1-Month Pilot Observations (reported by pilot leads &amp; sales team):</strong> Tested across internal roleplay (staff acting as prospective higher-ed students) and live student calls. Pilot leads observed that prospects responded well to rep preparation and progressed as hot leads, while reps and managers reported higher confidence on calls.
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

      {/* Lightbox Modal for Enlarged Annotated Frame */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged annotated SalesCoach report"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[1160px] w-full rounded-[20px] border border-white/15 bg-[#0B0C10] p-2 cursor-default"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close enlarged view"
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#16181F] border border-white/20 text-white flex items-center justify-center hover:border-accent hover:text-accent cursor-pointer"
            >
              <X size={16} />
            </button>
            <img
              src="/salescoach-annotated-report.png"
              alt="Enlarged annotated SalesCoach live report and Report an Issue form"
              className="w-full h-auto rounded-[14px]"
            />
          </div>
        </div>
      )}
    </CaseStudyLayout>
  )
}
