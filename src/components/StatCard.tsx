import { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon?: ReactNode;
  accent?: 'green' | 'gold' | 'silver';
}

export function StatCard({
  label,
  value,
  sublabel,
  icon,
  accent = 'green',
}: StatCardProps) {
  const accentClass =
    accent === 'gold'
      ? 'text-[#F5C451]'
      : accent === 'silver'
      ? 'text-slate-100'
      : 'text-[#00FF87]';

  return (
    <div className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
          {label}
        </span>
        {icon && <span className={accentClass}>{icon}</span>}
      </div>
      <div className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight ${accentClass}`}>
        {value}
      </div>
      {sublabel && (
        <p className="mt-1.5 text-xs text-slate-400 truncate">{sublabel}</p>
      )}
    </div>
  );
}
