import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  ShieldCheck,
  Database,
  CheckCircle2,
  AlertCircle,
  Layers,
  GitBranch,
  ArrowRight,
  FileCheck2,
  X,
} from 'lucide-react';
import {
  OVERALL_METRICS,
  PHASE_SUMMARIES,
  GAP_ITEMS,
  PLAYBOOK_STEPS,
  REMEDIATION_PHASES,
  type Priority,
  type StepStatus,
  type GapItem,
} from './data/dddComparisonData';

const SLIDE_TITLES = [
  'Overview',
  'Maturity Scorecard',
  'What Works Well Today',
  '8 Key DDD Gaps Overview',
  'Must-Fix: Traceability & Privacy',
  'Must-Fix: Auto Testing & CI/CD',
  'High Priority: API & State Machines',
  'Product Plan & Integrations',
  'Decisions, Goals & Live Health',
  'All 46 Steps Explorer',
  '5-Step Improvement Plan',
  'Summary & Next Action',
];

const DONUT_COLORS = [
  '#1E3A5F', // P1 Discover
  '#0F766E', // P2 Model
  '#0D9488', // P3 Prove
  '#2563EB', // P4 Platform
  '#059669', // P5 Insight
  '#D97706', // P6 Specify
  '#475569', // P7 Design
  '#64748B', // P8 Release
];

function priorityStyle(p: Priority) {
  if (p === 'P0') return 'bg-rose-50 text-rose-700 border-rose-200';
  if (p === 'P1') return 'bg-amber-50 text-amber-700 border-amber-200';
  return 'bg-slate-100 text-slate-700 border-slate-200';
}

function statusStyle(s: StepStatus) {
  if (s === 'COVERED') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (s === 'PARTIAL') return 'bg-amber-50 text-amber-700 border-amber-200';
  return 'bg-rose-50 text-rose-700 border-rose-200';
}

