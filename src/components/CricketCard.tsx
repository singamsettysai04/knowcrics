import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface CricketCardProps {
  to: string;
  title: string;
  subtitle?: string;
  description: string;
  icon?: ReactNode;
  badge?: string;
  accent?: 'green' | 'gold' | 'silver';
  index?: number;
}

export function CricketCard({
  to,
  title,
  subtitle,
  description,
  icon,
  badge,
  accent = 'green',
  index = 0,
}: CricketCardProps) {
  const hoverBorder =
    accent === 'gold'
      ? 'hover:border-[#F5C451]/45 hover:shadow-glow-gold'
      : 'hover:border-[#00FF87]/45 hover:shadow-glow-green';

  const badgeColor =
    accent === 'gold'
      ? 'bg-[#F5C451]/10 text-[#F5C451] border-[#F5C451]/30'
      : 'bg-[#00FF87]/10 text-[#00FF87] border-[#00FF87]/30';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
    >
      <Link
        to={to}
        className={`group glass-card rounded-2xl p-6 flex flex-col justify-between h-full transition-all duration-300 hover:-translate-y-1 ${hoverBorder}`}
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-4">
            {icon && (
              <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#00FF87] group-hover:scale-110 transition-transform">
                {icon}
              </div>
            )}
            {badge && (
              <span className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${badgeColor}`}>
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1">
              {subtitle}
            </p>
          )}
          <h3 className="font-display text-xl font-bold text-white group-hover:text-[#00FF87] transition-colors">
            {title}
          </h3>
          <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-medium text-slate-300 group-hover:text-white">
          <span>Explore Module</span>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#00FF87] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>
      </Link>
    </motion.div>
  );
}
