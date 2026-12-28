import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Sparkles, Scale } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { FormatCard } from '../components/FormatCard';
import { CRICKET_FORMATS } from '../data/formats';

export function FormatsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [formatASlug, setFormatASlug] = useState('test-cricket');
  const [formatBSlug, setFormatBSlug] = useState('t20-international');

  const selectedFormat = slug
    ? CRICKET_FORMATS.find((f) => f.slug === slug || f.aliasSlug === slug)
    : undefined;

  const formatA = CRICKET_FORMATS.find((f) => f.slug === formatASlug) || CRICKET_FORMATS[0];
  const formatB = CRICKET_FORMATS.find((f) => f.slug === formatBSlug) || CRICKET_FORMATS[2];

  const applyPreset = (a: string, b: string) => {
    setFormatASlug(a);
    setFormatBSlug(b);
  };

  if (selectedFormat) {
    return (
      <PageTransition>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Link
            to="/formats"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00FF87] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Formats</span>
          </Link>

          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#00FF87]/25">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-[#00FF87]/15 border border-[#00FF87]/35 font-mono text-xs font-bold text-[#00FF87]">
                {selectedFormat.shortName}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                {selectedFormat.category} Competition
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-black text-white">
              {selectedFormat.name}
            </h1>
            <p className="mt-4 text-lg text-slate-300 leading-relaxed">
              {selectedFormat.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-8">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                <div className="text-xs font-mono text-slate-400">Overs</div>
                <div className="font-display text-base font-bold text-white mt-1">
                  {selectedFormat.overs}
                </div>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                <div className="text-xs font-mono text-slate-400">Duration</div>
                <div className="font-display text-base font-bold text-[#00FF87] mt-1">
                  {selectedFormat.duration}
                </div>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                <div className="text-xs font-mono text-slate-400">Ball Color</div>
                <div className="font-display text-base font-bold text-white mt-1">
                  {selectedFormat.ballColor}
                </div>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                <div className="text-xs font-mono text-slate-400">Draw Possible?</div>
                <div className="font-display text-base font-bold text-[#F5C451] mt-1">
                  {selectedFormat.drawPossible.split(' ')[0]}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-sm">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                <div className="text-xs font-mono uppercase text-[#00FF87] mb-1">Powerplay & Fielding</div>
                <p className="text-slate-300">{selectedFormat.fieldingRestrictions}</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                <div className="text-xs font-mono uppercase text-[#00FF87] mb-1">Core Strategy</div>
                <p className="text-slate-300">{selectedFormat.strategySummary}</p>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              <h2 className="font-display text-xl font-bold text-white">Key Format Rules</h2>
              {selectedFormat.keyRules.map((rule, idx) => (
                <div key={idx} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base">
                  <CheckCircle2 className="w-5 h-5 text-[#00FF87] shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#F5C451]/10 border border-[#F5C451]/30 p-5 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#F5C451] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#F5C451]">
                  Iconic Fact
                </div>
                <p className="text-sm text-slate-200 mt-1">{selectedFormat.iconicFact}</p>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  const comparisonRows = [
    { label: 'Competition Tier', a: formatA.category, b: formatB.category },
    { label: 'Match Duration', a: formatA.duration, b: formatB.duration },
    { label: 'Overs', a: formatA.overs, b: formatB.overs },
    { label: 'Innings', a: formatA.innings, b: formatB.innings },
    { label: 'Ball Color', a: formatA.ballColor, b: formatB.ballColor },
    { label: 'Clothing', a: formatA.kitColor, b: formatB.kitColor },
    { label: 'Powerplay', a: formatA.powerplay, b: formatB.powerplay },
    { label: 'Fielding Restrictions', a: formatA.fieldingRestrictions, b: formatB.fieldingRestrictions },
    { label: 'Strategy', a: formatA.strategySummary, b: formatB.strategySummary },
    { label: 'Possibility of a Draw', a: formatA.drawPossible, b: formatB.drawPossible },
    { label: 'Match Structure', a: formatA.matchStructure, b: formatB.matchStructure },
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="Cricket Formats Explorer"
          title="Every Format Compared"
          description="Understand the difference between International (nation vs. nation), Domestic (state/county), and Franchise (city leagues like IPL & The Hundred) cricket."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-16">
          {CRICKET_FORMATS.map((f, idx) => (
            <FormatCard key={f.slug} format={f} index={idx} />
          ))}
        </div>

        {/* Interactive Format Comparison Tool */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00FF87]/25 mb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <Scale className="w-6 h-6 text-[#00FF87]" />
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Interactive Format Comparison Tool
                </h2>
                <p className="text-xs text-slate-400">
                  Pick any two formats or use a quick preset below
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => applyPreset('test-cricket', 'one-day-international')}
                className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-200 hover:border-[#00FF87]"
              >
                Test vs ODI
              </button>
              <button
                onClick={() => applyPreset('one-day-international', 't20-international')}
                className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-200 hover:border-[#00FF87]"
              >
                ODI vs T20
              </button>
              <button
                onClick={() => applyPreset('test-cricket', 't20-international')}
                className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-200 hover:border-[#00FF87]"
              >
                Test vs T20
              </button>
              <button
                onClick={() => applyPreset('t20-international', 't10-cricket')}
                className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-200 hover:border-[#00FF87]"
              >
                T20 vs T10
              </button>
            </div>
          </div>

          {/* Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-mono uppercase text-[#00FF87] mb-1.5">
                Format A
              </label>
              <select
                value={formatASlug}
                onChange={(e) => setFormatASlug(e.target.value)}
                className="w-full rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white focus:border-[#00FF87] focus:outline-none"
              >
                {CRICKET_FORMATS.map((f) => (
                  <option key={f.slug} value={f.slug}>
                    {f.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-[#F5C451] mb-1.5">
                Format B
              </label>
              <select
                value={formatBSlug}
                onChange={(e) => setFormatBSlug(e.target.value)}
                className="w-full rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white focus:border-[#F5C451] focus:outline-none"
              >
                {CRICKET_FORMATS.map((f) => (
                  <option key={f.slug} value={f.slug}>
                    {f.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono uppercase">
                  <th className="py-3 px-4 text-slate-400">Attribute</th>
                  <th className="py-3 px-4 text-[#00FF87]">{formatA.name}</th>
                  <th className="py-3 px-4 text-[#F5C451]">{formatB.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 px-4 font-medium text-slate-300 whitespace-nowrap">
                      {row.label}
                    </td>
                    <td className="py-3.5 px-4 text-slate-200">{row.a}</td>
                    <td className="py-3.5 px-4 text-slate-200">{row.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pace vs Strategy Recharts Comparison */}
        <div className="glass-card rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-white mb-2">
            Pace vs. Tactical Depth Index
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            Compare scoring tempo against long-form strategic depth across all 7 formats.
          </p>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CRICKET_FORMATS} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <XAxis dataKey="shortName" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0B111A',
                    borderColor: 'rgba(255,255,255,0.12)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                  }}
                />
                <Legend />
                <Bar dataKey="paceRating" name="Scoring Pace" fill="#00FF87" radius={[6, 6, 0, 0]} />
                <Bar dataKey="strategyRating" name="Strategic Depth" fill="#F5C451" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
