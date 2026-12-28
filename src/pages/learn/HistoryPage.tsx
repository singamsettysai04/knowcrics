import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageTransition } from '../../components/PageTransition';
import { SectionHeading } from '../../components/SectionHeading';
import { CRICKET_HISTORY_TIMELINE } from '../../data/history';
import { useLearningProgress } from '../../hooks/useLearningProgress';

export function HistoryPage() {
  const { markModuleVisited, toggleModuleCompleted, progress } = useLearningProgress();
  const isCompleted = progress.completedModules.includes('history');

  useEffect(() => {
    markModuleVisited('history', 'Cricket History', '/learn/history');
  }, [markModuleVisited]);

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00FF87] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Learning Hub</span>
          </Link>

          <button
            onClick={() => toggleModuleCompleted('history')}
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
          eyebrow="Cricket History Timeline"
          title="From 1597 England to the 2028 Olympics"
          description="Trace how a rural English pastime grew into a global multi-format powerhouse across four centuries."
          accent="gold"
        />

        <div className="relative pl-6 sm:pl-10 border-l-2 border-[#00FF87]/30 space-y-8">
          {CRICKET_HISTORY_TIMELINE.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
              className="relative glass-card rounded-2xl p-6 sm:p-7"
            >
              <div className="absolute -left-[33px] sm:-left-[49px] top-7 w-4 h-4 rounded-full bg-[#00FF87] border-4 border-[#04070D] shadow-glow-green" />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5C451]/15 border border-[#F5C451]/35 font-mono text-xs font-bold text-[#F5C451]">
                  <Clock className="w-3.5 h-3.5" />
                  {item.year}
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {item.era}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                {item.title}
              </h3>
              <p className="text-slate-300 mt-2 leading-relaxed">{item.summary}</p>
              <p className="text-sm text-slate-400 mt-3">
                <strong className="text-white">Why it mattered:</strong> {item.significance}
              </p>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-start gap-2 text-xs text-[#00FF87]">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{item.keyFact}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
