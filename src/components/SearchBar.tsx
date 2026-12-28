import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LEGENDARY_PLAYERS } from '../data/players';
import { CRICKET_FORMATS } from '../data/formats';
import { TOURNAMENTS } from '../data/tournaments';
import { UNIVERSE_CATEGORIES } from '../data/universe';
import { CRICKET_RECORDS } from '../data/records';
import { FAMOUS_PERFORMANCES } from '../data/recordsHub';
import { LEARNING_MODULES } from '../hooks/useLearningProgress';

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchItem {
  title: string;
  category: string;
  subtitle: string;
  to: string;
}

export function SearchBar({ isOpen, onClose }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const allItems = useMemo<SearchItem[]>(() => {
    return [
      { title: 'Interactive 3D Stadium', category: 'Experience', subtitle: 'Day/Night Arena & Animated Scoreboard', to: '/stadium' },
      { title: 'Live TV & Official Streams', category: 'Watch', subtitle: 'Official YouTube Embeds & Broadcaster Directory', to: '/live-tv' },
      { title: 'Live Cricket Scores Dashboard', category: 'Match Center', subtitle: 'Live, Upcoming & Completed Matches', to: '/live-scores' },
      { title: 'Player Comparison Studio', category: 'Analytics', subtitle: 'Head-to-head batting, bowling & format charts', to: '/compare' },
      { title: 'Legendary Cricket Moments', category: 'Gallery', subtitle: 'Iconic World Cup finishes & historic spells', to: '/moments' },
      { title: 'Cricket Statistics Dashboard', category: 'Analytics', subtitle: 'International records & leaderboards', to: '/statistics' },
      ...LEARNING_MODULES.map((m) => ({
        title: m.title,
        category: 'Learn Hub',
        subtitle: `Module ${m.step} • Interactive Guide`,
        to: m.path,
      })),
      ...LEGENDARY_PLAYERS.map((p) => ({
        title: p.name,
        category: 'Player',
        subtitle: `${p.country} • ${p.role}`,
        to: `/players/${p.slug}`,
      })),
      ...CRICKET_FORMATS.map((f) => ({
        title: f.name,
        category: 'Format',
        subtitle: `${f.overs} • ${f.duration}`,
        to: `/formats/${f.slug}`,
      })),
      ...TOURNAMENTS.map((t) => ({
        title: t.name,
        category: 'Tournament',
        subtitle: `${t.format} • ${t.tier}`,
        to: `/tournaments/${t.slug}`,
      })),
      ...UNIVERSE_CATEGORIES.map((u) => ({
        title: u.title,
        category: 'Cricket Universe',
        subtitle: u.tagline,
        to: `/universe/${u.slug}`,
      })),
      ...CRICKET_RECORDS.map((r) => ({
        title: r.title,
        category: 'Record',
        subtitle: `${r.headlineStat} — ${r.holder}`,
        to: `/records/${r.slug}`,
      })),
      ...FAMOUS_PERFORMANCES.map((fp) => ({
        title: fp.title,
        category: 'Performance',
        subtitle: `${fp.format} • ${fp.statLine} (${fp.year})`,
        to: `/performances/${fp.slug}`,
      })),
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 7);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query, allItems]);

  const handleSelect = (to: string) => {
    setQuery('');
    onClose();
    navigate(to);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-card rounded-2xl border border-white/15 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search className="w-5 h-5 text-[#00FF87]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search players, formats, tournaments, rules, records..."
                className="w-full bg-transparent text-white placeholder-slate-400 focus:outline-none text-sm sm:text-base"
              />
              <button
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto divide-y divide-white/5">
              {results.length === 0 ? (
                <div className="px-6 py-10 text-center text-sm text-slate-400">
                  No cricket knowledge found for "{query}". Try "Kohli", "Test", "IPL", or "Bowling".
                </div>
              ) : (
                results.map((item) => (
                  <button
                    key={`${item.category}-${item.to}`}
                    onClick={() => handleSelect(item.to)}
                    className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.05] transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#00FF87]/10 text-[#00FF87] border border-[#00FF87]/25">
                          {item.category}
                        </span>
                        <span className="font-medium text-white group-hover:text-[#00FF87] transition-colors">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{item.subtitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#00FF87] shrink-0" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
