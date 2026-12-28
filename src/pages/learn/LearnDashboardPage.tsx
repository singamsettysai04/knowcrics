import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Award,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Trophy,
  Target,
  Shield,
  Zap,
  Sword,
  Clock,
  HelpCircle,
} from 'lucide-react';
import { PageTransition } from '../../components/PageTransition';
import { SectionHeading } from '../../components/SectionHeading';
import { StatCard } from '../../components/StatCard';
import { LEARNING_MODULES, useLearningProgress } from '../../hooks/useLearningProgress';

const LEARNING_PATH_STEPS = [
  { label: 'Cricket Basics', to: '/learn/basics' },
  { label: 'Rules', to: '/learn/rules' },
  { label: 'Equipment', to: '/learn/equipment' },
  { label: 'Batting', to: '/learn/batting' },
  { label: 'Bowling', to: '/learn/bowling' },
  { label: 'Fielding', to: '/learn/fielding' },
  { label: 'Formats', to: '/formats' },
  { label: 'Advanced Quiz', to: '/learn/quiz' },
];

const MODULE_ICONS: Record<string, JSX.Element> = {
  basics: <BookOpen className="w-5 h-5" />,
  rules: <Shield className="w-5 h-5" />,
  equipment: <Target className="w-5 h-5" />,
  batting: <Sword className="w-5 h-5" />,
  bowling: <Zap className="w-5 h-5" />,
  fielding: <Compass className="w-5 h-5" />,
  'cricket-ground': <Sparkles className="w-5 h-5" />,
  formats: <Trophy className="w-5 h-5" />,
  history: <Clock className="w-5 h-5" />,
  quiz: <HelpCircle className="w-5 h-5" />,
};

