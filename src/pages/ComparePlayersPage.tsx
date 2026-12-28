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
} from 'recharts';
import { Scale, Search, Award, Trophy } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { LEGENDARY_PLAYERS } from '../data/players';

export function ComparePlayersPage() {
  const [searchA, setSearchA] = useState('');
  const [searchB, setSearchB] = useState('');
  const [slugA, setSlugA] = useState('sachin-tendulkar');
  const [slugB, setSlugB] = useState('virat-kohli');

  const optionsA = useMemo(() => {
    const q = searchA.trim().toLowerCase();
    return LEGENDARY_PLAYERS.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.country.toLowerCase().includes(q)
    );
  }, [searchA]);

  const optionsB = useMemo(() => {
    const q = searchB.trim().toLowerCase();
    return LEGENDARY_PLAYERS.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.country.toLowerCase().includes(q)
    );
  }, [searchB]);

  const playerA = LEGENDARY_PLAYERS.find((p) => p.slug === slugA) || LEGENDARY_PLAYERS[0];
  const playerB = LEGENDARY_PLAYERS.find((p) => p.slug === slugB) || LEGENDARY_PLAYERS[1];

  const runsByFormat = ['Test', 'ODI', 'T20I'].map((fmt) => ({
    format: fmt,
    [playerA.name]: playerA.formatBreakdown.find((f) => f.format === fmt)?.runs ?? 0,
    [playerB.name]: playerB.formatBreakdown.find((f) => f.format === fmt)?.runs ?? 0,
  }));

  const wicketsByFormat = ['Test', 'ODI', 'T20I'].map((fmt) => ({
    format: fmt,
    [playerA.name]: playerA.formatBreakdown.find((f) => f.format === fmt)?.wickets ?? 0,
    [playerB.name]: playerB.formatBreakdown.find((f) => f.format === fmt)?.wickets ?? 0,
  }));

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="Player Comparison Studio"
          title="Head-to-Head Legend Analytics"
          description="Search and compare two cricket legends across batting, bowling, achievements, and Test / ODI / T20I performance."
        />

        {/* Search & Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="glass-card rounded-2xl p-5 border border-[#00FF87]/35 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-[#00FF87]">Player A</span>
              <Link to={`/players/${playerA.slug}`} className="text-xs text-slate-400 hover:text-[#00FF87]">
                Full Profile →
              </Link>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchA}
                onChange={(e) => setSearchA(e.target.value)}
                placeholder="Search Player A..."
                className="w-full rounded-xl bg-[#04070D] border border-white/15 pl-10 pr-4 py-2 text-xs text-white focus:border-[#00FF87] focus:outline-none"
              />
            </div>
            <select
              value={slugA}
              onChange={(e) => setSlugA(e.target.value)}
              className="w-full rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white focus:border-[#00FF87] focus:outline-none"
            >
              {optionsA.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.countryCode} • {p.role})
                </option>
              ))}
            </select>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-[#F5C451]/35 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-[#F5C451]">Player B</span>
              <Link to={`/players/${playerB.slug}`} className="text-xs text-slate-400 hover:text-[#F5C451]">
                Full Profile →
              </Link>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchB}
                onChange={(e) => setSearchB(e.target.value)}
                placeholder="Search Player B..."
                className="w-full rounded-xl bg-[#04070D] border border-white/15 pl-10 pr-4 py-2 text-xs text-white focus:border-[#F5C451] focus:outline-none"
              />
            </div>
            <select
              value={slugB}
              onChange={(e) => setSlugB(e.target.value)}
              className="w-full rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white focus:border-[#F5C451] focus:outline-none"
            >
              {optionsB.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.countryCode} • {p.role})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Career Summary Table */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 mb-8">
          <div className="flex items-center gap-2.5 mb-5">
            <Scale className="w-5 h-5 text-[#00FF87]" />
            <h2 className="font-display text-xl font-bold text-white">
              Batting & Bowling Career Comparison
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono uppercase">
                  <th className="py-3 px-4 text-slate-400">Stat</th>
                  <th className="py-3 px-4 text-[#00FF87]">{playerA.name}</th>
                  <th className="py-3 px-4 text-[#F5C451]">{playerB.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr>
                  <td className="py-3 px-4 text-slate-400">Era / Role</td>
                  <td className="py-3 px-4 text-slate-200">{playerA.era} • {playerA.role}</td>
                  <td className="py-3 px-4 text-slate-200">{playerB.era} • {playerB.role}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400">International Matches</td>
                  <td className="py-3 px-4 font-bold text-white">{playerA.stats.matches}</td>
                  <td className="py-3 px-4 font-bold text-white">{playerB.stats.matches}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400">Total Runs</td>
                  <td className="py-3 px-4 font-mono font-bold text-[#00FF87]">
                    {(playerA.stats.runs ?? 0).toLocaleString()}
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-[#F5C451]">
                    {(playerB.stats.runs ?? 0).toLocaleString()}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400">Total Wickets</td>
                  <td className="py-3 px-4 font-mono font-bold text-white">
                    {(playerA.stats.wickets ?? 0).toLocaleString()}
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-white">
                    {(playerB.stats.wickets ?? 0).toLocaleString()}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400">Average</td>
                  <td className="py-3 px-4 font-mono text-white">{playerA.stats.average}</td>
                  <td className="py-3 px-4 font-mono text-white">{playerB.stats.average}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400">Centuries / Half-Centuries</td>
                  <td className="py-3 px-4 text-slate-200">
                    {playerA.stats.centuries ?? 0} / {playerA.stats.halfCenturies ?? 0}
                  </td>
                  <td className="py-3 px-4 text-slate-200">
                    {playerB.stats.centuries ?? 0} / {playerB.stats.halfCenturies ?? 0}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Interactive Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-white mb-4">
              Runs by Format (Test / ODI / T20I)
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={runsByFormat}>
                  <XAxis dataKey="format" stroke="#94A3B8" fontSize={12} />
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

          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-white mb-4">
              Wickets by Format (Test / ODI / T20I)
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={wicketsByFormat}>
                  <XAxis dataKey="format" stroke="#94A3B8" fontSize={12} />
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

        {/* Career Achievements Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00FF87]/25">
            <div className="flex items-center gap-2 text-[#00FF87] mb-4">
              <Trophy className="w-5 h-5" />
              <h3 className="font-display text-lg font-bold text-white">
                {playerA.name} — Key Achievements
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {(playerA.majorAchievements || playerA.iconicMoments).map((a, i) => (
                <li key={i} className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#F5C451]/25">
            <div className="flex items-center gap-2 text-[#F5C451] mb-4">
              <Award className="w-5 h-5" />
              <h3 className="font-display text-lg font-bold text-white">
                {playerB.name} — Key Achievements
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {(playerB.majorAchievements || playerB.iconicMoments).map((a, i) => (
                <li key={i} className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
