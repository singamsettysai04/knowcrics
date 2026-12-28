
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Sword } from 'lucide-react';
import { PageTransition } from '../../components/PageTransition';
import { SectionHeading } from '../../components/SectionHeading';
import { BATTING_FUNDAMENTALS, BATTING_SHOTS } from '../../data/batting';
import { useLearningProgress } from '../../hooks/useLearningProgress';

export function BattingPage() {
  const [selectedShot, setSelectedShot] = useState(BATTING_SHOTS[0]);
  const { markModuleVisited, toggleModuleCompleted, progress } = useLearningProgress();
  const isCompleted = progress.completedModules.includes('batting');

  useEffect(() => {
    markModuleVisited('batting', 'Batting Masterclass', '/learn/batting');
  }, [markModuleVisited]);

  // Compute SVG wagon-wheel endpoint from shot angle
  const rad = ((selectedShot.angleDeg - 90) * Math.PI) / 180;
  const endX = 110 + Math.cos(rad) * 84;
  const endY = 110 + Math.sin(rad) * 84;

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
            onClick={() => toggleModuleCompleted('batting')}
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
          eyebrow="Batting Masterclass"
          title="Stance, Footwork & All 16 Signature Shots"
          description="Master the fundamentals of batting, then click any shot in the library to visualize its wagon-wheel trajectory and technique."
        />

        {/* Interactive Shot Visualizer */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00FF87]/25 mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Wagon Wheel SVG */}
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 220 220" className="w-60 h-60">
                <circle
                  cx="110"
                  cy="110"
                  r="98"
                  fill="#0A3622"
                  stroke="#00FF87"
                  strokeWidth="2"
                />

                <circle
                  cx="110"
                  cy="110"
                  r="52"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeDasharray="4 4"
                />

                {/* Pitch */}
                <rect
                  x="103"
                  y="84"
                  width="14"
                  height="52"
                  rx="2"
                  fill="#C2A378"
                />

                {/* Shot Trajectory */}
                <line
                  x1="110"
                  y1="110"
                  x2={endX}
                  y2={endY}
                  stroke={selectedShot.lofted ? '#F5C451' : '#00FF87'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={selectedShot.lofted ? '5 4' : undefined}
                />

                <circle cx={endX} cy={endY} r="5" fill="#F5C451" />
                <circle cx="110" cy="110" r="4" fill="#FFFFFF" />
              </svg>

              <span className="text-[11px] font-mono text-slate-400 mt-2">
                {selectedShot.lofted
                  ? 'Dashed Gold = Lofted / Aerial'
                  : 'Solid Green = Grounded'}
              </span>
            </div>

            {/* Shot Details */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#00FF87]/15 border border-[#00FF87]/35 text-xs font-mono text-[#00FF87]">
                  {selectedShot.type} Shot
                </span>

                <span className="text-xs font-mono text-slate-400">
                  Ball Position: {selectedShot.ballPosition}
                </span>
              </div>

              <h2 className="font-display text-3xl font-black text-white">
                {selectedShot.name}
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                {selectedShot.explanation}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="text-xs font-mono uppercase text-[#00FF87] mb-1">
                    When to Play
                  </div>
                  <p className="text-slate-300">{selectedShot.whenToPlay}</p>
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="text-xs font-mono uppercase text-[#00FF87] mb-1">
                    Technique
                  </div>
                  <p className="text-slate-300">{selectedShot.technique}</p>
                </div>
              </div>

              <div className="rounded-xl bg-[#F5C451]/10 border border-[#F5C451]/25 p-4 text-sm text-slate-200">
                <strong className="text-[#F5C451]">Pro Example:</strong>{' '}
                {selectedShot.proExample}
              </div>
            </div>
          </div>
        </div>

        {/* 16 Shots Selector Grid */}
        <h2 className="font-display text-2xl font-bold text-white mb-5">
          Visual Shot Library (16 Shots)
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-16">
          {BATTING_SHOTS.map((shot) => (
            <button
              key={shot.id}
              onClick={() => setSelectedShot(shot)}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedShot.id === shot.id
                  ? 'bg-[#00FF87]/15 border-[#00FF87] text-white shadow-glow-green'
                  : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              <Sword className="w-4 h-4 text-[#00FF87] mb-1.5" />

              <div className="font-display text-xs font-bold leading-tight">
                {shot.name}
              </div>
            </button>
          ))}
        </div>

        {/* 10 Batting Fundamentals */}
        <h2 className="font-display text-2xl font-bold text-white mb-5">
          Core Batting Fundamentals
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {BATTING_FUNDAMENTALS.map((f, idx) => (
            <div key={f.title} className="glass-card rounded-2xl p-5">
              <span className="text-[10px] font-mono text-[#00FF87]">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <h3 className="font-display text-base font-bold text-white mt-1">
                {f.title}
              </h3>

              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {f.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
