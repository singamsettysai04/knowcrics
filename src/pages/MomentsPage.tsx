import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, Trophy, Sparkles, MapPin } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { FAMOUS_PERFORMANCES } from '../data/recordsHub';

export function MomentsPage() {
  const [filter, setFilter] = useState<'All' | 'Batting' | 'Bowling'>('All');

  const moments = useMemo(
    () =>
      filter === 'All'
        ? FAMOUS_PERFORMANCES
        : FAMOUS_PERFORMANCES.filter((m) => m.discipline === filter),
    [filter]
  );

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="Legendary Cricket Moments"
          title="The Stories That Made Cricket Immortal"
          description="Relive iconic World Cup finishes, miracle Test chases, and once-in-a-century bowling spells with full match context and verified historical facts."
          accent="gold"
        />

        <div className="flex flex-wrap gap-2 mb-10">
          {(['All', 'Batting', 'Bowling'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                filter === f
                  ? 'bg-[#F5C451]/15 border-[#F5C451] text-[#F5C451]'
                  : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {moments.map((m, idx) => (
            <motion.div
              key={m.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
            >
              <Link
                to={`/performances/${m.slug}`}
                className="group glass-card glass-card-hover rounded-3xl p-7 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5C451]/15 border border-[#F5C451]/35 text-[11px] font-mono font-bold text-[#F5C451]">
                      {m.discipline === 'Batting' ? <Flame className="w-3.5 h-3.5" /> : <Trophy className="w-3.5 h-3.5" />}
                      {m.format} • {m.year}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-[#00FF87]" />
                      {m.venue}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-white group-hover:text-[#F5C451] transition-colors">
                    {m.title}
                  </h2>
                  <p className="text-sm font-mono text-[#00FF87] mt-2">
                    {m.statLine} — {m.player} vs {m.opposition}
                  </p>
                  <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                    {m.matchContext}
                  </p>
                  <div className="mt-4 rounded-xl bg-white/[0.03] border border-white/10 p-3.5 text-xs text-slate-200 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#F5C451] shrink-0 mt-0.5" />
                    <span>{m.significance}</span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/5 text-xs font-mono text-[#00FF87]">
                  Read Full Historical Story →
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
