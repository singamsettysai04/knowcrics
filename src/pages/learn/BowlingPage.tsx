import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Play, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageTransition } from '../../components/PageTransition';
import { SectionHeading } from '../../components/SectionHeading';
import { BOWLING_DELIVERIES, BOWLING_MECHANICS } from '../../data/bowling';
import { useLearningProgress } from '../../hooks/useLearningProgress';

export function BowlingPage() {
  const [discipline, setDiscipline] = useState<'All' | 'Fast Bowling' | 'Spin Bowling'>('All');
  const [selected, setSelected] = useState(BOWLING_DELIVERIES[0]);
  const [animKey, setAnimKey] = useState(0);
  const { markModuleVisited, toggleModuleCompleted, progress } = useLearningProgress();
  const isCompleted = progress.completedModules.includes('bowling');

  useEffect(() => {
    markModuleVisited('bowling', 'Bowling Masterclass', '/learn/bowling');
  }, [markModuleVisited]);

  const filtered =
    discipline === 'All'
      ? BOWLING_DELIVERIES
      : BOWLING_DELIVERIES.filter((d) => d.discipline === discipline);

  const selectDelivery = (d: (typeof BOWLING_DELIVERIES)[0]) => {
    setSelected(d);
    setAnimKey((k) => k + 1);
  };

  // Compute SVG pitch-side trajectory curve
  const bounceX = 80 + (1 - selected.bounceZ) * 240;
  const bounceY = 140;
  const endY = Math.max(40, 140 - selected.bounceHeight);
  const pathD = `M 35 62 Q ${bounceX * 0.55} 75 ${bounceX} ${bounceY} Q ${(bounceX + 365) / 2} ${endY} 365 ${endY + 8}`;

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00FF87] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Learning Hub</span>
          </Link>

          <button
            onClick={() => toggleModuleCompleted('bowling')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-mono transition-colors ${
              isCompleted
                ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                : 'glass-card border-white/15 text-slate-300 hover:border-[#00FF87]/50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Module Completed' : 'Mark as Completed'}</span>
          </button>
        </div>

        <SectionHeading
          eyebrow="Bowling Masterclass"
          title="Pace, Swing, Spin & Deception"
          description="Select any fast or spin delivery below to watch its animated ball trajectory, bounce profile, grip, and tactical purpose."
        />

        {/* Interactive Ball Trajectory Visualizer */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00FF87]/25 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#00FF87]">
                Animated Delivery Trajectory
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white mt-1">
                {selected.name}{' '}
                <span className="text-sm font-mono text-[#F5C451] ml-2">
                  ~{selected.speedLabel}
                </span>
              </h2>
            </div>

            <button
              onClick={() => setAnimKey((k) => k + 1)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00FF87] text-[#04070D] font-mono text-xs font-bold hover:bg-emerald-300"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Replay Delivery</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 rounded-2xl bg-[#071811] border border-white/10 p-4">
              <svg viewBox="0 0 400 175" className="w-full h-48">
                {/* Pitch Ground */}
                <rect x="20" y="140" width="360" height="14" rx="4" fill="#C2A378" />
                {/* Bowler Release Marker */}
                <circle cx="35" cy="62" r="5" fill="#94A3B8" />
                <text x="20" y="45" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                  Release
                </text>
                {/* Stumps */}
                <rect x="368" y="96" width="5" height="44" fill="#F5C451" />
                <text x="348" y="88" fill="#F5C451" fontSize="10" fontFamily="monospace">
                  Stumps
                </text>

                {/* Animated Trajectory Path */}
                <motion.path
                  key={`path-${animKey}`}
                  d={pathD}
                  fill="none"
                  stroke={selected.discipline === 'Fast Bowling' ? '#00FF87' : '#F5C451'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="450"
                  initial={{ strokeDashoffset: 450 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.95, ease: 'easeOut' }}
                />

                {/* Bounce Spot */}
                <circle cx={bounceX} cy={bounceY} r="4.5" fill="#EF4444" />
              </svg>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-2">
                <span>Lateral Movement: {selected.curveX > 0 ? `+${selected.curveX}° Away` : selected.curveX < 0 ? `${selected.curveX}° Inward` : 'Straight'}</span>
                <span>Discipline: {selected.discipline}</span>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-300">
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="text-[11px] font-mono uppercase text-[#00FF87]">Grip</div>
                <p className="mt-1">{selected.grip}</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="text-[11px] font-mono uppercase text-[#00FF87]">Movement</div>
                <p className="mt-1">{selected.movement}</p>
              </div>
              <div className="rounded-xl bg-[#F5C451]/10 border border-[#F5C451]/25 p-3.5 text-slate-200">
                <div className="text-[11px] font-mono uppercase text-[#F5C451]">Strategy</div>
                <p className="mt-1">{selected.strategy}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Discipline Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {(['All', 'Fast Bowling', 'Spin Bowling'] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDiscipline(d)}
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                discipline === d
                  ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                  : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* 19 Deliveries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {filtered.map((d) => (
            <button
              key={d.id}
              onClick={() => selectDelivery(d)}
              className={`text-left rounded-2xl p-5 border transition-all ${
                selected.id === d.id
                  ? 'bg-[#00FF87]/10 border-[#00FF87] shadow-glow-green'
                  : 'glass-card border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase text-[#F5C451]">
                  {d.discipline}
                </span>
                <Zap className="w-3.5 h-3.5 text-[#00FF87]" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">{d.name}</h3>
              <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{d.movement}</p>
            </button>
          ))}
        </div>

        {/* Bowling Mechanics */}
        <h2 className="font-display text-2xl font-bold text-white mb-5">
          Bowling Mechanics & Science
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BOWLING_MECHANICS.map((m, idx) => (
            <div key={m.title} className="glass-card rounded-2xl p-5">
              <span className="text-[10px] font-mono text-[#00FF87]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-base font-bold text-white mt-1">{m.title}</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">{m.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
