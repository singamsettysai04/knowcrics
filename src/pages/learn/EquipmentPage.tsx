import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { PageTransition } from '../../components/PageTransition';
import { SectionHeading } from '../../components/SectionHeading';
import { CRICKET_EQUIPMENT } from '../../data/equipment';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { EquipmentItem } from '../../types/cricket';

function EquipmentVisual({ item }: { item: EquipmentItem }) {
  const isBall = item.id.includes('ball');
  const isBat = item.id === 'cricket-bat';
  const isStumps = item.id === 'stumps' || item.id === 'bails';

  if (isBall) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="40" r="28" fill={item.color} stroke="#94A3B8" strokeWidth="2" />
        <path
          d="M 20 22 Q 40 40 60 58"
          fill="none"
          stroke={item.id === 'white-ball' ? '#1E293B' : '#F8FAFC'}
          strokeWidth="2.5"
          strokeDasharray="4 3"
        />
        <path
          d="M 23 19 Q 43 37 63 55"
          fill="none"
          stroke={item.id === 'white-ball' ? '#475569' : '#CBD5E1'}
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
      </svg>
    );
  }

  if (isBat) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <rect x="36" y="8" width="8" height="22" rx="3" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="29" y="29" width="22" height="42" rx="4" fill="#D97706" stroke="#FDE68A" strokeWidth="1.5" />
        <line x1="40" y1="30" x2="40" y2="69" stroke="#92400E" strokeWidth="2" />
      </svg>
    );
  }

  if (isStumps) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <rect x="22" y="20" width="6" height="48" rx="2" fill="#F59E0B" />
        <rect x="37" y="20" width="6" height="48" rx="2" fill="#F59E0B" />
        <rect x="52" y="20" width="6" height="48" rx="2" fill="#F59E0B" />
        <rect x="22" y="15" width="16" height="4" rx="1.5" fill="#FDE68A" />
        <rect x="42" y="15" width="16" height="4" rx="1.5" fill="#FDE68A" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16">
      <rect
        x="16"
        y="16"
        width="48"
        height="48"
        rx="14"
        fill={`${item.color}22`}
        stroke={item.color}
        strokeWidth="2.5"
      />
      <circle cx="40" cy="40" r="10" fill={item.color} opacity="0.85" />
    </svg>
  );
}

export function EquipmentPage() {
  const [category, setCategory] = useState<string>('All');
  const { markModuleVisited, toggleModuleCompleted, progress } = useLearningProgress();
  const isCompleted = progress.completedModules.includes('equipment');

  useEffect(() => {
    markModuleVisited('equipment', 'Equipment Explorer', '/learn/equipment');
  }, [markModuleVisited]);

  const categories = ['All', 'Bat and Ball', 'Protective Equipment', 'Other Equipment'];

  const filtered = useMemo(
    () =>
      category === 'All'
        ? CRICKET_EQUIPMENT
        : CRICKET_EQUIPMENT.filter((e) => e.category === category),
    [category]
  );

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00FF87] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Learning Hub</span>
          </Link>

          <button
            onClick={() => toggleModuleCompleted('equipment')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-mono transition-colors ${
              isCompleted
                ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                : 'glass-card border-white/15 text-slate-300 hover:border-[#00FF87]/50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Module Completed' : 'Mark as Completed'}</span>
          </button>
        </div>

        <SectionHeading
          eyebrow="Cricket Equipment Explorer"
          title="The Gear Behind Every Delivery"
          description="Discover how bats, colored leather balls, protective armor, and smart stumps work together on the pitch."
        />

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                category === cat
                  ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                  : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div key={item.id} className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0">
                    <EquipmentVisual item={item} />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-slate-300">
                    {item.category}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">{item.name}</h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  <strong className="text-[#00FF87]">Purpose:</strong> {item.purpose}
                </p>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  <strong className="text-white">How it’s used:</strong> {item.howUsed}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-start gap-2 text-xs text-slate-200">
                <Sparkles className="w-4 h-4 text-[#F5C451] shrink-0 mt-0.5" />
                <span>{item.interestingFact}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
