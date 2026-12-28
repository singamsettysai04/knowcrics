import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Users, ChevronDown } from 'lucide-react';

const StadiumScene = lazy(() =>
  import('./3d/StadiumScene').then((mod) => ({ default: mod.StadiumScene }))
);

export function HeroSection({ lowPower3D = false }: { lowPower3D?: boolean }) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-white/10">
      {/* 3D Stadium Background */}
      <Suspense
        fallback={
          <div className="absolute inset-0 bg-stadium-radial" />
        }
      >
        <StadiumScene lowPower={lowPower3D} />
      </Suspense>

      {/* Cinematic Readability Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04070D]/90 via-[#04070D]/55 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070D] via-transparent to-[#04070D]/50" />

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-[#00FF87]/35 backdrop-blur-md text-xs font-mono uppercase tracking-[0.2em] text-[#00FF87] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#00FF87] animate-pulse" />
            <span>Interactive 3D Cricket Stadium</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.03] text-white">
            THE WORLD OF CRICKET.{' '}
            <span className="text-gradient-green">FINALLY EXPLAINED.</span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
            From your first cricket lesson to the greatest performances in history. Explore every format, legendary player, iconic tournament and unforgettable record.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/learn"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#00FF87] text-[#04070D] font-display font-bold text-sm sm:text-base shadow-glow-green hover:bg-emerald-300 transition-all hover:-translate-y-0.5"
            >
              <Compass className="w-5 h-5" />
              <span>Explore Cricket</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/players"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl glass-card border border-white/20 text-white font-display font-semibold text-sm sm:text-base hover:border-[#F5C451]/60 hover:text-[#F5C451] transition-all hover:-translate-y-0.5"
            >
              <Users className="w-5 h-5" />
              <span>Discover Legendary Players</span>
            </Link>
          </div>

          {/* Quick Telemetry Strip */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 max-w-lg">
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">7</div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Cricket Formats
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#00FF87]">10+</div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Hall of Legends
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#F5C451]">8</div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Global Tournaments
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <a
        href="#journey"
        aria-label="Scroll to Start Your Cricket Journey"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-slate-400 hover:text-[#00FF87] transition-colors"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
