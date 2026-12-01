import { useEffect, useState } from 'react'
import { Award, Check, Flag, Mic, Pause, Play, RotateCcw, ShieldAlert, Sparkles } from 'lucide-react'

const SCENES = [
  { id: '01', label: 'Hook', duration: 2800 },
  { id: '02', label: 'AI Call Assist', duration: 3400 },
  { id: '03', label: '22s Guard & 2×2', duration: 3400 },
  { id: '04', label: 'Human Override', duration: 3400 },
  { id: '05', label: 'Live Scale', duration: 2800 },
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

  return (
    <div className="rounded-[20px] border border-white/10 bg-[#14161D] p-1">
      <div className="rounded-[16px] border border-white/[0.06] bg-[#090A0F] overflow-hidden">
        {/* 16:9 Animated Showreel Stage */}
        <div className="relative aspect-[16/9] w-full overflow-hidden select-none">
          {/* Subtle ambient radial glow + 32px grid */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 45%, rgba(248, 207, 37, 0.10), transparent 60%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 32px 32px, 32px 32px',
            }}
          />

          {/* Scene 1: Kinetic Hook */}
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              scene === 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs text-white/75 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Masters&apos; Union · Let&apos;s Dojo AI
            </div>
            <h3 className="font-heading font-bold text-2xl sm:text-4xl md:text-5xl tracking-tight text-white leading-tight">
              180–200 daily calls.
              <br />
              <span className="text-accent">Coached in seconds.</span>
            </h3>
            <p className="text-xs sm:text-sm text-white/55 mt-3 max-w-[420px]">
              Real-time AI Call Assist, diarized transcripts, and verifiable compliance coaching.
            </p>
          </div>

          {/* Scene 2: Cursor-guided Deepgram Nova 3 Live Call Assist */}
          <div
            className={`absolute inset-0 flex items-center justify-center p-4 sm:p-8 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              scene === 1 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
            }`}
          >
            <div className="w-full max-w-[560px] grid grid-cols-1 sm:grid-cols-[1.15fr_0.85fr] gap-3">
              {/* Live Diarized Transcript */}
              <div className="rounded-xl border border-white/10 bg-[#12141B]/95 p-4 space-y-3 shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                    <Mic size={12} /> Deepgram Nova 3 · Live
                  </span>
                  <span className="text-[10px] font-mono text-white/40">04:18</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 text-white/70">
                    <span className="text-white/40 block text-[10px]">Prospect</span>
                    &ldquo;Is placement guaranteed if I join this cohort?&rdquo;
                  </div>
                  <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-white/90">
                    <span className="text-red-300 block text-[10px]">Rep · Flagged claim</span>
                    &ldquo;Yes, 100% placement is guaranteed...&rdquo;
                  </div>
                </div>
              </div>

              {/* Suggested Talking Point Popover + Vector Cursor */}
              <div className="relative rounded-xl border border-accent/40 bg-[#161822] p-4 flex flex-col justify-between shadow-2xl">
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent">
                    <Sparkles size={11} /> Suggested talking point
                  </span>
                  <p className="text-xs text-white/85 mt-2 leading-relaxed">
                    &ldquo;Share our audited median placement report and career prep support instead of promising guarantees.&rdquo;
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10px] text-white/45">Knowledge Base verified</span>
                  <span className="px-2.5 py-1 rounded-md bg-accent text-[#141518] text-[10px] font-semibold">
                    Use script
                  </span>
                </div>
                {/* Animated Vector Cursor */}
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 absolute bottom-2 right-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] animate-bounce"
                >
                  <path
                    d="M4 3 L19 11 L12 13 L10 20 Z"
                    fill="#FFFFFF"
                    stroke="#090A0F"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Scene 3: 22s Short-Call Guard + 2x2 Quadrant */}
          <div
            className={`absolute inset-0 flex items-center justify-center p-4 sm:p-8 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              scene === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <div className="w-full max-w-[560px] grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
              <div className="rounded-xl border border-amber-500/30 bg-[#14161F] p-4 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-medium">
                  <ShieldAlert size={14} /> 22s Short-Call Guard
                </div>
                <div className="my-3 p-3 rounded-lg bg-black/40 border border-white/10">
                  <p className="text-xs font-mono text-white/50">Call #409 · 18s voicemail</p>
                  <p className="text-sm font-semibold text-white mt-1">
                    Skipped LLM scoring ✓
                  </p>
                </div>
                <p className="text-[11px] text-white/55">
                  Saves tokens and protects rep averages from hangups.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#14161F] p-4 flex flex-col justify-between">
                <p className="text-xs font-medium text-white">2×2 Performance Matrix</p>
                <div className="grid grid-cols-2 gap-1.5 my-2 text-[10px]">
                  <div className="p-2 rounded-md bg-white/[0.04] text-white/60">Safe, low close</div>
                  <div className="p-2 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-medium">
                    Ideal performers
                  </div>
                  <div className="p-2 rounded-md bg-white/[0.03] text-white/45">Weak &amp; risky</div>
                  <div className="p-2 rounded-md bg-red-500/15 border border-red-500/30 text-red-300 font-medium">
                    Risky sellers
                  </div>
                </div>
                <p className="text-[11px] text-white/55">
                  Separates conversion from compliance.
                </p>
              </div>
            </div>
          </div>

          {/* Scene 4: Human-in-the-loop Override & Feedback Clusters */}
          <div
            className={`absolute inset-0 flex items-center justify-center p-4 sm:p-8 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              scene === 3 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
            }`}
          >
            <div className="w-full max-w-[480px] rounded-xl border border-white/15 bg-[#14161F]/95 p-5 space-y-3.5 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-accent">Human-in-the-loop review</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-medium inline-flex items-center gap-1">
                  <Check size={10} /> Feedback cluster synced
                </span>
              </div>
              <p className="text-sm font-semibold text-white">
                AI flags can be challenged, not blindly enforced.
              </p>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                <span className="text-xs text-white/60">Misattributed speaker?</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs font-medium">
                  <Flag size={11} /> Reported to Manager Queue ✓
                </span>
              </div>
            </div>
          </div>

          {/* Scene 5: Live Scale & Recognition Lockup */}
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              scene === 4 ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/40 text-accent text-xs font-medium mb-3">
              <Award size={13} /> ET AI Awards 2026 Shortlisted
            </div>
            <h3 className="font-heading font-bold text-2xl sm:text-4xl text-white tracking-tight">
              SalesCoach <span className="text-white/45 font-normal">by Let&apos;s Dojo</span>
            </h3>
            <p className="text-xs sm:text-sm text-white/65 mt-2">
              12–15 sales teams · 180–200 calls/day · 10× coaching speed model
            </p>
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
