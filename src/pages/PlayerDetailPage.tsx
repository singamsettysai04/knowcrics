import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, Clock, Star, Trophy } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { PageTransition } from '../components/PageTransition';
import { StatCard } from '../components/StatCard';
import { LEGENDARY_PLAYERS } from '../data/players';

export function PlayerDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const player = LEGENDARY_PLAYERS.find((p) => p.slug === slug);

  if (!player) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-bold text-white">Player Not Found</h1>
          <Link
            to="/players"
            className="inline-flex items-center gap-2 mt-6 text-[#00FF87] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Legends</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const isPrimaryBowler = !player.stats.runs && !!player.stats.wickets;

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link
          to="/players"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#F5C451] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Hall of Legends</span>
        </Link>

        {/* Hero Banner */}
        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#F5C451]/30 relative overflow-hidden mb-8">
          <div
            className="absolute -right-12 -top-12 w-64 h-64 rounded-full blur-3xl opacity-20"
            style={{ backgroundColor: player.accentColor }}
          />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-[#F5C451] mb-2">
                <span>{player.flag}</span>
                <span>{player.country}</span>
                <span>•</span>
                <span>{player.era}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
                {player.name}
              </h1>
              <p className="text-lg text-[#00FF87] font-medium mt-1">
                “{player.nickname}” — {player.role}
              </p>
              <p className="mt-4 text-slate-300 max-w-2xl leading-relaxed">
                {player.bio}
              </p>
            </div>

            <div className="shrink-0 glass-card rounded-2xl px-6 py-4 text-center border border-white/15">
              <div className="text-xs font-mono uppercase text-slate-400">Jersey</div>
              <div className="font-display text-5xl font-black text-[#F5C451]">
                #{player.jerseyNumber}
              </div>
            </div>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="International Matches" value={player.stats.matches} accent="silver" />
          {player.stats.runs !== undefined && (
            <StatCard
              label="Total Runs"
              value={player.stats.runs.toLocaleString()}
              accent="green"
            />
          )}
          {player.stats.wickets !== undefined && (
            <StatCard
              label="Total Wickets"
              value={player.stats.wickets.toLocaleString()}
              accent="green"
            />
          )}
          <StatCard
            label={isPrimaryBowler ? 'Bowling Average' : 'Career Average'}
            value={player.stats.average}
            accent="gold"
          />
          <StatCard
            label={player.stats.centuries !== undefined ? '100s / 50s' : 'Best Figures'}
            value={
              player.stats.centuries !== undefined
                ? `${player.stats.centuries} / ${player.stats.halfCenturies ?? '—'}`
                : player.stats.bestFigure || '-'
            }
            accent="gold"
          />
        </div>

        {/* Format-by-Format Statistics Table */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 mb-8">
          <h2 className="font-display text-xl font-bold text-white mb-4">
            Test, ODI & T20I Statistics Breakdown
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono uppercase text-slate-400">
                  <th className="py-3 px-4">Format</th>
                  <th className="py-3 px-4">Matches</th>
                  <th className="py-3 px-4">Runs</th>
                  <th className="py-3 px-4">Wickets</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {player.formatBreakdown.map((row) => (
                  <tr key={row.format} className="hover:bg-white/[0.02]">
                    <td className="py-3 px-4 font-mono font-bold text-[#00FF87]">{row.format}</td>
                    <td className="py-3 px-4 text-white">{row.matches}</td>
                    <td className="py-3 px-4 text-slate-200">{row.runs.toLocaleString()}</td>
                    <td className="py-3 px-4 text-[#F5C451]">{row.wickets.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chart + Iconic Moments */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white mb-1">
              Career Breakdown by Format
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              {isPrimaryBowler ? 'Wickets' : 'Runs'} across Test, ODI, and T20I cricket
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={player.formatBreakdown}>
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
                  <Bar
                    dataKey={isPrimaryBowler ? 'wickets' : 'runs'}
                    name={isPrimaryBowler ? 'Wickets' : 'Runs'}
                    fill={isPrimaryBowler ? '#00FF87' : '#F5C451'}
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[#F5C451] mb-4">
              <Award className="w-5 h-5" />
              <h2 className="font-display text-xl font-bold text-white">
                Records & Major Achievements
              </h2>
            </div>
            <div className="space-y-3">
              {(player.recordsHeld || player.iconicMoments).map((rec, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 flex items-start gap-3"
                >
                  <Star className="w-4 h-4 text-[#00FF87] shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-200">{rec}</p>
                </div>
              ))}
              {player.majorAchievements?.map((ach, idx) => (
                <div
                  key={`ach-${idx}`}
                  className="rounded-xl bg-[#F5C451]/10 border border-[#F5C451]/25 p-3.5 flex items-start gap-3"
                >
                  <Trophy className="w-4 h-4 text-[#F5C451] shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-200">{ach}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Career Timeline */}
        {player.careerTimeline && (
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[#00FF87] mb-6">
              <Clock className="w-5 h-5" />
              <h2 className="font-display text-xl font-bold text-white">Career Timeline</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {player.careerTimeline.map((m) => (
                <div
                  key={m.year}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-4"
                >
                  <span className="font-mono text-xs font-bold text-[#F5C451]">{m.year}</span>
                  <h3 className="font-display text-sm font-bold text-white mt-1">{m.title}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