export function LearnDashboardPage() {
  const {
    progress,
    totalModules,
    completedCount,
    completionPercent,
    recommendedNext,
    toggleModuleCompleted,
    resetProgress,
  } = useLearningProgress();

  const bestQuiz = progress.quizScores.reduce<{ score: number; total: number } | null>(
    (best, cur) => {
      if (!best || cur.score / cur.total > best.score / best.total) {
        return { score: cur.score, total: cur.total };
      }
      return best;
    },
    null
  );

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="KNOW YOUR CRICKET"
            title="Your Cricket Learning Hub"
            description="Understand Every Ball. Master Every Rule. Experience Every Moment."
          />
          {completedCount > 0 && (
            <button
              onClick={resetProgress}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card border border-white/10 text-xs font-mono text-slate-400 hover:text-white mb-12"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          )}
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatCard
            label="Total Modules"
            value={totalModules}
            sublabel="Interactive learning guides"
            icon={<BookOpen className="w-5 h-5" />}
            accent="silver"
          />
          <StatCard
            label="Completed"
            value={`${completedCount}/${totalModules}`}
            sublabel="Marked as mastered"
            icon={<CheckCircle2 className="w-5 h-5" />}
            accent="green"
          />
          <StatCard
            label="Learning Progress"
            value={`${completionPercent}%`}
            sublabel="Saved automatically"
            icon={<Sparkles className="w-5 h-5" />}
            accent="green"
          />
          <StatCard
            label="Best Quiz Score"
            value={bestQuiz ? `${bestQuiz.score}/${bestQuiz.total}` : '—'}
            sublabel={bestQuiz ? 'Take quiz to beat your record' : 'No quiz taken yet'}
            icon={<Award className="w-5 h-5" />}
            accent="gold"
          />
        </div>

        {/* Progress Bar + Recommended Next */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="lg:col-span-2 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Visual Learning Path
                </span>
                <span className="text-xs font-mono text-[#00FF87]">{completionPercent}% Complete</span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/[0.06] overflow-hidden mb-6">
                <div
                  className="h-full bg-gradient-to-r from-[#00FF87] to-emerald-400 transition-all duration-500"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {LEARNING_PATH_STEPS.map((step, i) => (
                  <div key={step.label} className="flex items-center gap-2">
                    <Link
                      to={step.to}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-medium text-slate-200 hover:border-[#00FF87]/50 hover:text-[#00FF87] transition-colors"
                    >
                      {step.label}
                    </Link>
                    {i < LEARNING_PATH_STEPS.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {progress.recentModules.length > 0 && (
              <div className="mt-6 pt-5 border-t border-white/10">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2.5">
                  Recently Viewed
                </span>
                <div className="flex flex-wrap gap-2">
                  {progress.recentModules.map((m) => (
                    <Link
                      key={m.id}
                      to={m.path}
                      className="text-xs px-3 py-1 rounded-full bg-[#00FF87]/10 border border-[#00FF87]/25 text-[#00FF87]"
                    >
                      {m.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Recommended Next */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#F5C451]/30 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#F5C451]">
                Recommended Next Lesson
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-2">
                {recommendedNext.title}
              </h3>
              <p className="text-sm text-slate-400 mt-2">
                Step {recommendedNext.step} of {totalModules} in your KnowCrics learning journey.
              </p>
            </div>
            <Link
              to={recommendedNext.path}
              className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F5C451] text-[#04070D] font-display font-bold text-sm hover:bg-amber-300 transition-colors"
            >
              <span>Start Module</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Achievements & Badges */}
        <h2 className="font-display text-2xl font-bold text-white mb-5">
          Achievements & Badges
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            {
              title: 'First Over',
              desc: 'Complete 1 learning module',
              unlocked: completedCount >= 1,
            },
            {
              title: 'Rising Cricketer',
              desc: 'Complete 5 learning modules',
              unlocked: completedCount >= 5,
            },
            {
              title: 'Quiz Challenger',
              desc: 'Complete any quiz session',
              unlocked: progress.quizScores.length >= 1,
            },
            {
              title: 'Cricket Scholar',
              desc: 'Score 80%+ on a quiz',
              unlocked: progress.quizScores.some((q) => q.score / q.total >= 0.8),
            },
          ].map((b) => (
            <div
              key={b.title}
              className={`glass-card rounded-2xl p-5 border ${
                b.unlocked
                  ? 'border-[#F5C451]/50 bg-[#F5C451]/[0.06]'
                  : 'border-white/10 opacity-60'
              }`}
            >
              <Award
                className={`w-6 h-6 mb-2 ${
                  b.unlocked ? 'text-[#F5C451]' : 'text-slate-500'
                }`}
              />
              <div className="font-display text-base font-bold text-white">{b.title}</div>
              <p className="text-xs text-slate-400 mt-1">{b.desc}</p>
              <span
                className={`inline-block mt-2.5 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                  b.unlocked
                    ? 'bg-[#00FF87]/10 border-[#00FF87]/35 text-[#00FF87]'
                    : 'bg-white/[0.03] border-white/10 text-slate-500'
                }`}
              >
                {b.unlocked ? 'Unlocked' : 'Locked'}
              </span>
            </div>
          ))}
        </div>

        {/* All 10 Interactive Learning Modules */}
        <h2 className="font-display text-2xl font-bold text-white mb-6">
          All Learning Modules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {LEARNING_MODULES.map((mod) => {
            const isDone = progress.completedModules.includes(mod.id);
            return (
              <div
                key={mod.id}
                className={`glass-card rounded-2xl p-5 flex flex-col justify-between border transition-all ${
                  isDone ? 'border-[#00FF87]/45 bg-[#00FF87]/[0.03]' : 'border-white/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#00FF87]">
                      {MODULE_ICONS[mod.id] ?? <BookOpen className="w-5 h-5" />}
                    </div>
                    <button
                      onClick={() => toggleModuleCompleted(mod.id)}
                      title={isDone ? 'Mark as incomplete' : 'Mark as completed'}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        isDone
                          ? 'bg-[#00FF87]/20 border-[#00FF87] text-[#00FF87]'
                          : 'border-white/10 text-slate-500 hover:text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    Module {String(mod.step).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white mt-0.5">
                    {mod.title}
                  </h3>
                </div>

                <Link
                  to={mod.path}
                  className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-medium text-[#00FF87] hover:text-emerald-300"
                >
                  <span>Open Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
}
