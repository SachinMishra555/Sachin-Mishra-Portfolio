import { useEffect, useState } from 'react'
import { Award, CheckCircle2, ChevronLeft, ChevronRight, Maximize2, ShieldAlert, X } from 'lucide-react'
import CaseStudyLayout from './CaseStudyLayout'

const TOC = [
  { id: 'overview', label: 'Annotated report & dispute' },
  { id: 'screens', label: 'Real product screens' },
  { id: 'problem', label: 'Brief, pilot & reframe' },
  { id: 'architecture', label: 'Manager & 4-panel scope' },
  { id: 'decisions', label: 'Decisions & trade-offs' },
  { id: 'role-clarity', label: 'Role clarity' },
  { id: 'results', label: 'Observed rollout & pilot' },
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

const PRODUCT_SCREENS = [
  {
    id: 'call-assist',
    role: 'rep',
    shortLabel: '01 · Call Assist',
    label: '01 · AI Call Assist',
    src: '/salescoach-call-assist.png',
    caption:
      'Live call view (Figma) with Deepgram Nova 3 diarized transcript, real-time suggested talking points, and prospect context.',
  },
  {
    id: 'call-report',
    role: 'rep',
    shortLabel: '02 · Call Report',
    label: '02 · Call Report & Risk Flag (Live)',
    src: '/salescoach-live-call-report.png',
    caption:
      'Live Retina capture from letsdojo.ai: post-call report with Log Outcome, Report An Issue, and two high-severity policy violations citing the Knowledge Base.',
  },
  {
    id: 'manager-dashboard',
    role: 'manager',
    shortLabel: '03 · Dashboard',
    label: '03 · Manager Dashboard (Live)',
    src: '/salescoach-live-dashboard.png',
    caption:
      'Live Retina capture from letsdojo.ai: Manager Dashboard (Sendanglo) showing total teams, reps, analyzed calls, flagged calls, and high-risk call breakdown.',
  },
  {
    id: 'team-skills',
    role: 'manager',
    shortLabel: '04 · Team Skills',
    label: '04 · Teams Needing Attention (Live)',
    src: '/salescoach-live-team-skills.png',
    caption:
      'Live Retina capture from letsdojo.ai: Admissions Team flagged At Risk with 6-skill breakdown gauges across Opening, Listening, Delivery, Value, Objections, and Closing.',
  },
  {
    id: 'team-performance',
    role: 'manager',
    shortLabel: '05 · Leaderboard',
    label: '05 · Team Performance (Live)',
    src: '/salescoach-live-team-performance.png',
    caption:
      'Live Retina capture from letsdojo.ai: manager leaderboard tracking Admissions Team under the Academic Counsellor evaluation framework.',
  },
  {
    id: 'playground',
    role: 'manager',
    shortLabel: '06 · AI Playground',
    label: '06 · AI Playground (Live)',
    src: '/salescoach-live-playground.png',
    caption:
      'Live Retina capture from letsdojo.ai: AI Playground tracking Team Progress and Skills on Real Calls alongside Create & Assign Practice Call.',
  },
  {
    id: 'salesgpt',
    role: 'manager',
    shortLabel: '07 · SalesGPT',
    label: '07 · SalesGPT (Live)',
    src: '/salescoach-live-salesgpt.png',
    caption:
      'Live Retina capture from letsdojo.ai: read-only org assistant for querying call performance, coaching opportunities, and risk trends.',
  },
  {
    id: 'knowledge-base',
    role: 'manager',
    shortLabel: '08 · Knowledge Base',
    label: '08 · Knowledge Base (Live)',
    src: '/salescoach-live-kb.png',
    caption:
      'Live capture from letsdojo.ai: Knowledge Base General Content storing the Admissions Scholarship & Placement Policy used to ground AI talking points and compliance checks.',
  },
  {
    id: 'manager-risks',
    role: 'manager',
    shortLabel: '09 · Risks & Flags',
    label: '09 · Risks & Flags',
    src: '/salescoach-manager-risks.png',
    caption:
      'Compliance risk queue (Figma) where managers inspect flagged statements and review disputed rep calls.',
  },
]

const PANELS = [
  {
    panel: 'Sales Representative',
    owner: 'Led by me',
    scope: 'AI Call Assist, live diarized transcriptions, suggested talking points, AI Playground, post-call report & dispute form',
  },
  {
    panel: 'Manager',
    owner: 'Led by me',
    scope: '2×2 matrix, Bayesian leaderboard, 6-axis skills radar, Assign Practice Call, Feedback Clusters',
  },
  {
    panel: 'Organisation Admin',
    owner: '2nd designer (reviewed by me)',
    scope: 'Org setup checklist, user & team provisioning, RBAC roles, Exotel / Callyzer / Deepgram integrations, Knowledge Base',
  },
  {
    panel: 'Super Admin',
    owner: '2nd designer (reviewed by me)',
    scope: 'Multi-org governance, subscription plans, global token usage & cost analytics',
  },
]

const DECISIONS = [
  {
    num: '01',
    title: '22s short-call guard before LLM scoring',
    choice:
      'Designed skipped call states around the 22-second threshold proposed by leadership (via PM Gaurav), blocking LLM scoring on brief hangups.',
    reason:
      'Voicemails and immediate hangups under 22s were wasting LLM tokens and dragging down rep averages during testing.',
    tradeOff:
      'A practical v1 cutoff: brief connects under 22s do not receive automated scoring.',
  },
  {
    num: '02',
    title: '2×2 Quadrant alongside the Bayesian Performance Index',
    choice:
      'Split evaluation into independent Conversion vs. Compliance axes (Ideal, Safe but weak, Risky seller, Weak & risky) rather than relying on a single leaderboard rank.',
    reason:
      'A single blended score lets high-converting reps hide compliance violations like unauthorized placement guarantees.',
    tradeOff:
      'Managers track two dimensions instead of one headline number, adding a slight initial learning curve.',
  },
  {
    num: '03',
    title: 'Separating scenario launch from post-call evidence disclosure',
    choice:
      'In AI Playground, reps confirm the generated scenario before launching; in post-call reports, AI discloses text-only limits (e.g., Tone & Energy 7.5/10 assessed from transcript without audio).',
    reason:
      'Combining practice creation and low-confidence call scoring under one label hides whether an issue came from a prompt or missing audio.',
    tradeOff:
      'Live reports currently disclose transcript-only scoring inside explanatory copy; an inline "Transcript only" badge is a proposed improvement.',
  },
  {
    num: '04',
    title: 'Structured "Report an Issue" dispute form beside the AI summary',
    choice:
      'Gave reps a structured dispute modal (issue category, exact inaccurate line, and optional suggested correction) alongside the rep-confirmed commercial outcome.',
    reason:
      'A compliance flag is harmful if it is wrong and cannot be challenged; reps separate AI call evaluation from what actually happened commercially.',
    tradeOff:
      'Requires a manager review queue for disputed tickets (manager resolution after submission remains unverified in the live demo).',
  },
]

export default function SalesCoachCaseStudy({ onBack }) {
  const [screenRole, setScreenRole] = useState('all')
  const [screenId, setScreenId] = useState('call-report')
  const [enlarged, setEnlarged] = useState(null)

  const filteredScreens =
    screenRole === 'all'
      ? PRODUCT_SCREENS
      : PRODUCT_SCREENS.filter((s) => s.role === screenRole)
  const activeIndex = Math.max(
    0,
    filteredScreens.findIndex((s) => s.id === screenId),
  )
  const activeScreen = filteredScreens[activeIndex] || filteredScreens[0]

  const handleRoleChange = (nextRole) => {
    setScreenRole(nextRole)
    const nextList =
      nextRole === 'all'
        ? PRODUCT_SCREENS
        : PRODUCT_SCREENS.filter((s) => s.role === nextRole)
    if (!nextList.some((s) => s.id === screenId) && nextList[0]) {
      setScreenId(nextList[0].id)
    }
  }

  const stepScreen = (delta) => {
    const nextIdx = (activeIndex + delta + filteredScreens.length) % filteredScreens.length
    setScreenId(filteredScreens[nextIdx].id)
  }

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
      {/* 1. Real Annotated Report + Rep-Confirmed Outcome */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <p className="text-sm text-white/75 leading-relaxed">
          Originally built and deployed for Master&apos;s Union (<code>salescoach.mastersunion.org</code>); now publicly productized as <strong>Let&apos;s Dojo AI</strong> (<code>letsdojo.ai</code>) around the 4-stage SPAR framework (Simulate → Prompt → Assure → Refine).
        </p>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading font-semibold text-xl md:text-2xl text-white">
                How a rep reviews and challenges an AI score
              </h2>
              <p className="text-sm text-white/65">
                Production UI from a fictional Northstar demo call. Click to enlarge.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setEnlarged({
                  src: '/salescoach-annotated-report.png',
                  label: 'Annotated SalesCoach live report and Report an Issue form',
                })
              }
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[8px] border border-white/15 text-xs text-white/80 hover:border-accent hover:text-accent cursor-pointer transition-colors"
            >
              <Maximize2 size={12} />
              Enlarge frame
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              setEnlarged({
                src: '/salescoach-annotated-report.png',
                label: 'Annotated SalesCoach live report and Report an Issue form',
              })
            }
            className="w-full text-left rounded-[20px] border border-white/10 bg-[#14161D] p-1 hover:border-accent/50 transition-colors cursor-zoom-in"
          >
            <div className="rounded-[16px] overflow-hidden border border-white/[0.06] bg-[#0B0C10]">
              <img
                src="/salescoach-annotated-report.png"
                alt="Annotated SalesCoach live report and Report an Issue dispute form"
                className="hidden sm:block w-full h-auto object-cover"
              />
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
              <span className="text-xs font-medium text-white/75">
                Calls row pairing: AI evaluation + rep-confirmed commercial outcome
              </span>
              <span className="text-[11px] font-mono text-white/50">Synthetic Northstar call</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="h-9 border-b border-white/10 text-xs text-white/55">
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
      </section>

      {/* 2. Real Product Screens (Role Segmented Control + Thumbnail Filmstrip) */}
      <section id="screens" className="scroll-mt-24 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-white/50">
              Production UI · Live &amp; Figma captures
            </p>
            <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
              Rep &amp; Manager screens in production
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter screens by role"
            className="inline-flex items-center self-start md:self-auto rounded-xl border border-white/10 bg-[#14161D] p-1 gap-1"
          >
            {[
              { id: 'all', label: `All (${PRODUCT_SCREENS.length})` },
              { id: 'rep', label: `Rep (${PRODUCT_SCREENS.filter((s) => s.role === 'rep').length})` },
              {
                id: 'manager',
                label: `Manager (${PRODUCT_SCREENS.filter((s) => s.role === 'manager').length})`,
              },
            ].map((tab) => {
              const selected = screenRole === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => handleRoleChange(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-accent text-[#141518]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
          <div className="rounded-[16px] overflow-hidden border border-white/[0.06] bg-[#0B0C10]">
            <div className="px-4 py-2.5 border-b border-white/10 bg-[#12141B] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <span className="text-xs font-mono text-white/75 truncate">
                  {activeScreen.label}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-mono text-white/40 mr-1">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredScreens.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => stepScreen(-1)}
                  aria-label="Previous screen"
                  className="p-1 rounded-md border border-white/10 text-white/65 hover:text-white hover:border-white/25 cursor-pointer transition-colors"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => stepScreen(1)}
                  aria-label="Next screen"
                  className="p-1 rounded-md border border-white/10 text-white/65 hover:text-white hover:border-white/25 cursor-pointer transition-colors"
                >
                  <ChevronRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setEnlarged(activeScreen)}
                  className="inline-flex items-center gap-1 pl-2 pr-2.5 py-1 rounded-md border border-white/10 text-[11px] text-accent hover:text-white hover:border-white/25 cursor-pointer transition-colors"
                >
                  <Maximize2 size={12} />
                  Expand
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setEnlarged(activeScreen)}
              className="w-full block max-h-[540px] overflow-y-auto overflow-x-hidden cursor-zoom-in text-left"
              aria-label={`Expand ${activeScreen.label}`}
            >
              <img
                src={activeScreen.src}
                alt={`SalesCoach ${activeScreen.label}`}
                className="w-full h-auto block"
              />
            </button>
          </div>
        </div>

        {/* Horizontal thumbnail filmstrip */}
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {filteredScreens.map((screen) => {
            const active = screen.id === activeScreen.id
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => setScreenId(screen.id)}
                className={`group w-[132px] shrink-0 rounded-xl border p-1 text-left cursor-pointer transition-all ${
                  active
                    ? 'border-accent bg-accent/10'
                    : 'border-white/10 bg-[#14161D] hover:border-white/25'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0B0C10]">
                  <img
                    src={screen.src}
                    alt={screen.shortLabel}
                    className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <p
                  className={`mt-1.5 px-1 pb-0.5 text-[11px] font-medium truncate ${
                    active ? 'text-accent' : 'text-white/65 group-hover:text-white'
                  }`}
                >
                  {screen.shortLabel}
                </p>
              </button>
            )
          })}
        </div>

        <p className="text-sm text-white/75 leading-relaxed">
          {activeScreen.caption}
        </p>
      </section>

      {/* 3. Problem, Pilot Observation & Reframe */}
      <section id="problem" className="scroll-mt-24 space-y-5">
        <p className="text-xs font-medium text-white/50">The problem &amp; pilot reframe</p>
        <h2 className="font-heading font-bold text-2xl md:text-[30px] leading-tight text-white">
          Managers couldn&apos;t review 240–250 calls a day. Early AI scoring created a trust problem.
        </h2>
        <p className="text-base text-white/80 leading-relaxed">
          Across Master&apos;s Union&apos;s 12–15 sales teams, managers could manually review only a fraction of daily prospect calls. Automated AI scoring promised full coverage, but early testing surfaced two blockers: brief hangups skewed rep averages, and noisy audio triggered false compliance flags that reps couldn&apos;t challenge.
        </p>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] p-5 space-y-2.5 text-sm">
          <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
            <ShieldAlert size={14} />
            Pilot observation: short hangups &amp; unverified flags
          </p>
          <p className="text-white/80 leading-relaxed">
            In early runs, calls under 22 seconds (voicemails, wrong numbers, immediate disconnects) were sent to the LLM, burning tokens and pulling down rep averages. Leadership (via PM Gaurav) set a <strong>22s short-call cutoff</strong>, and I designed skipped-call states plus the <strong>Report an Issue</strong> form so reps can challenge bad flags before managers act on them.
          </p>
        </div>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/55">
                  <th className="px-4 py-2.5">Original brief</th>
                  <th className="px-4 py-2.5">What testing revealed (the reframe)</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr>
                  <td className="px-4 py-4 text-white/75 leading-relaxed align-top border-r border-white/10 sm:w-1/2">
                    Build a tool so sales reps improve skills and student conversions, while managers evaluate performance and training needs.
                  </td>
                  <td className="px-4 py-4 text-white/85 leading-relaxed align-top sm:w-1/2">
                    Reps won&apos;t adopt AI coaching if short calls tank scores or wrong flags go unchallenged, so v1 prioritized trust guardrails before external B2B commercialization.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Manager Workflow Example + 4-Panel System Scope */}
      <section id="architecture" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-white/50">Manager workflow &amp; system scope</p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            How a manager coaches a high-converting, low-compliance rep
          </h2>
        </div>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] p-5 space-y-2.5 text-sm">
          <p className="text-xs font-medium text-accent">
            Illustrative scenario · 89% conversion / 71% compliance
          </p>
          <p className="text-white/80 leading-relaxed">
            A single blended score would rank this rep near the top and hide unauthorized promises. On the Manager <strong>2×2 Quadrant</strong>, they land in <em>Risky Seller</em> (high conversion, low compliance). The manager inspects flagged violations, then opens <strong>AI Playground</strong> to assign a targeted practice call.
          </p>
        </div>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/55">
                  <th className="px-4 py-2.5">Panel</th>
                  <th className="px-4 py-2.5">Design ownership</th>
                  <th className="px-4 py-2.5">Core modules</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {PANELS.map((row) => (
                  <tr key={row.panel} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-4 font-medium text-white sm:whitespace-nowrap align-top">
                      {row.panel}
                    </td>
                    <td className="px-4 py-4 text-accent text-xs font-medium sm:whitespace-nowrap align-top">
                      {row.owner}
                    </td>
                    <td className="px-4 py-4 text-white/75 leading-relaxed">{row.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Decisions & Trade-offs */}
      <section id="decisions" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-white/50">Design decisions</p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Trust guardrails and what each one cost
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
                <span className="text-white/55 font-medium">Choice: </span>
                {d.choice}
              </p>
              <p className="text-sm md:text-[15px] text-white/75 leading-relaxed">
                <span className="text-white/55 font-medium">Why: </span>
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

      {/* 6. Role Clarity */}
      <section id="role-clarity" className="scroll-mt-24 space-y-4">
        <p className="text-xs font-medium text-white/50">Role clarity</p>
        <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white">
          Who owned what across the team
        </h2>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="h-10 border-b border-white/10 bg-white/[0.02] text-xs font-medium text-white/55">
                  <th className="px-4 py-2.5">Owner</th>
                  <th className="px-4 py-2.5">Responsibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                <tr>
                  <td className="px-4 py-4 font-medium text-accent sm:whitespace-nowrap align-top">
                    My ownership (1 of 2 designers)
                  </td>
                  <td className="px-4 py-4 text-white/85 leading-relaxed">
                    Led the <strong>Sales Representative</strong> and <strong>Manager</strong> workflows (AI Playground, AI Call Assist, live transcripts, talking points, 2×2 matrix, and Report an Issue), plus Color Tokens, Typography, Iconography, Avatar, Button, Toggles, and Search in Master&apos;s Union&apos;s shared design system (adopted across 5 products).
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-4 font-medium text-white sm:whitespace-nowrap align-top">
                    2nd designer
                  </td>
                  <td className="px-4 py-4 text-white/75 leading-relaxed">
                    Owned the <strong>Organisation Admin</strong> and <strong>Super Admin</strong> panels (reviewed by me for system consistency).
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-4 font-medium text-white sm:whitespace-nowrap align-top">
                    Leadership, PM &amp; 6 SDEs
                  </td>
                  <td className="px-4 py-4 text-white/75 leading-relaxed">
                    Leadership proposed the 22s cutoff (via PM Gaurav); 6 SDEs (including AI engineers Pankaj &amp; Rahul) built the Deepgram/LLM scoring pipelines and web app.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Observed Rollout, Pilot & Honest Boundaries */}
      <section id="results" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-medium text-white/50">Observed rollout &amp; pilot</p>
          <h2 className="font-heading font-bold text-2xl md:text-[28px] text-white mt-1">
            Live deployment, pilot confidence &amp; honest boundaries
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {[
            { num: '240–250', label: 'Daily prospect calls across 12–15 Master’s Union teams' },
            { num: '1-mo pilot', label: 'Reps & managers reported greater call confidence' },
            { num: 'ET AI 2026', label: 'Shortlisted · Most Innovative AI Product Awards (SME)' },
          ].map((m) => (
            <div key={m.label} className="p-4 rounded-[16px] bg-[#14161D] border border-white/10">
              <p className="font-heading font-bold text-2xl text-accent">{m.num}</p>
              <p className="text-xs text-white/75 mt-1 leading-relaxed">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[16px] border border-white/10 bg-[#14161D] p-5 space-y-3 text-sm">
          <div className="flex items-start gap-2.5">
            <Award className="text-accent shrink-0 mt-0.5" size={18} />
            <p className="text-white/85 leading-relaxed">
              <strong>ET AI Awards 2026 Shortlisted:</strong> Recognized in the SME Track (Marketing, Customer Experience &amp; Revenue Growth) for Masters&apos; Union / Shanti Informatics.{' '}
              <a
                href="https://economictimes.indiatimes.com/et-spotlight/et-ai-awards-2026/shortlisted"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline"
              >
                Verify shortlist
              </a>
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
            <p className="text-white/75 leading-relaxed">
              <strong>Scope &amp; verification boundaries:</strong> External B2B SaaS rollout was scoped out of v1 into Phase 2. Manager ticket resolution after dispute submission and completed AI Playground voice-practice reports remain unverified in the live demo.
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Enlarged Frame */}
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
            className="relative max-w-[1160px] w-full max-h-[90vh] rounded-[20px] border border-white/15 bg-[#0B0C10] p-2 cursor-default flex flex-col"
          >
            <button
              type="button"
              onClick={() => setEnlarged(null)}
              aria-label="Close enlarged view"
              className="absolute -top-3 -right-3 z-20 w-9 h-9 rounded-full bg-[#16181F] border border-white/20 text-white flex items-center justify-center hover:border-accent hover:text-accent cursor-pointer"
            >
              <X size={16} />
            </button>
            <div className="overflow-y-auto rounded-[14px]">
              <img
                src={enlarged.src}
                alt={enlarged.label}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}
    </CaseStudyLayout>
  )
}
