import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, CheckCircle2, Lightbulb, ArrowRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { JOURNEY_PATHS, LEARN_LESSONS } from '../data/journey';
import { SkillLevel } from '../types/cricket';

export function LearnCricketPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeLevel = (searchParams.get('level') as SkillLevel) || 'beginner';

  const filteredLessons = useMemo(
    () => LEARN_LESSONS.filter((l) => l.level === activeLevel),
    [activeLevel]
  );

  const currentPath = JOURNEY_PATHS.find((p) => p.id === activeLevel) || JOURNEY_PATHS[0];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="Learning Hub"
          title="Master Cricket Step by Step"
          description="Select your comfort level below. Every concept is explained visually with real-world analogies—zero prior knowledge required."
        />

        {/* Level Switcher */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {JOURNEY_PATHS.map((path) => {
            const isSelected = path.id === activeLevel;
            return (
              <button
                key={path.id}
                onClick={() => setSearchParams({ level: path.id })}
                className={`text-left rounded-2xl p-5 border transition-all ${
                  isSelected
                    ? 'bg-[#00FF87]/10 border-[#00FF87] shadow-glow-green'
                    : 'glass-card border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#00FF87]">
                    Level {path.step}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{path.estimatedTime}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">{path.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{path.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Path Overview */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 mb-10 border border-[#00FF87]/25">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#00FF87]">
                Active Track • {currentPath.subtitle}
              </span>
              <h2 className="font-display text-2xl font-bold text-white mt-1">
                {currentPath.title}
              </h2>
              <p className="text-slate-300 text-sm mt-2 max-w-2xl">{currentPath.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentPath.topics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs text-slate-200"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Lessons List */}
        <div className="space-y-6">
          {filteredLessons.map((lesson, idx) => (
            <div key={lesson.id} className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#00FF87]/15 border border-[#00FF87]/35 flex items-center justify-center font-mono text-xs font-bold text-[#00FF87]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {lesson.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <BookOpen className="w-3.5 h-3.5 text-[#00FF87]" />
                  {lesson.duration}
                </span>
              </div>

              <p className="text-slate-300 leading-relaxed mb-6">{lesson.summary}</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Key Takeaways
                  </h4>
                  {lesson.keyTakeaways.map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#00FF87] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-[#F5C451]/5 border border-[#F5C451]/25 p-5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F5C451] mb-2">
                    <Lightbulb className="w-4 h-4" />
                    <span>Think of It Like This</span>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">{lesson.visualAnalogy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Next Step CTA */}
        <div className="mt-12 glass-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              Ready to explore the 7 formats of cricket?
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              See how Test, ODI, T20, and T10 transform the same sport into completely different spectacles.
            </p>
          </div>
          <Link
            to="/formats"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00FF87] text-[#04070D] font-display font-bold text-sm hover:bg-emerald-300 transition-colors shrink-0"
          >
            <span>Explore Formats</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
