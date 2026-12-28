import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Menu, X, Sparkles } from 'lucide-react';
import { SearchBar } from './SearchBar';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Stadium', to: '/stadium' },
  { label: 'Live', to: '/live-scores' },
  { label: 'Live TV', to: '/live-tv' },
  { label: 'Learn', to: '/learn' },
  { label: 'Formats', to: '/formats' },
  { label: 'Players', to: '/players' },
  { label: 'Tournaments', to: '/tournaments' },
  { label: 'Records', to: '/records' },
];

interface NavbarProps {
  lowPower3D: boolean;
  onToggle3D: () => void;
}

export function Navbar({ lowPower3D, onToggle3D }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#04070D]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00FF87]/25 to-[#0F1726] border border-[#00FF87]/40 flex items-center justify-center shadow-glow-green">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-[#00FF87]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M7.5 7.5c3 3 6 6 9 9" strokeDasharray="2 2" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-black tracking-wider text-white group-hover:text-[#00FF87] transition-colors">
                KNOW<span className="text-[#00FF87]">CRICS</span>
              </span>
              <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-slate-400">
                Cricket Universe
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-xs font-medium tracking-wide transition-all ${
                    isActive
                      ? 'text-[#00FF87] bg-[#00FF87]/10'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggle3D}
              title={lowPower3D ? 'Enable 3D Stadium Mode' : 'Switch to Eco 2D Mode'}
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-mono transition-colors ${
                lowPower3D
                  ? 'border-white/10 text-slate-400 bg-white/[0.03] hover:text-white'
                  : 'border-[#00FF87]/35 text-[#00FF87] bg-[#00FF87]/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lowPower3D ? '2D Eco' : '3D Stadium'}</span>
            </button>

            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className="p-2 rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:text-[#00FF87] hover:border-[#00FF87]/40 transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className="lg:hidden p-2 rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0B111A]/95 backdrop-blur-xl px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#00FF87]/15 text-[#00FF87]'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              onClick={() => {
                onToggle3D();
                setMobileOpen(false);
              }}
              className="w-full mt-2 flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-xs font-mono text-slate-300"
            >
              <span>Visual Mode</span>
              <span className="text-[#00FF87]">{lowPower3D ? '2D Eco' : '3D Stadium'}</span>
            </button>
          </div>
        )}
      </header>

      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
