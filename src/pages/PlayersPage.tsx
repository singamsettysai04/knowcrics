import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Scale, ArrowUpDown } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { PlayerCard } from '../components/PlayerCard';
import { LEGENDARY_PLAYERS } from '../data/players';

type SortKey = 'matches' | 'runs' | 'wickets' | 'centuries' | 'name';

export function PlayersPage() {
  const [search, setSearch] = useState('');
  const [countryFilter, setCountryFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortKey>('runs');

  const countries = useMemo(
    () => ['All', ...Array.from(new Set(LEGENDARY_PLAYERS.map((p) => p.country)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LEGENDARY_PLAYERS.filter(
      (p) =>
        (countryFilter === 'All' || p.country === countryFilter) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.nickname.toLowerCase().includes(q) ||
          p.role.toLowerCase().includes(q))
    ).sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'matches') return b.stats.matches - a.stats.matches;
      if (sortBy === 'runs') return (b.stats.runs ?? 0) - (a.stats.runs ?? 0);
      if (sortBy === 'wickets') return (b.stats.wickets ?? 0) - (a.stats.wickets ?? 0);
      return (b.stats.centuries ?? 0) - (a.stats.centuries ?? 0);
    });
  }, [search, countryFilter, sortBy]);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Hall of Legends"
            title="Legendary Cricketers"
            description="Search, filter, and sort cricket’s greatest icons—or jump to side-by-side player comparison."
            accent="gold"
          />
          <Link
            to="/statistics#compare"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00FF87]/15 border border-[#00FF87]/40 text-xs font-mono uppercase tracking-wider text-[#00FF87] hover:bg-[#00FF87]/25 transition-colors mb-12 shrink-0"
          >
            <Scale className="w-4 h-4" />
            <span>Compare Two Players</span>
          </Link>
        </div>

        {/* Search & Sort Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search players by name, nickname, or role..."
              className="w-full rounded-xl bg-[#0B111A] border border-white/15 pl-11 pr-4 py-3 text-sm text-white placeholder-slate-400 focus:border-[#00FF87] focus:outline-none"
            />
          </div>

          <div className="relative flex items-center">
            <ArrowUpDown className="w-4 h-4 text-[#F5C451] absolute left-4 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="w-full rounded-xl bg-[#0B111A] border border-white/15 pl-11 pr-4 py-3 text-sm text-white focus:border-[#F5C451] focus:outline-none"
            >
              <option value="runs">Sort by Career Runs</option>
              <option value="wickets">Sort by Career Wickets</option>
              <option value="centuries">Sort by Centuries</option>
              <option value="matches">Sort by Matches</option>
              <option value="name">Sort Alphabetically</option>
            </select>
          </div>
        </div>

        {/* Country Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {countries.map((c) => (
            <button
              key={c}
              onClick={() => setCountryFilter(c)}
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                countryFilter === c
                  ? 'bg-[#F5C451]/15 border-[#F5C451] text-[#F5C451]'
                  : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-slate-400">
            No players found matching "{search}". Clear the search or select "All" countries.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {filtered.map((player, idx) => (
              <PlayerCard key={player.slug} player={player} index={idx} />
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
