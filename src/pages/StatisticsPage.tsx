import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from 'recharts';
import { BarChart3, Award, TrendingUp, Users, Search, Scale, ArrowUpDown } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { StatCard } from '../components/StatCard';
import { LEGENDARY_PLAYERS } from '../data/players';
import { CRICKET_FORMATS } from '../data/formats';

type PlayerSortField = 'runs' | 'wickets' | 'matches' | 'centuries' | 'average';

export function StatisticsPage() {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<PlayerSortField>('runs');
  const [playerASlug, setPlayerASlug] = useState('sachin-tendulkar');
  const [playerBSlug, setPlayerBSlug] = useState('virat-kohli');

  const topRunScorers = LEGENDARY_PLAYERS.filter((p) => (p.stats.runs ?? 0) > 15000).map((p) => ({
    name: p.name.split(' ').slice(-1)[0],
    runs: p.stats.runs ?? 0,
  }));

  const formatRadar = CRICKET_FORMATS.slice(0, 5).map((f) => ({
    format: f.shortName,
    Pace: f.paceRating,
    Strategy: f.strategyRating,
  }));

  const sortedPlayers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LEGENDARY_PLAYERS.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q)
    ).sort((a, b) => {
      if (sortField === 'matches') return b.stats.matches - a.stats.matches;
      if (sortField === 'runs') return (b.stats.runs ?? 0) - (a.stats.runs ?? 0);
      if (sortField === 'wickets') return (b.stats.wickets ?? 0) - (a.stats.wickets ?? 0);
      if (sortField === 'centuries') return (b.stats.centuries ?? 0) - (a.stats.centuries ?? 0);
      return parseFloat(b.stats.average) - parseFloat(a.stats.average);
    });
  }, [search, sortField]);

  const playerA = LEGENDARY_PLAYERS.find((p) => p.slug === playerASlug) || LEGENDARY_PLAYERS[0];
  const playerB = LEGENDARY_PLAYERS.find((p) => p.slug === playerBSlug) || LEGENDARY_PLAYERS[1];

  const compareChartData = [
    {
      metric: 'Matches',
      [playerA.name]: playerA.stats.matches,
      [playerB.name]: playerB.stats.matches,
    },
    {
      metric: 'Centuries',
      [playerA.name]: playerA.stats.centuries ?? 0,
      [playerB.name]: playerB.stats.centuries ?? 0,
    },
    {
      metric: 'Half-Centuries',
      [playerA.name]: playerA.stats.halfCenturies ?? 0,
      [playerB.name]: playerB.stats.halfCenturies ?? 0,
    },
    {
      metric: 'Wickets',
      [playerA.name]: playerA.stats.wickets ?? 0,
      [playerB.name]: playerB.stats.wickets ?? 0,
    },
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="Cricket Statistics Dashboard"
          title="The Numbers Behind the Game"
          description="Explore international benchmarks across runs, wickets, team totals, centuries, boundaries, and side-by-side player comparisons."
        />

        {/* 8 Core Dashboard Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <StatCard
            label="Most International Runs"
            value="34,357"
            sublabel="Sachin Tendulkar (IND)"
            icon={<TrendingUp className="w-5 h-5" />}
            accent="green"
          />
          <StatCard
            label="Most International Wickets"
            value="1,347"
            sublabel="Muttiah Muralitharan (SL)"
            icon={<Award className="w-5 h-5" />}
            accent="gold"
          />
          <StatCard
            label="Highest Individual Scores"
            value="400* / 264"
            sublabel="Test: B. Lara • ODI: R. Sharma"
            icon={<BarChart3 className="w-5 h-5" />}
            accent="silver"
          />
          <StatCard
            label="Best Bowling Figures"
            value="10/53 • 8/19"
            sublabel="Test: J. Laker • ODI: C. Vaas"
            icon={<Users className="w-5 h-5" />}
            accent="green"
          />
          <StatCard
            label="Highest Team Totals"
            value="952/6d • 498/4"
            sublabel="Test: Sri Lanka • ODI: England"
            accent="gold"
          />
          <StatCard
            label="Lowest Team Totals"
            value="26 • 35"
            sublabel="Test: NZ (1955) • ODI: ZIM / USA"
            accent="silver"
          />
          <StatCard
            label="Most 100s & 50s (Int.)"
            value="100 / 164"
            sublabel="Sachin Tendulkar (264 scores of 50+)"
            accent="green"
          />
          <StatCard
            label="Most Int. Sixes / Fours"
            value="620+ / 4,076"
            sublabel="Sixes: R. Sharma • Fours: S. Tendulkar"
            accent="gold"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white mb-1">
              Legendary Run-Scorers Comparison
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Total international runs among featured KnowCrics batting legends
            </p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topRunScorers}>
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B111A',
                      borderColor: 'rgba(255,255,255,0.12)',
                      borderRadius: '12px',
                      color: '#F8FAFC',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="runs" name="International Runs" fill="#00FF87" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white mb-1">
              Format DNA: Pace vs. Strategy
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              How scoring tempo and tactical depth balance across major formats
            </p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={formatRadar}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="format" stroke="#CBD5E1" fontSize={12} />
                  <Radar name="Pace" dataKey="Pace" stroke="#00FF87" fill="#00FF87" fillOpacity={0.28} />
                  <Radar name="Strategy" dataKey="Strategy" stroke="#F5C451" fill="#F5C451" fillOpacity={0.22} />
                  <Legend />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B111A',
                      borderColor: 'rgba(255,255,255,0.12)',
                      borderRadius: '12px',
                      color: '#F8FAFC',
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Compare Two Players Side-by-Side */}
        <div id="compare" className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00FF87]/25 mb-14">
          <div className="flex items-center gap-3 mb-6">
            <Scale className="w-6 h-6 text-[#00FF87]" />
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Compare Two Players Side by Side
              </h2>
              <p className="text-xs text-slate-400">
                Select any two KnowCrics legends to compare career milestones and impact
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div>
              <label className="block text-xs font-mono uppercase text-[#00FF87] mb-1.5">
                Player A
              </label>
              <select
                value={playerASlug}
                onChange={(e) => setPlayerASlug(e.target.value)}
                className="w-full rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white focus:border-[#00FF87] focus:outline-none"
              >
                {LEGENDARY_PLAYERS.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name} ({p.countryCode})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-[#F5C451] mb-1.5">
                Player B
              </label>
              <select
                value={playerBSlug}
                onChange={(e) => setPlayerBSlug(e.target.value)}
                className="w-full rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white focus:border-[#F5C451] focus:outline-none"
              >
                {LEGENDARY_PLAYERS.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name} ({p.countryCode})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-mono uppercase">
                    <th className="py-3 px-3 text-slate-400">Metric</th>
                    <th className="py-3 px-3 text-[#00FF87]">{playerA.name}</th>
                    <th className="py-3 px-3 text-[#F5C451]">{playerB.name}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-3 px-3 text-slate-400">Matches</td>
                    <td className="py-3 px-3 font-bold text-white">{playerA.stats.matches}</td>
                    <td className="py-3 px-3 font-bold text-white">{playerB.stats.matches}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 text-slate-400">Total Runs</td>
                    <td className="py-3 px-3 font-bold text-[#00FF87]">
                      {(playerA.stats.runs ?? 0).toLocaleString()}
                    </td>
                    <td className="py-3 px-3 font-bold text-[#F5C451]">
                      {(playerB.stats.runs ?? 0).toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 text-slate-400">Total Wickets</td>
                    <td className="py-3 px-3 font-bold text-white">
                      {(playerA.stats.wickets ?? 0).toLocaleString()}
                    </td>
                    <td className="py-3 px-3 font-bold text-white">
                      {(playerB.stats.wickets ?? 0).toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 text-slate-400">Average</td>
                    <td className="py-3 px-3 font-bold text-white">{playerA.stats.average}</td>
                    <td className="py-3 px-3 font-bold text-white">{playerB.stats.average}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 text-slate-400">100s / 50s</td>
                    <td className="py-3 px-3 text-slate-200">
                      {playerA.stats.centuries ?? 0} / {playerA.stats.halfCenturies ?? 0}
                    </td>
                    <td className="py-3 px-3 text-slate-200">
                      {playerB.stats.centuries ?? 0} / {playerB.stats.halfCenturies ?? 0}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={compareChartData}>
                  <XAxis dataKey="metric" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B111A',
                      borderColor: 'rgba(255,255,255,0.12)',
                      borderRadius: '12px',
                      color: '#F8FAFC',
                    }}
                  />
                  <Legend />
                  <Bar dataKey={playerA.name} fill="#00FF87" radius={[6, 6, 0, 0]} />
                  <Bar dataKey={playerB.name} fill="#F5C451" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Searchable & Sortable Player Statistics Table */}
        <div className="glass-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Sortable Player Statistics Leaderboard
              </h2>
              <p className="text-xs text-slate-400">
                Curated historical benchmarks for featured KnowCrics legends
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter player..."
                  className="rounded-xl bg-[#04070D] border border-white/15 pl-10 pr-4 py-2 text-xs text-white focus:border-[#00FF87] focus:outline-none"
                />
              </div>

              <div className="relative flex items-center">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#F5C451] absolute left-3 pointer-events-none" />
                <select
                  value={sortField}
                  onChange={(e) => setSortField(e.target.value as PlayerSortField)}
                  className="rounded-xl bg-[#04070D] border border-white/15 pl-9 pr-4 py-2 text-xs text-white focus:border-[#F5C451] focus:outline-none"
                >
                  <option value="runs">Sort: Runs</option>
                  <option value="wickets">Sort: Wickets</option>
                  <option value="centuries">Sort: Centuries</option>
                  <option value="matches">Sort: Matches</option>
                  <option value="average">Sort: Average</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono uppercase text-slate-400">
                  <th className="py-3 px-4">Player</th>
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Matches</th>
                  <th className="py-3 px-4">Runs</th>
                  <th className="py-3 px-4">Wickets</th>
                  <th className="py-3 px-4">100s</th>
                  <th className="py-3 px-4">Avg</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {sortedPlayers.map((p) => (
                  <tr key={p.slug} className="hover:bg-white/[0.03]">
                    <td className="py-3.5 px-4 font-medium">
                      <Link
                        to={`/players/${p.slug}`}
                        className="text-white hover:text-[#00FF87] transition-colors"
                      >
                        {p.name}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {p.flag} {p.countryCode}
                    </td>
                    <td className="py-3.5 px-4 text-slate-200">{p.stats.matches}</td>
                    <td className="py-3.5 px-4 font-mono text-[#00FF87]">
                      {p.stats.runs ? p.stats.runs.toLocaleString() : '—'}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[#F5C451]">
                      {p.stats.wickets ? p.stats.wickets.toLocaleString() : '—'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-200">{p.stats.centuries ?? '—'}</td>
                    <td className="py-3.5 px-4 font-mono text-slate-200">{p.stats.average}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
