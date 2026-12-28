import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Calendar, ArrowUpRight } from 'lucide-react';
import { Tournament } from '../types/cricket';

interface TournamentCardProps {
  tournament: Tournament;
  index?: number;
}

export function TournamentCard({ tournament, index = 0 }: TournamentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
    >
      <Link
        to={`/tournaments/${tournament.slug}`}
        className="group glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between h-full hover:-translate-y-1 transition-all duration-300"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#F5C451]/10 border border-[#F5C451]/30 flex items-center justify-center text-[#F5C451]">
              <Trophy className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-slate-300">
              {tournament.tier}
            </span>
          </div>

          <h3 className="font-display text-lg font-bold text-white group-hover:text-[#00FF87] transition-colors">
            {tournament.name}
          </h3>
          <p className="mt-1 text-xs font-mono text-[#00FF87]/90">
            {tournament.format} • Est. {tournament.founded}
          </p>
          <p className="mt-2.5 text-sm text-slate-400 leading-relaxed line-clamp-3">
            {tournament.description}
          </p>
          <div className="mt-3 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-[11px] text-slate-300 flex items-center justify-between gap-2">
            <span className="font-mono uppercase text-slate-500">Champion</span>
            <span className="font-medium text-[#F5C451] truncate">
              {tournament.currentChampions}
            </span>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <Calendar className="w-3.5 h-3.5 text-[#F5C451]" />
            <span>{tournament.frequency}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-slate-300 group-hover:text-[#00FF87] font-medium">
            <span>Explore</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
