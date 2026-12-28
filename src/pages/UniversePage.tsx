import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Lightbulb } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { CricketCard } from '../components/CricketCard';
import { UNIVERSE_CATEGORIES } from '../data/universe';

export function UniversePage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug
    ? UNIVERSE_CATEGORIES.find((c) => c.slug === slug)
    : undefined;

  if (category) {
    return (
      <PageTransition>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Link
            to="/universe"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00FF87] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Cricket Universe</span>
          </Link>

          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#00FF87]/25">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#00FF87]">
              Cricket Universe
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-white mt-2">
              {category.title}
            </h1>
            <p className="text-[#F5C451] font-medium mt-2">{category.tagline}</p>
            <p className="mt-5 text-slate-300 text-base sm:text-lg leading-relaxed">
              {category.description}
            </p>

            <h2 className="font-display text-xl font-bold text-white mt-10 mb-4">
              Essential Concepts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {category.keyConcepts.map((concept) => (
                <div
                  key={concept.term}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-5"
                >
                  <h3 className="font-display text-base font-bold text-[#00FF87]">
                    {concept.term}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                    {concept.explanation}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-[#F5C451]/10 border border-[#F5C451]/30 p-5 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-[#F5C451] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#F5C451]">
                  Pro Insight
                </div>
                <p className="text-sm text-slate-200 mt-1">{category.proTip}</p>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="Cricket Universe"
          title="Skills, Rules, Gear & Terminology"
          description="Select any pillar below to decode how cricket is played, officiated, and described."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {UNIVERSE_CATEGORIES.map((cat, idx) => (
            <CricketCard
              key={cat.slug}
              to={`/universe/${cat.slug}`}
              title={cat.title}
              subtitle={cat.tagline}
              description={cat.description}
              index={idx}
            />
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
