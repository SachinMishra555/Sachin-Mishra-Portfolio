import { useEffect, useState } from 'react'
import {
  Award,
  BarChart3,
  BookOpen,
  Check,
  Flag,
  LayoutDashboard,
  Mic,
  Pause,
  PhoneCall,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react'

const SCENES = [
  { id: '01', nav: 'Calls', label: 'Call Assist & Talking Points', duration: 4200 },
  { id: '02', nav: 'AI Playground', label: 'AI Playground & Gate', duration: 4200 },
  { id: '03', nav: 'Leaderboard', label: 'Leaderboard & Compliance', duration: 4600 },
  { id: '04', nav: 'Risks', label: 'Evidence & Human Override', duration: 4000 },
]

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Calls', icon: PhoneCall },
  { label: 'Leads', icon: Users },
  { label: 'AI Playground', icon: Sparkles },
  { label: 'Leaderboard', icon: Trophy },
  { label: 'Risks', icon: ShieldAlert },
  { label: 'Knowledge Base', icon: BookOpen },
]

const LEADERBOARD_ROWS = [
  { name: 'Aarav Mehta', calls: 42, compliance: 96, conversion: 84, status: 'Ideal', tone: 'emerald' },
  { name: 'Neha Kapoor', calls: 38, compliance: 94, conversion: 81, status: 'Ideal', tone: 'emerald' },
  { name: 'Rohan Verma', calls: 35, compliance: 71, conversion: 89, status: 'Risky seller', tone: 'red' },
  { name: 'Ananya Iyer', calls: 29, compliance: 92, conversion: 76, status: 'Safe', tone: 'amber' },
]

