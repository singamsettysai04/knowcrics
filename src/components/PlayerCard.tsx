import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award } from 'lucide-react';
import { PlayerProfile } from '../types/cricket';

interface PlayerCardProps {
  player: PlayerProfile;
  index?: number;
}

export function PlayerCard({ player, index = 0 }: PlayerCardProps) {
  const initials = player.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.35) }}
    >
      <Link
        to={`/players/${player.slug}`}
        className="group glass-card rounded-2xl overflow-hidden flex flex-col justify-between h-full transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5C451]/45 hover:shadow-glow-gold"
      >
        {/* Top Visual Banner / Collectible Portrait Placeholder */}
        <div className="relative h-44 bg-gradient-to-br from-[#0F1726] via-[#0B111A] to-[#04070D] p-5 flex flex-col justify-between overflow-hidden border-b border-white/10">
          <div
            className="absolute -right-6 -top-8 w-36 h-36 rounded-full blur-2xl opacity-25 transition-opacity group-hover:opacity-45"
            style={{ backgroundColor: player.accentColor }}
          />
          <div className="absolute right-4 bottom-1 font-display text-7xl font-black text-white/[0.04] select-none">
            #{player.jerseyNumber}
          </div>

          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-slate-200">
              <span>{player.flag}</span>
              <span>{player.countryCode}</span>
            </span>
            <span className="text-[11px] font-mono text-slate-400">{player.era}</span>
          </div>

          <div className="relative flex items-end gap-3.5">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center font-display text-xl font-black text-white border border-white/20 shadow-lg shrink-0"
              style={{
                background: `linear-gradient(135deg, ${player.accentColor}44, #0B111A)`,
              }}
            >
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#F5C451] truncate">
                {player.nickname}
              </p>
              <h3 className="font-display text-lg font-bold text-white truncate group-hover:text-[#F5C451] transition-colors">
                {player.name}
              </h3>
              <p className="text-xs text-slate-400 truncate">{player.role}</p>
            </div>
          </div>
        </div>

        {/* Key Stats */}
        <div className="p-5 flex flex-col justify-between flex-1">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-white/[0.03] border border-white/5 py-2.5 px-1">
              <div className="font-display text-base font-bold text-white">
                {player.stats.matches}
              </div>
              <div className="text-[10px] font-mono uppercase text-slate-400">Matches</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/5 py-2.5 px-1">
              <div className="font-display text-base font-bold text-[#00FF87]">
                {player.stats.runs
                  ? player.stats.runs.toLocaleString()
                  : player.stats.wickets?.toLocaleString()}
              </div>
              <div className="text-[10px] font-mono uppercase text-slate-400">
                {player.stats.runs ? 'Runs' : 'Wickets'}
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/5 py-2.5 px-1">
              <div className="font-display text-base font-bold text-[#F5C451]">
                {player.stats.centuries !== undefined
                  ? player.stats.centuries
                  : player.stats.bestFigure}
              </div>
              <div className="text-[10px] font-mono uppercase text-slate-400">
                {player.stats.centuries !== undefined ? '100s' : 'Best'}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 group-hover:text-white">
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#F5C451]" />
              <span>View Legend Profile</span>
            </span>
            <ArrowUpRight className="w-4 h-4 group-hover:text-[#F5C451] transition-colors" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