function PhaseDonutChart({
  selectedId,
  onSelect,
}: {
  selectedId: number;
  onSelect: (id: number) => void;
}) {
  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 104;
  const strokeWidth = 28;
  const circumference = 2 * Math.PI * radius;
  const totalScoreSum = PHASE_SUMMARIES.reduce((s, p) => s + p.score, 0);
  const gapPx = 4;

  let cumulative = 0;
  const segments = PHASE_SUMMARIES.map((p, idx) => {
    const fraction = p.score / totalScoreSum;
    const rawLen = fraction * circumference;
    const dashLen = Math.max(4, rawLen - gapPx);
    const offset = -cumulative;
    cumulative += rawLen;
    return { phase: p, dashLen, offset, color: DONUT_COLORS[idx] };
  });

  const active = PHASE_SUMMARIES.find((p) => p.id === selectedId) ?? PHASE_SUMMARIES[0];

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative w-[260px] h-[260px] flex items-center justify-center">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90 select-none">
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="#F1F5F9"
            strokeWidth={strokeWidth}
          />
          {segments.map(({ phase, dashLen, offset, color }) => {
            const isSelected = phase.id === selectedId;
            return (
              <circle
                key={phase.id}
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke={color}
                strokeWidth={isSelected ? strokeWidth + 6 : strokeWidth}
                strokeDasharray={`${dashLen} ${circumference - dashLen}`}
                strokeDashoffset={offset}
                opacity={isSelected ? 1 : 0.72}
                onClick={() => onSelect(phase.id)}
                className="cursor-pointer transition-all duration-200 hover:opacity-100"
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-8">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
            Phase {active.id} · {active.gate}
          </span>
          <span className="text-3xl font-bold font-mono text-[#1E3A5F] mt-0.5">{active.score}%</span>
          <span className="text-xs font-semibold text-[#0F172A]">{active.name}</span>
          <span className="text-[10px] text-[#64748B] mt-1">Overall Avg: {OVERALL_METRICS.overallScore}%</span>
        </div>
      </div>

      {/* Clean Clickable Legend Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
        {PHASE_SUMMARIES.map((p, idx) => {
          const isSelected = p.id === selectedId;
          return (
            <button
              key={p.id}
              onClick={() => onSelect(p.id)}
              className={`rounded-lg border px-2.5 py-2 text-left transition-all ${
                isSelected
                  ? 'border-[#1E3A5F] bg-[#F1F5F9]'
                  : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0F172A] truncate">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: DONUT_COLORS[idx] }} />
                  P{p.id} {p.name}
                </span>
                <span className="font-mono text-[11px] font-bold text-[#1E3A5F]">{p.score}%</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function GapDetailCard({ gap }: { gap: GapItem }) {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[#1E3A5F] bg-[#F1F5F9] px-2 py-0.5 rounded">
              {gap.id}
            </span>
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${priorityStyle(gap.priority)}`}>
              {gap.priority}
            </span>
            <span className="text-[11px] text-[#64748B] font-mono">{gap.steps}</span>
          </div>
          <span className="text-[11px] font-medium text-[#475569]">{gap.gateImpact}</span>
        </div>

        <h3 className="text-base font-semibold text-[#0F172A] leading-snug">{gap.title}</h3>

        <div className="grid grid-cols-1 gap-2.5 text-xs leading-relaxed">
          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">Current State</div>
            <p className="text-[#334155]">{gap.currentState}</p>
          </div>
          <div className="rounded-lg bg-rose-50/50 border border-rose-200/70 p-3">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-rose-700 mb-1">Impact of Gap</div>
            <p className="text-[#334155]">{gap.impact}</p>
          </div>
          <div className="rounded-lg bg-emerald-50/50 border border-emerald-200/70 p-3">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700 mb-1">
              Closure Approach ({gap.remediationPhase})
            </div>
            <p className="text-[#0F172A]">{gap.approach}</p>
          </div>
        </div>
      </div>

      <div className="pt-2.5 border-t border-[#E2E8F0] flex flex-wrap gap-1.5">
        {gap.outcomes.map((o) => (
          <span key={o} className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[#334155]">
            {o}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [slide, setSlide] = useState(0);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [selectedPhaseId, setSelectedPhaseId] = useState<number>(1);
  const [gapFilter, setGapFilter] = useState<'ALL' | Priority>('ALL');
  const [stepPhaseFilter, setStepPhaseFilter] = useState<number | 'ALL'>('ALL');
  const [stepStatusFilter, setStepStatusFilter] = useState<StepStatus | 'ALL'>('ALL');
  const [selectedRemPhase, setSelectedRemPhase] = useState<number>(0);

  const totalSlides = SLIDE_TITLES.length;

  const next = () => setSlide((s) => Math.min(totalSlides - 1, s + 1));
  const prev = () => setSlide((s) => Math.max(0, s - 1));

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setOverviewOpen(false);
        setSlide((s) => Math.min(totalSlides - 1, s + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setOverviewOpen(false);
        setSlide((s) => Math.max(0, s - 1));
      } else if (e.key.toLowerCase() === 'g') {
        setOverviewOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setOverviewOpen(false);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [totalSlides]);

  const filteredGaps = useMemo(
    () => GAP_ITEMS.filter((g) => gapFilter === 'ALL' || g.priority === gapFilter),
    [gapFilter]
  );

  const filteredSteps = useMemo(
    () =>
      PLAYBOOK_STEPS.filter((st) => {
        if (stepPhaseFilter !== 'ALL' && st.phase !== stepPhaseFilter) return false;
        if (stepStatusFilter !== 'ALL' && st.status !== stepStatusFilter) return false;
        return true;
      }),
    [stepPhaseFilter, stepStatusFilter]
  );

  const activePhase = PHASE_SUMMARIES.find((p) => p.id === selectedPhaseId) ?? PHASE_SUMMARIES[0];
  const activeRem = REMEDIATION_PHASES[selectedRemPhase] ?? REMEDIATION_PHASES[0];

  const jumpToGapSlide = (gapId: string) => {
    if (gapId === 'GAP-01' || gapId === 'GAP-02') setSlide(4);
    else if (gapId === 'GAP-03') setSlide(5);
    else if (gapId === 'GAP-04' || gapId === 'GAP-05') setSlide(6);
    else if (gapId === 'GAP-06' || gapId === 'GAP-07') setSlide(7);
    else setSlide(8);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-[#0F172A]">
      {/* Subtle Top Progress Bar */}
      <div className="h-0.5 bg-[#E2E8F0] w-full fixed top-0 left-0 z-30">
        <div
          className="h-full bg-[#1E3A5F] transition-all duration-300"
          style={{ width: `${((slide + 1) / totalSlides) * 100}%` }}
        />
      </div>

      {/* Clean Executive Header */}
      <header className="px-6 lg:px-10 h-14 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-[#1E3A5F] text-white flex items-center justify-center font-bold text-xs">
            T
          </div>
          <div className="text-xs">
            <span className="font-semibold text-[#0F172A]">Talentra</span>
            <span className="text-[#94A3B8] mx-2">/</span>
            <span className="text-[#475569]">Data-Driven Development Alignment</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden md:inline text-xs font-mono text-[#64748B] mr-2">
            {String(slide + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')} · {SLIDE_TITLES[slide]}
          </span>
          <button
            onClick={() => setOverviewOpen((o) => !o)}
            title="Slide overview (G)"
            className="p-2 rounded-md border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569]"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={toggleFullscreen}
            title="Toggle fullscreen (F)"
            className="p-2 rounded-md border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569]"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Slide Viewport */}
      <main className="flex-1 flex items-center justify-center px-6 lg:px-12 py-7">
        <div className="w-full max-w-6xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {/* SLIDE 01: TITLE */}
              {slide === 0 && (
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-10 lg:p-14 space-y-10">
                  <div className="space-y-4 max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] text-xs font-medium text-[#1E3A5F]">
                      Data-Driven Development Lifecycle Alignment Review
                    </div>
                    <h1 className="text-3xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-tight">
                      Talentra Architecture &amp; Process Gap Analysis
                    </h1>
                    <p className="text-sm lg:text-base text-[#475569] leading-relaxed">
                      Strategic evaluation of Talentra&apos;s PostgreSQL 18.7 data platform, multi-role recruitment application,
                      and analytics warehouse across all <strong>8 Lifecycle Phases, 46 Engineering Steps, and 8 Quality Gates</strong>.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E2E8F0]">
                    {[
                      { label: 'Overall Score', value: `${OVERALL_METRICS.overallScore}%`, sub: 'Strong data core already built' },
                      { label: 'Playbook Scope', value: '46 Steps', sub: '8 Phases · 8 Quality Gates' },
                      { label: 'Gaps Found', value: `${GAP_ITEMS.length} Gaps`, sub: '3 Must-Fix · 3 High · 2 Next' },
                      { label: 'Action Plan', value: '5 Phases', sub: 'Zero Disruption to Live DB' },
                    ].map((k) => (
                      <div key={k.label} className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-4">
                        <div className="text-[11px] uppercase tracking-wider text-[#64748B]">{k.label}</div>
                        <div className="text-2xl font-bold font-mono text-[#1E3A5F] mt-1">{k.value}</div>
                        <div className="text-xs text-[#64748B] mt-0.5">{k.sub}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
                    <span>Read-only architectural assessment · Existing database design &amp; data preserved 100%</span>
                    <button
                      onClick={next}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E3A5F] text-white font-medium hover:bg-[#162D4A]"
                    >
                      Begin Walkthrough <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* SLIDE 02: CLEAN EXECUTIVE DONUT SCORECARD */}
              {slide === 1 && (
                <div className="space-y-5">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#0F766E]">02 · Executive Scorecard</span>
                    <h2 className="text-2xl font-bold text-[#0F172A] mt-1">Maturity Across All 8 Data-Driven Development Phases</h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Click any segment on the donut chart or phase pill below to inspect proven capabilities and remaining gaps.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6">
                      <PhaseDonutChart selectedId={selectedPhaseId} onSelect={setSelectedPhaseId} />
                    </div>

                    <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
                      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                        <div>
                          <div className="text-[11px] font-mono text-[#0F766E]">
                            Phase {activePhase.id} · Steps {activePhase.steps} · Gate {activePhase.gate}
                          </div>
                          <h3 className="text-xl font-bold text-[#0F172A] mt-0.5">{activePhase.name}</h3>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold font-mono text-[#1E3A5F]">{activePhase.score}%</div>
                          <div className="text-[11px] text-[#64748B]">{activePhase.alignment} Alignment</div>
                        </div>
                      </div>

                      <div className="rounded-lg bg-emerald-50/60 border border-emerald-200/80 p-4 text-xs space-y-2">
                        <div className="font-semibold text-emerald-800 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> Proven Capabilities
                        </div>
                        <ul className="space-y-1.5 text-[#334155]">
                          {activePhase.strengths.map((s) => (
                            <li key={s} className="flex items-start gap-2">
                              <span className="text-emerald-600 mt-0.5">•</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg bg-rose-50/60 border border-rose-200/80 p-4 text-xs space-y-2">
                        <div className="font-semibold text-rose-800 flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4" /> Remaining Gaps
                        </div>
                        <ul className="space-y-1.5 text-[#334155]">
                          {activePhase.gaps.map((g) => (
                            <li key={g} className="flex items-start gap-2">
                              <span className="text-rose-600 mt-0.5">•</span>
                              <span>{g}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 03: PROVEN ENTERPRISE L5 CORE */}
              {slide === 2 && (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#0F766E]">03 · Verified Foundation</span>
                    <h2 className="text-2xl font-bold text-[#0F172A] mt-1">Enterprise L5 Data Core Already Validated</h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Phases 2, 3, and 5 are already deeply engineered — our alignment roadmap builds cleanly on top without schema disruption.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { icon: Database, k: 'Database Tables', v: '281', d: 'Live app + reporting warehouse, all cleanly linked' },
                      { icon: Layers, k: 'Realistic Records', v: '22.05M', d: '1M candidates · 5M applications · 9.95M history' },
                      { icon: ShieldCheck, k: 'Privacy & Access', v: '100% RLS', d: 'Every table protected · 6 app roles (10 DB roles)' },
                      { icon: FileCheck2, k: 'Verified Proof', v: '163 Tests', d: '130 DB + 33 API tests · 442 QPS · 4m12s recovery' },
                    ].map(({ icon: Icon, k, v, d }) => (
                      <div key={k} className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2">
                        <Icon className="w-5 h-5 text-[#1E3A5F]" />
                        <div className="text-[11px] uppercase tracking-wider text-[#64748B]">{k}</div>
                        <div className="text-2xl font-bold font-mono text-[#0F172A]">{v}</div>
                        <p className="text-xs text-[#475569]">{d}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                    <div className="space-y-1.5">
                      <div className="font-semibold text-[#0F172A]">Safe Under Heavy Traffic</div>
                      <p className="text-[#475569] leading-relaxed">
                        Built-in database safeguards prevent double-booking, duplicate payments, and overlapping subscriptions
                        even when multiple users click at the exact same moment.
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <div className="font-semibold text-[#0F172A]">Accurate Dashboards (1-to-1 Match)</div>
                      <p className="text-[#475569] leading-relaxed">
                        The reporting warehouse tracks history cleanly and matches live application counts 1-to-1,
                        backed by 16/16 passing quality scorecards.
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <div className="font-semibold text-[#0F172A]">Working Multi-Role Platform</div>
                      <p className="text-[#475569] leading-relaxed">
                        All 6 primary user roles (plus Gig Worker &amp; specialized DB roles) are verified live across Hiring, Consultancy, and Gig Marketplace workflows
                        with strict company-to-company data privacy.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 04: PRIORITIZED GAP REGISTER */}
              {slide === 3 && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#0F766E]">04 · Gap Register</span>
                      <h2 className="text-2xl font-bold text-[#0F172A] mt-1">8 Prioritized DDD Gaps Across Governance, Privacy, Contracts &amp; CI</h2>
                      <p className="text-xs text-[#64748B] mt-1">
                        Filter by priority or click any gap card to jump directly to its detailed analysis slide.
                      </p>
                    </div>
                    <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5 text-xs">
                      {(['ALL', 'P0', 'P1', 'P2'] as const).map((f) => (
                        <button
                          key={f}
                          onClick={() => setGapFilter(f)}
                          className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                            gapFilter === f ? 'bg-[#1E3A5F] text-white' : 'text-[#475569] hover:text-[#0F172A]'
                          }`}
                        >
                          {f === 'ALL' ? `All (${GAP_ITEMS.length})` : f}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredGaps.map((g) => (
                      <button
                        key={g.id}
                        onClick={() => jumpToGapSlide(g.id)}
                        className="text-left bg-white border border-[#E2E8F0] hover:border-[#1E3A5F] rounded-xl p-4 transition-colors flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-[#1E3A5F]">{g.id}</span>
                            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${priorityStyle(g.priority)}`}>
                              {g.priority}
                            </span>
                            <span className="text-[11px] text-[#64748B] font-mono truncate">{g.steps}</span>
                          </div>
                          <div className="text-sm font-semibold text-[#0F172A]">{g.title}</div>
                          <p className="text-xs text-[#475569] line-clamp-2">{g.impact}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#94A3B8] shrink-0 mt-1" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* SLIDE 05: P0 MUST-FIX (1 of 2) — GAP-01 & GAP-02 */}
              {slide === 4 && (
                <div className="space-y-5">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-rose-700">05 · Must-Fix Gaps (1 of 2)</span>
                    <h2 className="text-2xl font-bold text-[#0F172A] mt-1">Traceability Spine &amp; DPDP Privacy Register</h2>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <GapDetailCard gap={GAP_ITEMS[0]} />
                    <GapDetailCard gap={GAP_ITEMS[1]} />
                  </div>
                </div>
              )}

              {/* SLIDE 06: P0 MUST-FIX (2 of 2) — GAP-03 */}
              {slide === 5 && (
                <div className="space-y-5">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-rose-700">06 · Must-Fix Gaps (2 of 2)</span>
                    <h2 className="text-2xl font-bold text-[#0F172A] mt-1">Automated In-Repository Test Suites &amp; CI/CD Quality Gate</h2>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7">
                      <GapDetailCard gap={GAP_ITEMS[2]} />
                    </div>
                    <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4">
                      <div className="text-sm font-semibold text-[#0F172A] flex items-center gap-2">
                        <GitBranch className="w-4 h-4 text-[#1E3A5F]" /> Target Automated CI/CD Pipeline
                      </div>
                      <ol className="space-y-2.5 text-xs">
                        {[
                          ['01 · Static & Build Gate', 'Strict TypeScript compilation, production bundle build & linting'],
                          ['02 · Security & Secret Scan', 'Automated dependency vulnerability audit + secret leak detection'],
                          ['03 · Data Quality Gate', '6-dimension automated data quality scoring + zero dictionary drift'],
                          ['04 · Rules & Isolation Gate', '130 database integrity tests + 33+ API RBAC/RLS tests'],
                          ['05 · Traceable PR Governance', 'Pull requests linked directly to Requirement, Story & Test IDs'],
                        ].map(([t, d]) => (
                          <li key={t} className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                            <div className="font-semibold text-[#1E3A5F] font-mono text-[11px]">{t}</div>
                            <div className="text-[#475569] mt-0.5">{d}</div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 07: P1 HIGH — GAP-04 & GAP-05 */}
              {slide === 6 && (
                <div className="space-y-5">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-amber-700">07 · High Priority Gaps</span>
                    <h2 className="text-2xl font-bold text-[#0F172A] mt-1">OpenAPI 3.1 Contract &amp; Status State Machines</h2>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <GapDetailCard gap={GAP_ITEMS[3]} />
                    <GapDetailCard gap={GAP_ITEMS[4]} />
                  </div>
                </div>
              )}

              {/* SLIDE 08: P1 & P2 — GAP-06 & GAP-07 */}
              {slide === 7 && (
                <div className="space-y-5">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-amber-700">08 · Product Clarity &amp; Data Hygiene</span>
                    <h2 className="text-2xl font-bold text-[#0F172A] mt-1">Consolidated PRD, Competitor View &amp; External Integrations</h2>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <GapDetailCard gap={GAP_ITEMS[5]} />
                    <GapDetailCard gap={GAP_ITEMS[6]} />
                  </div>
                </div>
              )}

              {/* SLIDE 09: P2 — GAP-08 */}
              {slide === 8 && (
                <div className="space-y-5">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#475569]">09 · Governance &amp; Live Visibility</span>
                    <h2 className="text-2xl font-bold text-[#0F172A] mt-1">Decision Notes (ADRs), KPI Goal Tree &amp; Live Health</h2>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7">
                      <GapDetailCard gap={GAP_ITEMS[7]} />
                    </div>
                    <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-3">
                      <div className="text-sm font-semibold text-[#0F172A]">4 Practical Outcomes</div>
                      {[
                        ['Architecture Decision Notes', '8 short records explaining why key technical choices were made and what alternatives were rejected'],
                        ['Business KPI Goal Tree', 'Visual tree linking daily hiring & gig metrics directly to leadership targets'],
                        ['AI Code Review Log', 'Simple running checklist of past mistakes so the team and AI never repeat them'],
                        ['Live Server Health', 'Lightweight speed and error monitoring so slowdowns are caught early'],
                      ].map(([t, d]) => (
                        <div key={t} className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-xs">
                          <div className="font-semibold text-[#1E3A5F]">{t}</div>
                          <div className="text-[#475569] mt-0.5">{d}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 10: 46-STEP INTERACTIVE EXPLORER */}
              {slide === 9 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#0F766E]">10 · Complete Matrix</span>
                      <h2 className="text-2xl font-bold text-[#0F172A] mt-1">All 46 Lifecycle Steps Explorer</h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <select
                        value={stepPhaseFilter}
                        onChange={(e) => setStepPhaseFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))}
                        className="px-2.5 py-1.5 rounded-md border border-[#E2E8F0] bg-white text-[#0F172A]"
                      >
                        <option value="ALL">All 8 Phases ({PLAYBOOK_STEPS.length})</option>
                        {PHASE_SUMMARIES.map((p) => (
                          <option key={p.id} value={p.id}>
                            Phase {p.id}: {p.name}
                          </option>
                        ))}
                      </select>
                      <select
                        value={stepStatusFilter}
                        onChange={(e) => setStepStatusFilter(e.target.value as StepStatus | 'ALL')}
                        className="px-2.5 py-1.5 rounded-md border border-[#E2E8F0] bg-white text-[#0F172A]"
                      >
                        <option value="ALL">All Statuses</option>
                        <option value="COVERED">COVERED ({OVERALL_METRICS.coveredSteps})</option>
                        <option value="PARTIAL">PARTIAL ({OVERALL_METRICS.partialSteps})</option>
                        <option value="MISSING">MISSING ({OVERALL_METRICS.missingSteps})</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
                    <div className="max-h-[54vh] overflow-y-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#E2E8F0] sticky top-0">
                          <tr>
                            <th className="px-3 py-2.5 font-medium">Step</th>
                            <th className="px-3 py-2.5 font-medium">Phase</th>
                            <th className="px-3 py-2.5 font-medium">Status</th>
                            <th className="px-3 py-2.5 font-medium">Current Capability</th>
                            <th className="px-3 py-2.5 font-medium">Gap &amp; Closure Approach</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                          {filteredSteps.map((st) => (
                            <tr key={st.num} className="hover:bg-[#FAFBFD]">
                              <td className="px-3 py-2.5 font-medium text-[#0F172A] whitespace-nowrap">
                                <span className="font-mono text-[#64748B] mr-1.5">{st.num}</span>
                                {st.name}
                              </td>
                              <td className="px-3 py-2.5 text-[#64748B] whitespace-nowrap">
                                P{st.phase} · {st.phaseName}
                              </td>
                              <td className="px-3 py-2.5 whitespace-nowrap">
                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${statusStyle(st.status)}`}>
                                  {st.status}
                                </span>
                              </td>
                              <td className="px-3 py-2.5 text-[#475569]">{st.evidence}</td>
                              <td className="px-3 py-2.5 text-[#334155]">
                                <div>{st.gap}</div>
                                <div className="text-[11px] text-[#0F766E] font-medium mt-0.5">→ {st.approach}</div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 11: 5-PHASE REMEDIATION ROADMAP */}
              {slide === 10 && (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#0F766E]">11 · Execution Plan</span>
                    <h2 className="text-2xl font-bold text-[#0F172A] mt-1">Non-Destructive 5-Phase Improvement Roadmap (Phases A → E)</h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Select any phase to inspect its outcomes, Quality Gates closed, and exit criteria.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {REMEDIATION_PHASES.map((rp, idx) => {
                      const active = idx === selectedRemPhase;
                      return (
                        <button
                          key={rp.code}
                          onClick={() => setSelectedRemPhase(idx)}
                          className={`rounded-xl border p-3.5 text-left transition-all ${
                            active
                              ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white'
                              : 'border-[#E2E8F0] bg-white hover:border-[#94A3B8] text-[#0F172A]'
                          }`}
                        >
                          <div className={`text-[11px] font-mono ${active ? 'text-slate-200' : 'text-[#64748B]'}`}>
                            {rp.code} · {rp.gatesClosed}
                          </div>
                          <div className="text-xs font-semibold mt-1 leading-snug">{rp.title}</div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-5 space-y-4">
                      <div>
                        <span className="text-xs font-mono text-[#0F766E] font-semibold">
                          {activeRem.code} · Closes Gates {activeRem.gatesClosed}
                        </span>
                        <h3 className="text-xl font-bold text-[#0F172A] mt-1">{activeRem.title}</h3>
                      </div>
                      <p className="text-sm text-[#475569] leading-relaxed">{activeRem.focus}</p>
                      <div className="rounded-lg bg-emerald-50/60 border border-emerald-200/70 p-3.5 text-xs">
                        <div className="font-semibold text-emerald-800 mb-1">Gate Exit Criteria</div>
                        <p className="text-[#334155]">{activeRem.exitCriteria}</p>
                      </div>
                    </div>

                    <div className="lg:col-span-7 space-y-2.5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Key Engineering Outcomes
                      </div>
                      {activeRem.outcomes.map((o) => (
                        <div key={o} className="flex items-start gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] p-3 text-xs">
                          <CheckCircle2 className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                          <span className="text-[#0F172A]">{o}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 12: DECISION & NEXT STEPS */}
              {slide === 11 && (
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-10 space-y-8">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#0F766E]">12 · Sign-Off &amp; Next Action</span>
                    <h2 className="text-3xl font-bold text-[#0F172A]">Ready to Execute Phase A with Zero Database Disruption</h2>
                    <p className="text-sm text-[#475569] max-w-3xl">
                      Talentra&apos;s validated PostgreSQL 18.7 core and live multi-role workflows remain untouched while we
                      close all 8 DDD gaps across Phases A → E to achieve full Gate G1–G8 alignment.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-5 space-y-1.5">
                      <div className="font-semibold text-[#1E3A5F]">1. Preserve Proven Architecture</div>
                      <p className="text-[#475569] leading-relaxed">
                        Zero destructive schema changes; preserve all 281 tables, 22.05M reconciled rows, 117 RBAC rules, and 100% RLS coverage.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-5 space-y-1.5">
                      <div className="font-semibold text-[#1E3A5F]">2. Close Must-Fix Gates First</div>
                      <p className="text-[#475569] leading-relaxed">
                        Start with Phase A: Requirements List, User Personas, Visual State Machines &amp; DPDP Privacy Register.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-5 space-y-1.5">
                      <div className="font-semibold text-[#1E3A5F]">3. Automate Continuous Proof</div>
                      <p className="text-[#475569] leading-relaxed">
                        Publish the OpenAPI 3.1 contract, unified PRD, KPI Goal Tree, and bring automated tests into GitHub CI/CD.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
                    <span>Awaiting confirmation to begin Phase A remediation</span>
                    <button
                      onClick={() => setSlide(0)}
                      className="px-4 py-2 rounded-lg border border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#0F172A] font-medium"
                    >
                      Restart Deck
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Clean Bottom Navigation Bar */}
      <footer className="px-6 lg:px-10 h-14 border-t border-[#E2E8F0] bg-white flex items-center justify-between text-xs">
        <div className="text-[#64748B] hidden sm:block">
          Keys: <kbd className="px-1.5 py-0.5 rounded bg-[#F1F5F9] font-mono text-[11px]">←</kbd>{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-[#F1F5F9] font-mono text-[11px]">→</kbd> navigate ·{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-[#F1F5F9] font-mono text-[11px]">G</kbd> overview ·{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-[#F1F5F9] font-mono text-[11px]">F</kbd> fullscreen
        </div>

        <div className="flex items-center gap-1.5 mx-auto sm:mx-0">
          {SLIDE_TITLES.map((t, idx) => (
            <button
              key={t}
              onClick={() => setSlide(idx)}
              title={`${idx + 1}. ${t}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === slide ? 'w-6 bg-[#1E3A5F]' : 'w-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            disabled={slide === 0}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] disabled:opacity-40 text-[#0F172A] font-medium"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Prev
          </button>
          <button
            onClick={next}
            disabled={slide === totalSlides - 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#1E3A5F] hover:bg-[#162D4A] disabled:opacity-40 text-white font-medium"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>

      {/* Slide Overview Grid Modal */}
      {overviewOpen && (
        <div className="fixed inset-0 z-40 bg-[#0F172A]/40 backdrop-blur-xs flex items-center justify-center p-6">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl max-w-4xl w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0F172A]">Slide Overview ({totalSlides} Slides)</h3>
              <button
                onClick={() => setOverviewOpen(false)}
                className="p-1.5 rounded-md hover:bg-[#F1F5F9] text-[#64748B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {SLIDE_TITLES.map((title, idx) => (
                <button
                  key={title}
                  onClick={() => {
                    setSlide(idx);
                    setOverviewOpen(false);
                  }}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    idx === slide
                      ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white'
                      : 'border-[#E2E8F0] bg-[#FAFBFD] hover:border-[#94A3B8] text-[#0F172A]'
                  }`}
                >
                  <div className={`font-mono text-[11px] ${idx === slide ? 'text-slate-200' : 'text-[#64748B]'}`}>
                    Slide {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div className="text-xs font-semibold mt-1 leading-snug">{title}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
