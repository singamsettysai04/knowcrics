import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Shield } from 'lucide-react';
import { PageTransition } from '../../components/PageTransition';
import { SectionHeading } from '../../components/SectionHeading';
import { FIELDING_AND_KEEPING_SKILLS } from '../../data/fielding';
import { useLearningProgress } from '../../hooks/useLearningProgress';

export function FieldingPage() {
  const [discipline, setDiscipline] = useState<'All' | 'Fielding' | 'Wicketkeeping'>('All');
  const [keeperMode, setKeeperMode] = useState<'back' | 'up'>('back');
  const { markModuleVisited, toggleModuleCompleted, progress } = useLearningProgress();
  const isCompleted = progress.completedModules.includes('fielding');

  useEffect(() => {
    markModuleVisited('fielding', 'Fielding & Keeping', '/learn/fielding');
  }, [markModuleVisited]);

  const filtered =
    discipline === 'All'
      ? FIELDING_AND_KEEPING_SKILLS
      : FIELDING_AND_KEEPING_SKILLS.filter((s) => s.discipline === discipline);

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
            onClick={() => toggleModuleCompleted('fielding')}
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
          eyebrow="Fielding & Wicketkeeping"
          title="Athletic Saves & Glovework Mastery"
          description="Explore every fielding skill and wicketkeeping technique—plus compare Standing Back vs. Standing Up to the stumps."
        />

        {/* Interactive Wicketkeeper Positioning Diagram */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#F5C451]/30 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#F5C451]">
                Interactive Tactical Diagram
              </span>
              <h2 className="font-display text-2xl font-bold text-white mt-1">
                Wicketkeeper Positioning: Standing Back vs. Standing Up
              </h2>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setKeeperMode('back')}
                className={`px-4 py-2 rounded-xl text-xs font-mono border transition-all ${
                  keeperMode === 'back'
                    ? 'bg-[#00FF87] text-[#04070D] border-[#00FF87] font-bold'
                    : 'bg-white/[0.04] border-white/15 text-slate-300'
                }`}
              >
                Standing Back (Pace)
              </button>
              <button
                onClick={() => setKeeperMode('up')}
                className={`px-4 py-2 rounded-xl text-xs font-mono border transition-all ${
                  keeperMode === 'up'
                    ? 'bg-[#F5C451] text-[#04070D] border-[#F5C451] font-bold'
                    : 'bg-white/[0.04] border-white/15 text-slate-300'
                }`}
              >
                Standing Up (Spin)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2 h-40 rounded-2xl bg-[#071811] border border-white/10 relative flex items-center px-8">
              <div className="w-full h-14 bg-[#C2A378] rounded-lg relative flex items-center px-6">
                {/* Stumps */}
                <div className="w-2 h-9 bg-[#F5C451] rounded-sm ml-[55%]" />
                {/* Batter */}
                <div className="absolute left-[48%] w-5 h-9 rounded bg-sky-400 border border-white flex items-center justify-center text-[8px] font-mono font-bold text-[#04070D]">
                  BAT
                </div>
                {/* Keeper */}
                <div
                  className={`absolute transition-all duration-500 w-6 h-9 rounded border border-white flex items-center justify-center text-[8px] font-mono font-bold text-[#04070D] ${
                    keeperMode === 'back'
                      ? 'left-[88%] bg-[#00FF87]'
                      : 'left-[61%] bg-[#F5C451]'
                  }`}
                >
                  WK
                </div>
              </div>
            </div>

            <div className="text-sm text-slate-300 space-y-2">
              <h3 className="font-display text-lg font-bold text-white">
                {keeperMode === 'back'
                  ? 'Standing Back (12–20 Yards Behind)'
                  : 'Standing Up (Inches Behind Stumps)'}
              </h3>
              <p className="leading-relaxed">
                {keeperMode === 'back'
                  ? 'Used for fast bowlers (135–155 km/h) so the keeper has extra reaction time to judge bounce and dive for flying outside edges.'
                  : 'Used for spin bowlers (75–95 km/h) so the keeper can whip off the bails instantly if the batter steps out of their crease.'}
              </p>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(['All', 'Fielding', 'Wicketkeeping'] as const).map((d) => (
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

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((skill) => (
            <div key={skill.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[#00FF87]">
                    {skill.discipline}
                  </span>
                  <Shield className="w-4 h-4 text-[#F5C451]" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">{skill.name}</h3>
                <p className="text-sm text-slate-300 mt-2">{skill.explanation}</p>
                <p className="text-xs text-slate-400 mt-3">
                  <strong className="text-white">Technique:</strong> {skill.technique}
                </p>
                <p className="text-xs text-slate-400 mt-2">
                  <strong className="text-white">Why it matters:</strong> {skill.whyItMatters}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 text-xs text-[#F5C451]">
                Example: {skill.example}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
