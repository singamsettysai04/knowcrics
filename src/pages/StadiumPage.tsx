import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Sun, Camera, MonitorPlay, Compass, ArrowRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import type { StadiumCameraMode } from '../components/3d/StadiumExperience3D';

const StadiumExperience3D = lazy(() =>
  import('../components/3d/StadiumExperience3D').then((m) => ({
    default: m.StadiumExperience3D,
  }))
);

export function StadiumPage() {
  const [isNight, setIsNight] = useState(true);
  const [cameraMode, setCameraMode] = useState<StadiumCameraMode>('broadcast');
  const [showScoreboard, setShowScoreboard] = useState(true);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="Interactive 3D Arena"
            title="Step Inside the KnowCrics Stadium"
            description="Drag to orbit, scroll to zoom, toggle Day/Night floodlights, inspect the 3D bat, ball & stumps, and switch camera angles."
          />
          <Link
            to="/learn/cricket-ground"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00FF87]/15 border border-[#00FF87]/35 text-xs font-mono uppercase text-[#00FF87] hover:bg-[#00FF87]/25 mb-12 shrink-0"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Fielding Positions</span>
          </Link>
        </div>

        {/* Stadium Controls */}
        <div className="glass-card rounded-2xl p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase text-slate-400 mr-1 inline-flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-[#00FF87]" /> Camera:
            </span>
            {(['broadcast', 'pitch', 'aerial'] as StadiumCameraMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setCameraMode(mode)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase border transition-all ${
                  cameraMode === mode
                    ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowScoreboard((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                showScoreboard
                  ? 'bg-[#F5C451]/15 border-[#F5C451] text-[#F5C451]'
                  : 'bg-white/[0.03] border-white/10 text-slate-400'
              }`}
            >
              <MonitorPlay className="w-3.5 h-3.5" />
              <span>{showScoreboard ? 'Scoreboard On' : 'Scoreboard Off'}</span>
            </button>

            <button
              onClick={() => setIsNight((n) => !n)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-white/[0.06] border border-white/15 text-xs font-mono text-white hover:border-[#00FF87]"
            >
              {isNight ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#F5C451]" />
                  <span>Switch to Day</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#00FF87]" />
                  <span>Switch to Night</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3D Canvas */}
        <Suspense
          fallback={
            <div className="h-[520px] rounded-3xl glass-card flex items-center justify-center text-xs font-mono text-slate-400">
              Loading 3D Stadium Experience...
            </div>
          }
        >
          <StadiumExperience3D
            isNight={isNight}
            cameraMode={cameraMode}
            showScoreboard={showScoreboard}
          />
        </Suspense>

        {/* Stadium Highlights */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold text-white">22-Yard Pitch & Creases</h3>
            <p className="text-sm text-slate-400 mt-2">
              Centered between both wickets with popping creases, golden stumps, and bails—surrounded by the 30-yard inner circle and glowing boundary rope.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold text-[#00FF87]">Day & Night Floodlights</h3>
            <p className="text-sm text-slate-400 mt-2">
              Six illuminated stadium floodlight towers transform the arena from crisp afternoon sunlight to dramatic midnight cricket atmosphere.
            </p>
          </div>
          <Link
            to="/live-scores"
            className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between group"
          >
            <div>
              <h3 className="font-display text-lg font-bold text-[#F5C451]">
                Live Scores Dashboard
              </h3>
              <p className="text-sm text-slate-400 mt-2">
                Check match status, scores, run rates, and connect your live cricket API provider.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-[#00FF87]">
              Open Dashboard <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
