import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Disc, ArrowRight } from 'lucide-react';
import { CricketFormat } from '../types/cricket';

interface FormatCardProps {
  format: CricketFormat;
  index?: number;
}

export function FormatCard({ format, index = 0 }: FormatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
    >
      <Link
        to={`/formats/${format.slug}`}
        className="group glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between h-full hover:-translate-y-1 transition-all duration-300"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 font-mono text-xs font-semibold text-[#00FF87]">
              {format.shortName}
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              {format.category}
            </span>
          </div>

          <h3 className="font-display text-xl font-bold text-white group-hover:text-[#00FF87] transition-colors">
            {format.name}
          </h3>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            {format.summary}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl bg-white/[0.03] border border-white/5 px-3 py-2">
              <div className="flex items-center gap-1.5 text-slate-400 mb-0.5">
                <Disc className="w-3.5 h-3.5 text-[#00FF87]" />
                <span>Overs</span>
              </div>
              <span className="font-mono font-medium text-slate-200">{format.overs}</span>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/5 px-3 py-2">
              <div className="flex items-center gap-1.5 text-slate-400 mb-0.5">
                <Clock className="w-3.5 h-3.5 text-[#F5C451]" />
                <span>Duration</span>
              </div>
              <span className="font-mono font-medium text-slate-200">{format.duration}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-medium text-slate-300 group-hover:text-[#00FF87]">
          <span>Explore Format Rules</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </Link>
    </motion.div>
  );
}