export default function SalesCoachShowreel() {
  const [scene, setScene] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      setScene((prev) => (prev + 1) % SCENES.length)
    }, SCENES[scene].duration)
    return () => clearTimeout(timer)
  }, [scene, playing])

  const activeNav = SCENES[scene].nav

  return (
    <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
      <div className="rounded-[16px] border border-white/[0.06] bg-[#08090D] overflow-hidden">
        {/* 16:9 Stage with Mac Window Frame */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden p-2.5 sm:p-4 flex flex-col select-none">
          {/* Subtle ambient glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 60% 35%, rgba(248, 207, 37, 0.08), transparent 60%)',
            }}
          />

          {/* Realistic Mac Browser Window */}
          <div className="relative flex-1 rounded-[12px] border border-white/15 bg-[#0D0E12] shadow-2xl overflow-hidden flex flex-col">
            {/* macOS Window Chrome */}
            <div className="h-7 sm:h-8 px-3 border-b border-white/10 bg-[#14161D] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <div className="px-3 py-0.5 rounded-md bg-black/40 border border-white/10 text-[10px] font-mono text-white/55">
                salescoach.mastersunion.org
              </div>
              <div className="hidden sm:flex items-center gap-1 text-[10px] text-accent font-medium">
                <Award size={11} /> ET AI &apos;26
              </div>
            </div>

            {/* App Shell: Real Left Sidebar + Main Content */}
            <div className="flex-1 flex min-h-0 overflow-hidden">
              {/* Left Sidebar */}
              <aside className="hidden sm:flex w-[148px] md:w-[164px] shrink-0 border-r border-white/10 bg-[#0B0C10] p-2.5 flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 px-2 py-1">
                    <span className="w-5 h-5 rounded-md bg-accent text-[#141518] font-bold text-[11px] flex items-center justify-center">
                      S
                    </span>
                    <span className="text-xs font-semibold text-white">SalesCoach</span>
                  </div>

                  <ul className="space-y-0.5">
                    {NAV_ITEMS.map((item) => {
                      const Icon = item.icon
                      const isActive = item.label === activeNav
                      return (
                        <li
                          key={item.label}
                          className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] transition-all duration-300 ${
                            isActive
                              ? 'bg-accent/15 text-accent font-medium border border-accent/30'
                              : 'text-white/50 border border-transparent'
                          }`}
                        >
                          <Icon size={12} />
                          <span className="truncate">{item.label}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <div className="px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-[10px] text-white/55">
                  <span className="text-white font-medium block">Hi, Sachin</span>
                  Sales Rep · Manager
                </div>
              </aside>

              {/* Main Viewport */}
              <div className="flex-1 relative overflow-hidden bg-[#0E1015] p-3 sm:p-4">
                {/* Scene 01: Live Call Assist & Suggested Talking Points */}
                <div
                  className={`absolute inset-3 sm:inset-4 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    scene === 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div>
                      <p className="text-xs font-semibold text-white">Live Call Assist · Prospect #1042</p>
                      <p className="text-[10px] text-white/45">Deepgram Nova 3 diarized stream</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px]">
                      <Mic size={10} /> Live · 04:18
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-2.5 my-auto py-2">
                    <div className="rounded-xl border border-white/10 bg-[#13151C] p-3 space-y-2 text-[11px]">
                      <p className="text-white/45 text-[10px] font-medium">Live Transcription</p>
                      <div className="p-2 rounded-lg bg-white/[0.03] text-white/75">
                        <span className="text-white/40 text-[10px] block">Prospect</span>
                        &ldquo;How is the fee different from other MBA programs?&rdquo;
                      </div>
                      <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10 text-white/90">
                        <span className="text-accent text-[10px] block">Rep (Speaking)</span>
                        &ldquo;Great question—let me walk you through the hands-on...&rdquo;
                      </div>
                    </div>

                    <div className="relative rounded-xl border border-accent/45 bg-[#161822] p-3 flex flex-col justify-between shadow-lg">
                      <div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-accent">
                          <Sparkles size={10} /> Suggested Talking Point
                        </span>
                        <p className="text-[11px] text-white/85 mt-1.5 leading-relaxed">
                          &ldquo;Highlight the 1-year practitioner-led format and audited placement report—avoid guaranteeing CTC.&rdquo;
                        </p>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[10px] text-emerald-400">Compliance safe ✓</span>
                        <span className="px-2 py-1 rounded bg-accent text-[#141518] text-[10px] font-semibold">
                          Use point
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4 absolute bottom-2 right-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] animate-bounce"
                      >
                        <path d="M4 3 L19 11 L12 13 L10 20 Z" fill="#FFFFFF" stroke="#08090D" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>

                  <p className="text-[10px] text-white/45">
                    Real-time guidance surfaces Knowledge Base talking points mid-call.
                  </p>
                </div>

                {/* Scene 02: AI Playground & Interpretation Gate */}
                <div
                  className={`absolute inset-3 sm:inset-4 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    scene === 1 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div>
                      <p className="text-xs font-semibold text-white">AI Playground · Objection Practice</p>
                      <p className="text-[10px] text-white/45">Quick Practice &amp; End-to-End Simulations</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-accent/15 text-accent text-[10px] font-medium">
                      Interpretation Gate
                    </span>
                  </div>

                  <div className="my-auto rounded-xl border border-white/15 bg-[#13151C] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-accent">
                        What AI understood from your scenario
                      </span>
                      <span className="text-[10px] text-emerald-400">Confidence: High</span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-white/85 leading-relaxed bg-black/30 rounded-lg p-2.5 border border-white/5">
                      &ldquo;Simulate a skeptical prospect comparing tuition ROI. Test rep on value framing without unauthorized placement promises.&rdquo;
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] text-white/50">
                        Persona calibrated · 6 skills scored
                      </span>
                      <div className="relative flex items-center gap-1.5">
                        <span className="px-2.5 py-1 rounded border border-white/15 text-[10px] text-white/70">
                          Edit
                        </span>
                        <span className="px-2.5 py-1 rounded bg-accent text-[#141518] text-[10px] font-semibold">
                          Start practice →
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-white/45">
                    Confirms AI persona intent before spending simulation tokens.
                  </p>
                </div>

                {/* Scene 03: Creative Transition -> Leaderboard & 2x2 Compliance vs Conversion */}
                <div
                  className={`absolute inset-3 sm:inset-4 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    scene === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div>
                      <p className="text-xs font-semibold text-white">Team Leaderboard · Compliance vs. Conversion</p>
                      <p className="text-[10px] text-white/45">Bayesian-smoothed index (K = 10)</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-accent font-medium">
                      <BarChart3 size={11} /> 12–15 sales teams
                    </span>
                  </div>

                  <div className="my-auto rounded-xl border border-white/10 bg-[#13151C] overflow-hidden">
                    <table className="w-full text-left text-[10px] sm:text-[11px]">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/[0.03] text-white/50">
                          <th className="px-2.5 py-2">Rep</th>
                          <th className="px-2 py-2">Calls</th>
                          <th className="px-2 py-2">Compliance</th>
                          <th className="px-2 py-2">Conversion</th>
                          <th className="px-2.5 py-2">Quadrant</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {LEADERBOARD_ROWS.map((row) => (
                          <tr key={row.name} className={row.tone === 'red' ? 'bg-red-500/[0.06]' : ''}>
                            <td className="px-2.5 py-2 font-medium text-white">{row.name}</td>
                            <td className="px-2 py-2 text-white/65">{row.calls}</td>
                            <td className={`px-2 py-2 font-semibold ${row.compliance < 80 ? 'text-red-300' : 'text-emerald-300'}`}>
                              {row.compliance}%
                            </td>
                            <td className="px-2 py-2 text-white/85">{row.conversion}%</td>
                            <td className="px-2.5 py-2">
                              <span
                                className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                                  row.tone === 'emerald'
                                    ? 'bg-emerald-500/15 text-emerald-300'
                                    : row.tone === 'red'
                                    ? 'bg-red-500/15 text-red-300'
                                    : 'bg-amber-500/15 text-amber-200'
                                }`}
                              >
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="text-[10px] text-white/45">
                    Exposes high-converting risky sellers (Rohan: 89% conv, 71% compliance) for targeted coaching.
                  </p>
                </div>

                {/* Scene 04: Quoted Evidence & Human Override */}
                <div
                  className={`absolute inset-3 sm:inset-4 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    scene === 3 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div>
                      <p className="text-xs font-semibold text-white">Risks &amp; Evidence Review</p>
                      <p className="text-[10px] text-white/45">22s Short-Call Guard · Report an Issue</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] inline-flex items-center gap-1">
                      <Check size={10} /> Feedback Cluster
                    </span>
                  </div>

                  <div className="my-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-white/10 bg-[#13151C] p-3 space-y-1.5">
                      <span className="text-[10px] text-amber-300 font-medium">22s Short-Call Guard</span>
                      <p className="text-xs font-semibold text-white">18s voicemail → Skipped</p>
                      <p className="text-[10px] text-white/55">
                        Saves LLM tokens &amp; protects rep averages.
                      </p>
                    </div>
                    <div className="rounded-xl border border-amber-500/30 bg-[#13151C] p-3 space-y-1.5">
                      <span className="text-[10px] text-accent font-medium inline-flex items-center gap-1">
                        <Flag size={10} /> Human Override
                      </span>
                      <p className="text-xs font-semibold text-white">Flag disputed AI grading</p>
                      <p className="text-[10px] text-white/55">
                        Feeds Feedback Clusters to refine prompts.
                      </p>
                    </div>
                  </div>

                  <p className="text-[10px] text-white/45">
                    Live at salescoach.mastersunion.org · 180–200 daily calls.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Showreel Transport Bar */}
        <div className="px-4 py-3 border-t border-white/10 bg-[#12141B] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause showreel' : 'Play showreel'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-white/[0.06] hover:bg-white/10 text-white active:translate-y-[1px] transition-all cursor-pointer"
            >
              {playing ? <Pause size={13} /> : <Play size={13} />}
            </button>
            <button
              type="button"
              onClick={() => {
                setScene(0)
                setPlaying(true)
              }}
              aria-label="Replay showreel"
              className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-white/[0.06] hover:bg-white/10 text-white/75 hover:text-white active:translate-y-[1px] transition-all cursor-pointer"
            >
              <RotateCcw size={13} />
            </button>
            <span className="text-xs text-white/55 ml-1">
              {SCENES[scene].id} · {SCENES[scene].label}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setScene(idx)
                  setPlaying(false)
                }}
                className={`h-7 px-2.5 rounded-[6px] text-[11px] font-medium transition-all cursor-pointer ${
                  idx === scene
                    ? 'bg-accent text-[#141518]'
                    : 'bg-white/[0.04] text-white/55 hover:text-white'
                }`}
              >
                {s.id}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
