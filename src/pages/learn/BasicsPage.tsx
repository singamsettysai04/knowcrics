import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play, Pause, SkipForward, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageTransition } from '../../components/PageTransition';
import { SectionHeading } from '../../components/SectionHeading';
import { BEGINNER_CONCEPTS, OVER_ANIMATION_STEPS } from '../../data/basics';
import { useLearningProgress } from '../../hooks/useLearningProgress';

export function BasicsPage() {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const { markModuleVisited, toggleModuleCompleted, progress } = useLearningProgress();

  const isCompleted = progress.completedModules.includes('basics');

  useEffect(() => {
    markModuleVisited('basics', 'Cricket Basics', '/learn/basics');
  }, [markModuleVisited]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % OVER_ANIMATION_STEPS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const categories = ['All', 'Core Game', 'Scoring', 'Match Flow', 'Tactics'];

  const filteredConcepts = useMemo(
    () =>
      categoryFilter === 'All'
        ? BEGINNER_CONCEPTS
        : BEGINNER_CONCEPTS.filter((c) => c.category === categoryFilter),
    [categoryFilter]
  );

  // Ball & batter positions for the 5-step over animation
  const ballX = activeStep === 0 ? 18 : activeStep === 1 ? 78 : activeStep >= 2 ? 92 : 18;
  const batterOffset = activeStep === 2 ? 26 : 0;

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
            onClick={() => toggleModuleCompleted('basics')}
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
          eyebrow="Cricket for Absolute Beginners"
          title="Every Core Concept, Crystal Clear"
          description="Zero prior knowledge needed. Start with our animated 5-step delivery breakdown, then explore all 26 foundational cricket concepts."
        />

        {/* Animated 5-Step Over Demonstration */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00FF87]/25 mb-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#00FF87]">
                Interactive Pitch Simulation
              </span>
              <h2 className="font-display text-2xl font-bold text-white mt-1">
                How One Cricket Delivery & Over Works
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-mono text-white hover:border-[#00FF87]"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStep((prev) => (prev + 1) % OVER_ANIMATION_STEPS.length);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#00FF87] text-[#04070D] text-xs font-mono font-bold hover:bg-emerald-300"
              >
                <span>Next Step</span>
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Pitch Visual Stage */}
          <div className="relative h-44 rounded-2xl bg-gradient-to-b from-[#0A3622] to-[#072718] border border-white/10 overflow-hidden flex items-center px-6 sm:px-12 mb-6">
            {/* 22-Yard Pitch Strip */}
            <div className="w-full h-14 bg-[#C2A378]/90 rounded-lg relative flex items-center justify-between px-6 border border-white/15">
              {/* Bowler Stumps */}
              <div className="w-1.5 h-8 bg-[#F5C451] rounded-sm" />
              {/* Batter Stumps */}
              <div className="w-1.5 h-8 bg-[#F5C451] rounded-sm" />

              {/* Animated Bowler */}
              <motion.div
                animate={{ x: activeStep === 0 ? 18 : 0 }}
                transition={{ duration: 0.5 }}
                className="absolute left-8 flex flex-col items-center"
              >
                <div className="w-5 h-5 rounded-full bg-red-500 border-2 border-white shadow" />
                <span className="text-[9px] font-mono text-[#04070D] font-bold mt-1">Bowler</span>
              </motion.div>

              {/* Animated Batter 1 */}
              <motion.div
                animate={{ x: -batterOffset }}
                transition={{ duration: 0.6 }}
                className="absolute right-10 flex flex-col items-center"
              >
                <div className="w-5 h-5 rounded-full bg-sky-400 border-2 border-white shadow" />
                <span className="text-[9px] font-mono text-[#04070D] font-bold mt-1">Batter</span>
              </motion.div>

              {/* Animated Cricket Ball */}
              <motion.div
                animate={{ left: `${ballX}%`, y: activeStep === 1 ? -14 : 0 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
                className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-red-600 border border-white shadow-lg"
              />
            </div>

            {activeStep === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute top-3 right-4 px-3 py-1 rounded-full bg-[#00FF87] text-[#04070D] font-mono text-xs font-bold"
              >
                +1 / +4 / +6 RUNS!
              </motion.div>
            )}
          </div>

          {/* 5 Steps Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {OVER_ANIMATION_STEPS.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStep(idx);
                }}
                className={`text-left p-3.5 rounded-xl border transition-all ${
                  activeStep === idx
                    ? 'bg-[#00FF87]/15 border-[#00FF87] text-white'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:border-white/25'
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#00FF87]">
                  Step 0{s.step}
                </div>
                <div className="font-display text-sm font-bold text-white mt-0.5">{s.title}</div>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{s.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                categoryFilter === cat
                  ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                  : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 26 Beginner Concept Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredConcepts.map((concept) => (
            <div key={concept.id} className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#00FF87]/10 border border-[#00FF87]/25 text-[10px] font-mono uppercase tracking-wider text-[#00FF87]">
                  {concept.category}
                </span>
                <Sparkles className="w-4 h-4 text-[#F5C451]" />
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-white">{concept.title}</h3>
                <p className="text-sm text-[#00FF87]/90 font-medium mt-1">
                  {concept.simpleSummary}
                </p>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 border-t border-white/10 pt-4">
                <p>
                  <strong className="text-white">What it means:</strong> {concept.whatItMeans}
                </p>
                <p>
                  <strong className="text-white">How it works:</strong> {concept.howItWorks}
                </p>
                <p>
                  <strong className="text-white">Why it matters:</strong> {concept.whyItMatters}
                </p>
                <p className="rounded-xl bg-[#F5C451]/10 border border-[#F5C451]/25 p-3 text-slate-200">
                  <strong className="text-[#F5C451]">Real Example:</strong> {concept.realExample}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {concept.relatedConcepts.map((rel) => (
                  <span
                    key={rel}
                    className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[11px] text-slate-400"
                  >
                    {rel}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
