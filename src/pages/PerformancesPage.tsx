import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, Flame, MapPin, Sparkles } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { FAMOUS_PERFORMANCES } from '../data/recordsHub';

export function PerformancesPage() {
  const { slug } = useParams<{ slug: string }>();
  const [discipline, setDiscipline] = useState<'All' | 'Batting' | 'Bowling'>('All');
  const [format, setFormat] = useState<'All' | 'Test' | 'ODI' | 'T20I'>('All');

  const selected = slug ? FAMOUS_PERFORMANCES.find((p) => p.slug === slug) : undefined;

  const filtered = useMemo(
    () =>
      FAMOUS_PERFORMANCES.filter(
        (p) =>
          (discipline === 'All' || p.discipline === discipline) &&
          (format === 'All' || p.format === format)
      ),
    [discipline, format]
  );

  if (selected) {
    return (
      <PageTransition>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Link
            to="/performances"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#F5C451] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Famous Performances</span>
          </Link>

          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#F5C451]/30 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#F5C451]/15 border border-[#F5C451]/35 font-mono text-xs font-bold text-[#F5C451]">
                {selected.format} • {selected.discipline}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-[#00FF87]" />
                {selected.venue} ({selected.year})
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-black text-white">
              {selected.title}
            </h1>

            <div className="inline-flex flex-wrap items-center gap-4 px-5 py-3.5 rounded-2xl bg-[#00FF87]/10 border border-[#00FF87]/30">
              <Award className="w-6 h-6 text-[#00FF87]" />
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-[#00FF87]">
                  {selected.statLine}
                </div>
                <div className="text-xs text-slate-300">
                  {selected.player} ({selected.country}) vs {selected.opposition}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
                <h2 className="font-display text-lg font-bold text-white mb-2">Match Context</h2>
                <p className="text-sm text-slate-300 leading-relaxed">{selected.matchContext}</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
                <h2 className="font-display text-lg font-bold text-[#F5C451] mb-2">
                  Historical Significance
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">{selected.significance}</p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-white mb-3">Key Highlights</h2>
              <div className="space-y-2.5">
                {selected.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex items-start gap-3 text-sm text-slate-200"
                  >
                    <Sparkles className="w-4 h-4 text-[#00FF87] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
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
          eyebrow="Famous Cricket Performances"
          title="Innings & Spells Etched in Immortality"
          description="Relive the match context, pressure, and historical significance behind cricket’s greatest batting knocks and bowling spells."
          accent="gold"
        />

        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Batting', 'Bowling'] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDiscipline(d)}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                  discipline === d
                    ? 'bg-[#F5C451]/15 border-[#F5C451] text-[#F5C451]'
                    : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Test', 'ODI', 'T20I'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFormat(f)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono uppercase border transition-all ${
                  format === f
                    ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                    : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-slate-400">
            No performances match the selected filters. Try resetting to All.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((perf) => (
              <Link
                key={perf.slug}
                to={`/performances/${perf.slug}`}
                className="group glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#F5C451]/15 border border-[#F5C451]/30 text-[10px] font-mono uppercase text-[#F5C451]">
                      {perf.format} • {perf.year}
                    </span>
                    <Flame className="w-4 h-4 text-[#00FF87]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[#F5C451] transition-colors">
                    {perf.title}
                  </h3>
                  <p className="text-xs font-mono text-[#00FF87] mt-2">{perf.statLine}</p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-3">{perf.matchContext}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-white/5 text-xs text-slate-300 group-hover:text-[#00FF87]">
                  Read Match Story →
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
