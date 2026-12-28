import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Play, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageTransition } from '../../components/PageTransition';
import { SectionHeading } from '../../components/SectionHeading';
import { CRICKET_RULES_DATA } from '../../data/rules';
import { useLearningProgress } from '../../hooks/useLearningProgress';

type DismissalAnim = 'lbw' | 'bowled' | 'caught' | 'runout' | 'stumped';

export function RulesPage() {
  const [category, setCategory] = useState<string>('All');
  const [animType, setAnimType] = useState<DismissalAnim>('lbw');
  const [animKey, setAnimKey] = useState(0);
  const { markModuleVisited, toggleModuleCompleted, progress } = useLearningProgress();
  const isCompleted = progress.completedModules.includes('rules');

  useEffect(() => {
    markModuleVisited('rules', 'Rules & Dismissals', '/learn/rules');
  }, [markModuleVisited]);

  const categories = ['All', 'Dismissals', 'Deliveries and Extras', 'Match Rules'];

  const filtered = useMemo(
    () =>
      category === 'All'
        ? CRICKET_RULES_DATA
        : CRICKET_RULES_DATA.filter((r) => r.category === category),
    [category]
  );

  const replay = (type: DismissalAnim) => {
    setAnimType(type);
    setAnimKey((k) => k + 1);
  };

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
            onClick={() => toggleModuleCompleted('rules')}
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
          eyebrow="Rules & Dismissals"
          title="Every Way Out, Every Extra & Match Law"
          description="Explore all 10 dismissals, 9 deliveries/extras, and 10 match rules—with live animated dismissal demonstrations."
        />

        {/* Animated Dismissal Simulator */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00FF87]/25 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#00FF87]">
                Animated Dismissal Visualizer
              </span>
              <h2 className="font-display text-2xl font-bold text-white mt-1">
                How Major Dismissals Happen
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['lbw', 'bowled', 'caught', 'runout', 'stumped'] as DismissalAnim[]).map((t) => (
                <button
                  key={t}
                  onClick={() => replay(t)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono uppercase border transition-all ${
                    animType === t
                      ? 'bg-[#00FF87] text-[#04070D] border-[#00FF87] font-bold'
                      : 'bg-white/[0.04] border-white/15 text-slate-300 hover:border-[#00FF87]'
                  }`}
                >
                  <Play className="w-3 h-3" />
                  <span>{t === 'lbw' ? 'LBW' : t === 'runout' ? 'Run Out' : t}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2 h-56 rounded-2xl bg-gradient-to-b from-[#0A3622] to-[#072718] border border-white/10 relative overflow-hidden flex items-center px-8">
              <div className="w-full h-16 bg-[#C2A378] rounded-lg relative flex items-center justify-between px-8 border border-white/15">
                {/* Bowler end */}
                <div className="w-1.5 h-9 bg-[#F5C451] rounded-sm" />
                {/* Batter Stumps */}
                <motion.div
                  key={`stumps-${animKey}`}
                  animate={
                    animType === 'bowled' || animType === 'runout' || animType === 'stumped'
                      ? { rotate: [0, 0, 28], opacity: 1 }
                      : { rotate: 0 }
                  }
                  transition={{ duration: 1.4, times: [0, 0.72, 1] }}
                  className="w-2 h-10 bg-[#F5C451] rounded-sm relative"
                />

                {/* Batter Pad / Body */}
                <motion.div
                  key={`batter-${animKey}`}
                  animate={
                    animType === 'runout'
                      ? { x: [-90, -25] }
                      : animType === 'stumped'
                      ? { x: [-18, -22] }
                      : { x: 0 }
                  }
                  transition={{ duration: 1.2 }}
                  className="absolute right-14 w-5 h-10 rounded bg-sky-400/90 border border-white flex items-center justify-center text-[8px] font-mono font-bold text-[#04070D]"
                >
                  PAD
                </motion.div>

                {/* Animated Ball */}
                <motion.div
                  key={`ball-${animKey}`}
                  initial={{ left: '10%', top: '50%' }}
                  animate={
                    animType === 'lbw'
                      ? { left: ['10%', '55%', '79%'], top: ['50%', '58%', '52%'] }
                      : animType === 'bowled'
                      ? { left: ['10%', '62%', '91%'], top: ['50%', '60%', '50%'] }
                      : animType === 'caught'
                      ? { left: ['10%', '72%', '45%'], top: ['50%', '50%', '12%'] }
                      : animType === 'runout'
                      ? { left: ['45%', '91%'], top: ['15%', '50%'] }
                      : { left: ['10%', '75%', '93%'], top: ['50%', '52%', '50%'] }
                  }
                  transition={{ duration: 1.3, ease: 'easeInOut' }}
                  className="absolute -translate-y-1/2 w-4 h-4 rounded-full bg-red-600 border border-white shadow-lg"
                />

                {/* Projected LBW dashed line */}
                {animType === 'lbw' && (
                  <motion.div
                    key={`proj-${animKey}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0, 1] }}
                    transition={{ duration: 1.4, times: [0, 0.7, 1] }}
                    className="absolute right-8 top-1/2 -translate-y-1/2 w-10 border-t-2 border-dashed border-[#00FF87]"
                  />
                )}
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-300">
              {animType === 'lbw' && (
                <>
                  <h3 className="font-display text-lg font-bold text-[#00FF87]">
                    LBW Decision Conditions
                  </h3>
                  <p className="text-xs leading-relaxed">
                    The ball misses the bat and strikes the batter’s pad. Umpires & DRS check 3 strict conditions:
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-200 list-disc pl-4">
                    <li><strong>Pitching:</strong> Must pitch in line or outside off (never outside leg).</li>
                    <li><strong>Impact:</strong> Must strike pad in line with stumps (unless no shot offered).</li>
                    <li><strong>Projected Trajectory:</strong> Must be going on to hit the stumps.</li>
                  </ul>
                </>
              )}
              {animType === 'bowled' && (
                <>
                  <h3 className="font-display text-lg font-bold text-[#00FF87]">Bowled</h3>
                  <p className="text-xs leading-relaxed">
                    The ball beats the bat completely and crashes directly into the stumps, dislodging the bails.
                  </p>
                </>
              )}
              {animType === 'caught' && (
                <>
                  <h3 className="font-display text-lg font-bold text-[#00FF87]">Caught</h3>
                  <p className="text-xs leading-relaxed">
                    The ball touches the bat (or glove holding the bat) and is caught cleanly by a fielder before touching the turf.
                  </p>
                </>
              )}
              {animType === 'runout' && (
                <>
                  <h3 className="font-display text-lg font-bold text-[#00FF87]">Run Out</h3>
                  <p className="text-xs leading-relaxed">
                    A fielder’s throw hits the stumps while the sprinting batter is still short of the white popping crease.
                  </p>
                </>
              )}
              {animType === 'stumped' && (
                <>
                  <h3 className="font-display text-lg font-bold text-[#00FF87]">Stumped</h3>
                  <p className="text-xs leading-relaxed">
                    The batter steps out of their crease, misses the ball, and the wicketkeeper knocks off the bails before they get back.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                category === cat
                  ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                  : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* All Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((rule) => (
            <div key={rule.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[#F5C451]">
                    {rule.category}
                  </span>
                  <ShieldAlert className="w-4 h-4 text-slate-500" />
                </div>

                <h3 className="font-display text-xl font-bold text-white">{rule.name}</h3>
                <p className="text-sm text-[#00FF87]/90 font-medium mt-1.5">
                  {rule.shortSummary}
                </p>

                <div className="mt-4 space-y-2 text-xs sm:text-sm text-slate-300 border-t border-white/10 pt-3">
                  <p>
                    <strong className="text-white">How it works:</strong> {rule.howItWorks}
                  </p>
                  <p>
                    <strong className="text-white">Why it matters:</strong> {rule.whyItMatters}
                  </p>
                  {rule.conditions && (
                    <ul className="space-y-1 text-xs text-[#F5C451] list-disc pl-4 pt-1">
                      {rule.conditions.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 text-xs text-slate-400">
                <strong className="text-slate-200">Example:</strong> {rule.example}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
