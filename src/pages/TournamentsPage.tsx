import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Trophy,
  Sparkles,
  Search,
  Scale,
  Users,
  Award,
  Flame,
  Calendar,
  MapPin,
  ShieldCheck,
  BarChart3,
  Globe,
  Star,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { TournamentCard } from '../components/TournamentCard';
import { TOURNAMENTS } from '../data/tournaments';

type CategoryFilter = 'All' | 'International' | 'Franchise';
type FormatFilter = 'All' | 'Test' | 'ODI' | 'T20' | '100-Ball';

export function TournamentsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('All');
  const [compareASlug, setCompareASlug] = useState('icc-mens-cricket-world-cup');
  const [compareBSlug, setCompareBSlug] = useState('indian-premier-league');
  const [galleryFilter, setGalleryFilter] = useState<'All' | 'International' | 'Franchise'>('All');

  const selected = slug ? TOURNAMENTS.find((t) => t.slug === slug) : undefined;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TOURNAMENTS.filter((t) => {
      const matchesCat = categoryFilter === 'All' || t.categoryGroup === categoryFilter;
      const matchesFmt = formatFilter === 'All' || t.formatType === formatFilter;
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortName.toLowerCase().includes(q) ||
        t.tier.toLowerCase().includes(q) ||
        t.currentChampions.toLowerCase().includes(q);
      return matchesCat && matchesFmt && matchesQuery;
    });
  }, [search, categoryFilter, formatFilter]);

  const intlList = useMemo(
    () => filtered.filter((t) => t.categoryGroup === 'International'),
    [filtered]
  );
  const franchiseList = useMemo(
    () => filtered.filter((t) => t.categoryGroup === 'Franchise'),
    [filtered]
  );

  const winnersTimeline = useMemo(() => {
    const rows = TOURNAMENTS.filter(
      (t) => galleryFilter === 'All' || t.categoryGroup === galleryFilter
    ).flatMap((t) =>
      t.previousWinners.slice(0, 2).map((w) => ({
        ...w,
        tournamentName: t.shortName,
        fullName: t.name,
        slug: t.slug,
        categoryGroup: t.categoryGroup,
        sortYear: parseInt(w.year.slice(0, 4), 10) || 0,
      }))
    );
    return rows.sort((a, b) => b.sortYear - a.sortYear);
  }, [galleryFilter]);

  const compareA = TOURNAMENTS.find((t) => t.slug === compareASlug) || TOURNAMENTS[0];
  const compareB = TOURNAMENTS.find((t) => t.slug === compareBSlug) || TOURNAMENTS[8] || TOURNAMENTS[1];

  // Dedicated Tournament Detail View
  if (slug && !selected) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-bold text-white">Tournament Not Found</h1>
          <Link
            to="/tournaments"
            className="inline-flex items-center gap-2 mt-6 text-[#00FF87] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Tournaments Hub</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  if (selected) {
    return (
      <PageTransition>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Link
            to="/tournaments"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00FF87] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Tournaments Hub</span>
          </Link>

          {/* Hero Banner */}
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#F5C451]/30 relative overflow-hidden mb-8">
            <div className="absolute -right-12 -top-12 w-72 h-72 rounded-full bg-[#F5C451]/15 blur-3xl pointer-events-none" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F5C451]/15 border border-[#F5C451]/40 flex items-center justify-center text-[#F5C451] shadow-glow-gold">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#F5C451] block">
                    {selected.tier} • {selected.categoryGroup} • Est. {selected.founded}
                  </span>
                  <span className="text-xs font-mono text-[#00FF87]">
                    {selected.format} • {selected.frequency}
                  </span>
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-black text-white">
                {selected.name}
              </h1>
              <p className="mt-4 text-slate-300 text-lg leading-relaxed max-w-3xl">
                {selected.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="text-xs font-mono text-slate-400">Format & Frequency</div>
                  <div className="font-display text-lg font-bold text-white mt-1">
                    {selected.format}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{selected.frequency}</div>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="text-xs font-mono text-slate-400">Current Champions</div>
                  <div className="font-display text-lg font-bold text-[#00FF87] mt-1">
                    {selected.currentChampions}
                  </div>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="text-xs font-mono text-slate-400">Most Successful</div>
                  <div className="font-display text-lg font-bold text-[#F5C451] mt-1">
                    {selected.mostSuccessful}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tournament Statistics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {selected.tournamentStats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-2xl p-5 border border-white/10 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-xs font-mono uppercase text-slate-400 mb-2">
                  <span>{stat.label}</span>
                  <BarChart3 className="w-4 h-4 text-[#00FF87]" />
                </div>
                <div className="font-display text-xl sm:text-2xl font-black text-white">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Format/Rules & Participating Teams */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#00FF87] mb-3">
                <ShieldCheck className="w-5 h-5" />
                <h2 className="font-display text-xl font-bold text-white">Format & Rules</h2>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                {selected.rulesSummary}
              </p>
              <div className="space-y-2.5">
                {selected.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <Sparkles className="w-4 h-4 text-[#00FF87] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#F5C451] mb-4">
                  <Users className="w-5 h-5" />
                  <h2 className="font-display text-xl font-bold text-white">
                    Participating Teams
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selected.participatingTeams.map((team) => (
                    <span
                      key={team}
                      className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-slate-200"
                    >
                      {team}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-[#00FF87] mb-3">
                  <Star className="w-4 h-4" />
                  <h3 className="font-display text-base font-bold text-white">
                    Legendary Players
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selected.legendaryPlayers.map((player) => (
                    <span
                      key={player}
                      className="px-3 py-1 rounded-full bg-[#F5C451]/10 border border-[#F5C451]/30 text-xs text-[#F5C451]"
                    >
                      {player}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Previous Winners */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 mb-8">
            <div className="flex items-center gap-2 text-[#F5C451] mb-5">
              <Trophy className="w-5 h-5" />
              <h2 className="font-display text-xl font-bold text-white">
                Previous Winners & Finals
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-mono uppercase text-slate-400">
                    <th className="py-3 px-4">Year</th>
                    <th className="py-3 px-4">Champion</th>
                    <th className="py-3 px-4">Runner-Up</th>
                    <th className="py-3 px-4">Host</th>
                    <th className="py-3 px-4">Final Match Info</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {selected.previousWinners.map((w) => (
                    <tr key={`${w.year}-${w.champion}`} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 px-4 font-mono font-bold text-[#F5C451]">
                        {w.year}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#00FF87]">
                        {w.champion}
                      </td>
                      <td className="py-3.5 px-4 text-slate-200">{w.runnerUp}</td>
                      <td className="py-3.5 px-4 text-slate-400">{w.host}</td>
                      <td className="py-3.5 px-4 text-slate-300">{w.finalInfo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Championship Records & Famous Matches */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#F5C451] mb-4">
                <Award className="w-5 h-5" />
                <h2 className="font-display text-xl font-bold text-white">
                  Championship Records
                </h2>
              </div>
              <div className="space-y-3">
                {selected.championshipRecords.map((rec, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-4 text-sm text-slate-200"
                  >
                    {rec}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#00FF87] mb-4">
                <Flame className="w-5 h-5" />
                <h2 className="font-display text-xl font-bold text-white">
                  Famous Matches
                </h2>
              </div>
              <div className="space-y-3">
                {selected.famousMatches.map((match, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-[#00FF87]/[0.04] border border-[#00FF87]/20 p-4 text-sm text-slate-200"
                  >
                    {match}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  const comparisonRows = [
    { label: 'Category', a: compareA.categoryGroup, b: compareB.categoryGroup },
    { label: 'Tier', a: compareA.tier, b: compareB.tier },
    { label: 'Format', a: compareA.format, b: compareB.format },
    { label: 'Founded', a: compareA.founded, b: compareB.founded },
    { label: 'Frequency', a: compareA.frequency, b: compareB.frequency },
    { label: 'Current Champions', a: compareA.currentChampions, b: compareB.currentChampions },
    { label: 'Most Successful', a: compareA.mostSuccessful, b: compareB.mostSuccessful },
    { label: 'Rules Overview', a: compareA.rulesSummary, b: compareB.rulesSummary },
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="Tournaments & World Cups Hub"
          title="Every Championship. Every Trophy. Every Era."
          description="Explore ICC World Cups, continental rivalries, women’s global championships, and the world’s premier T20 & 100-ball franchise leagues."
          accent="gold"
        />

        {/* Quick Telemetry Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#F5C451]/15 border border-[#F5C451]/30 flex items-center justify-center text-[#F5C451]">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display text-2xl font-black text-white">
                {TOURNAMENTS.length}
              </div>
              <div className="text-xs font-mono text-slate-400">Total Tournaments</div>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#00FF87]/15 border border-[#00FF87]/30 flex items-center justify-center text-[#00FF87]">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display text-2xl font-black text-white">
                {TOURNAMENTS.filter((t) => t.categoryGroup === 'International').length}
              </div>
              <div className="text-xs font-mono text-slate-400">International & WC</div>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5 text-[#F5C451]" />
            </div>
            <div>
              <div className="font-display text-2xl font-black text-white">
                {TOURNAMENTS.filter((t) => t.categoryGroup === 'Franchise').length}
              </div>
              <div className="text-xs font-mono text-slate-400">Franchise Leagues</div>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#00FF87]/15 border border-[#00FF87]/30 flex items-center justify-center text-[#00FF87]">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display text-2xl font-black text-white">1973–2024</div>
              <div className="text-xs font-mono text-slate-400">Championship Era</div>
            </div>
          </div>
        </div>

        {/* Interactive Explorer Controls */}
        <div className="glass-card rounded-2xl p-5 mb-12 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tournaments (World Cup, IPL, BBL, PSL, SA20, The Hundred...)"
                className="w-full rounded-xl bg-[#04070D] border border-white/15 pl-11 pr-4 py-2.5 text-sm text-white placeholder-slate-400 focus:border-[#00FF87] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              {(['All', 'International', 'Franchise'] as CategoryFilter[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`flex-1 px-3 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                    categoryFilter === cat
                      ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                      : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
            <span className="text-xs font-mono text-slate-400 mr-1">Format:</span>
            {(['All', 'Test', 'ODI', 'T20', '100-Ball'] as FormatFilter[]).map((fmt) => (
              <button
                key={fmt}
                onClick={() => setFormatFilter(fmt)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                  formatFilter === fmt
                    ? 'bg-[#F5C451]/15 border-[#F5C451] text-[#F5C451]'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-slate-400 mb-16">
            No tournaments match "{search}" with the selected filters. Try resetting to All.
          </div>
        ) : (
          <>
            {/* International Tournaments Section */}
            {intlList.length > 0 && (
              <section className="mb-16">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-[#00FF87]" />
                    <h2 className="font-display text-2xl font-bold text-white">
                      International Tournaments & World Cups
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    {intlList.length} competitions
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {intlList.map((t, idx) => (
                    <TournamentCard key={t.slug} tournament={t} index={idx} />
                  ))}
                </div>
              </section>
            )}

            {/* Franchise & Domestic Leagues Section */}
            {franchiseList.length > 0 && (
              <section className="mb-16">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-5 h-5 text-[#F5C451]" />
                    <h2 className="font-display text-2xl font-bold text-white">
                      Domestic & Franchise T20 / 100-Ball Leagues
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    {franchiseList.length} leagues
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {franchiseList.map((t, idx) => (
                    <TournamentCard key={t.slug} tournament={t} index={idx} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* Interactive Tournament Comparison */}
        <section className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00FF87]/25 mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Scale className="w-6 h-6 text-[#00FF87]" />
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Compare Two Tournaments
              </h2>
              <p className="text-xs text-slate-400">
                Compare formats, rules, founding years, and reigning champions side by side
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-mono uppercase text-[#00FF87] mb-1.5">
                Tournament A
              </label>
              <select
                value={compareASlug}
                onChange={(e) => setCompareASlug(e.target.value)}
                className="w-full rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white focus:border-[#00FF87] focus:outline-none"
              >
                {TOURNAMENTS.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-[#F5C451] mb-1.5">
                Tournament B
              </label>
              <select
                value={compareBSlug}
                onChange={(e) => setCompareBSlug(e.target.value)}
                className="w-full rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white focus:border-[#F5C451] focus:outline-none"
              >
                {TOURNAMENTS.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono uppercase">
                  <th className="py-3 px-4 text-slate-400">Attribute</th>
                  <th className="py-3 px-4 text-[#00FF87]">{compareA.shortName}</th>
                  <th className="py-3 px-4 text-[#F5C451]">{compareB.shortName}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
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
        </section>

        {/* Winners Gallery Visual Timeline */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#F5C451] mb-2">
                <Trophy className="w-4 h-4" />
                <span>Winners Gallery</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-white">
                Recent Champions Timeline
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Historical final results curated from verified ICC and league championship records.
              </p>
            </div>

            <div className="flex gap-2">
              {(['All', 'International', 'Franchise'] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => setGalleryFilter(g)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono uppercase border transition-all ${
                    galleryFilter === g
                      ? 'bg-[#F5C451]/15 border-[#F5C451] text-[#F5C451]'
                      : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {winnersTimeline.map((entry, idx) => (
              <motion.div
                key={`${entry.slug}-${entry.year}-${idx}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
              >
                <Link
                  to={`/tournaments/${entry.slug}`}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-full bg-[#F5C451]/15 border border-[#F5C451]/35 font-mono text-xs font-bold text-[#F5C451]">
                        {entry.year}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {entry.tournamentName}
                      </span>
                    </div>

                    <div className="font-display text-xl font-bold text-[#00FF87]">
                      {entry.champion}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Runner-up: <span className="text-slate-200">{entry.runnerUp}</span>
                    </p>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      {entry.finalInfo}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#F5C451]" />
                      {entry.host}
                    </span>
                    <span className="text-[#00FF87]">Details →</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
