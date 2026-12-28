import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, Flame, Trophy } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { CricketCard } from '../components/CricketCard';
import { CRICKET_RECORDS } from '../data/records';
import { COMPREHENSIVE_RECORDS } from '../data/recordsHub';

const RECORD_CATEGORIES = [
  'All',
  'Batting',
  'Bowling',
  'Fielding',
  'Team',
  'World Cup',
  'T20 League',
  'Partnership',
] as const;

const FORMAT_FILTERS = ['All', 'Test', 'ODI', 'T20I', 'T20 League', 'All-Format'] as const;

export function RecordsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [category, setCategory] = useState<string>('All');
  const [formatFilter, setFormatFilter] = useState<string>('All');

  const selected = slug ? CRICKET_RECORDS.find((r) => r.slug === slug) : undefined;

  const filteredRecords = useMemo(
    () =>
      COMPREHENSIVE_RECORDS.filter(
        (r) =>
          (category === 'All' || r.category === category) &&
          (formatFilter === 'All' || r.format === formatFilter)
      ),
    [category, formatFilter]
  );

  if (selected) {
    return (
      <PageTransition>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Link
            to="/records"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#F5C451] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Records</span>
          </Link>

          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#F5C451]/30 mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-[#F5C451]">
              {selected.category} Record
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-white mt-2">
              {selected.title}
            </h1>
            <p className="mt-3 text-slate-300 text-lg">{selected.description}</p>

            <div className="mt-6 inline-flex items-center gap-4 px-5 py-3 rounded-2xl bg-[#F5C451]/10 border border-[#F5C451]/30">
              <Trophy className="w-6 h-6 text-[#F5C451]" />
              <div>
                <div className="font-display text-2xl font-black text-[#F5C451]">
                  {selected.headlineStat}
                </div>
                <div className="text-xs text-slate-300">
                  {selected.holder} ({selected.country}) — {selected.context}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-3xl p-6">
              <h2 className="font-display text-xl font-bold text-white mb-4">
                All-Time Leaders
              </h2>
              <div className="space-y-3">
                {selected.topEntries.map((entry) => (
                  <div
                    key={entry.rank}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-[#F5C451]/15 text-[#F5C451] font-mono text-xs font-bold flex items-center justify-center">
                        #{entry.rank}
                      </span>
                      <div>
                        <div className="font-medium text-white text-sm">{entry.player}</div>
                        <div className="text-xs text-slate-400">{entry.detail}</div>
                      </div>
                    </div>
                    <div className="font-display text-lg font-bold text-[#00FF87] shrink-0">
                      {entry.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6">
              <h2 className="font-display text-xl font-bold text-white mb-4">
                Statistical Comparison
              </h2>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={selected.topEntries}
                    layout="vertical"
                    margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
                  >
                    <XAxis type="number" stroke="#94A3B8" fontSize={12} />
                    <YAxis
                      type="category"
                      dataKey="country"
                      stroke="#94A3B8"
                      fontSize={12}
                      width={42}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0B111A',
                        borderColor: 'rgba(255,255,255,0.12)',
                        borderRadius: '12px',
                        color: '#F8FAFC',
                      }}
                    />
                    <Bar dataKey="numericValue" name="Value" fill="#F5C451" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Cricket Records Hub"
            title="Every Benchmark in Cricket History"
            description="Filter official records across Batting, Bowling, Fielding, Team Totals, World Cups, T20 Leagues, and Partnerships."
            accent="gold"
          />
          <Link
            to="/performances"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F5C451]/15 border border-[#F5C451]/40 text-xs font-mono uppercase tracking-wider text-[#F5C451] hover:bg-[#F5C451]/25 transition-colors mb-12 shrink-0"
          >
            <Flame className="w-4 h-4" />
            <span>Famous Performances</span>
          </Link>
        </div>

        {/* Category & Format Filters */}
        <div className="space-y-3 mb-10">
          <div className="flex flex-wrap gap-2">
            {RECORD_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                  category === cat
                    ? 'bg-[#F5C451]/15 border-[#F5C451] text-[#F5C451]'
                    : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-400 mr-1">Format:</span>
            {FORMAT_FILTERS.map((fmt) => (
              <button
                key={fmt}
                onClick={() => setFormatFilter(fmt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                  formatFilter === fmt
                    ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        {/* Filtered Records Grid */}
        {filteredRecords.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center text-slate-400 mb-16">
            No records match that category + format combination. Try selecting "All" formats.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {filteredRecords.map((rec) => (
              <div key={rec.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F5C451]/10 border border-[#F5C451]/30 text-[#F5C451]">
                      {rec.category} • {rec.format}
                    </span>
                    <Trophy className="w-4 h-4 text-[#00FF87]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{rec.title}</h3>
                  <div className="font-display text-3xl font-black text-[#00FF87] mt-2">
                    {rec.value}
                  </div>
                  <p className="text-sm text-[#F5C451] font-medium mt-1">
                    {rec.holder} ({rec.country})
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-white/5 text-xs text-slate-400">
                  {rec.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Featured Deep-Dive Record Books */}
        <h2 className="font-display text-2xl font-bold text-white mb-6">
          Deep-Dive Record Books
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CRICKET_RECORDS.map((rec, idx) => (
            <CricketCard
              key={rec.slug}
              to={`/records/${rec.slug}`}
              title={rec.title}
              subtitle={`${rec.headlineStat} • ${rec.holder}`}
              description={rec.description}
              badge={rec.category}
              accent="gold"
              icon={<Award className="w-5 h-5 text-[#F5C451]" />}
              index={idx}
            />
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
