import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, MapPin } from 'lucide-react';
import { PageTransition } from '../../components/PageTransition';
import { SectionHeading } from '../../components/SectionHeading';
import {
  GroundCameraView,
  InteractiveGround3D,
} from '../../components/3d/InteractiveGround3D';
import { FIELDING_POSITIONS } from '../../data/fieldingPositions';
import { useLearningProgress } from '../../hooks/useLearningProgress';

export function CricketGroundPage() {
  const [selectedPos, setSelectedPos] = useState(FIELDING_POSITIONS[0]);
  const [cameraView, setCameraView] = useState<GroundCameraView>('perspective');
  const { markModuleVisited, toggleModuleCompleted, progress } = useLearningProgress();

  const isCompleted = progress.completedModules.includes('cricket-ground');

  useEffect(() => {
    markModuleVisited('cricket-ground', '3D Cricket Ground', '/learn/cricket-ground');
  }, [markModuleVisited]);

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
            onClick={() => toggleModuleCompleted('cricket-ground')}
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
          eyebrow="Interactive 3D Cricket Ground"
          title="Explore the Stadium & 19 Fielding Positions"
          description="Drag to rotate, scroll to zoom, right-click to pan, or click any glowing position marker to understand where fielders stand and why."
        />

        {/* Camera View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#00FF87]" />
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Camera View:
            </span>
            {(['perspective', 'top', 'side'] as GroundCameraView[]).map((view) => (
              <button
                key={view}
                onClick={() => setCameraView(view)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase border transition-all ${
                  cameraView === view
                    ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                    : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {view}
              </button>
            ))}
          </div>

          <div className="text-xs font-mono text-slate-400">
            Right-handed batter orientation • +Off Side / −Leg Side
          </div>
        </div>

        {/* 3D Canvas + Position Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-2">
            <InteractiveGround3D
              positions={FIELDING_POSITIONS}
              selectedId={selectedPos.id}
              onSelectPosition={setSelectedPos}
              cameraView={cameraView}
            />
          </div>

          {/* Selected Position Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-7 border border-[#F5C451]/30 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-[#F5C451]/15 border border-[#F5C451]/30 text-[10px] font-mono uppercase tracking-wider text-[#F5C451]">
                  {selectedPos.zone}
                </span>
                <MapPin className="w-4 h-4 text-[#00FF87]" />
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
                {selectedPos.name}
              </h2>

              <div className="mt-5 space-y-4 text-sm text-slate-300">
                <div>
                  <div className="text-xs font-mono uppercase text-[#00FF87] mb-1">
                    Where the Fielder Stands
                  </div>
                  <p>{selectedPos.whereStands}</p>
                </div>

                <div>
                  <div className="text-xs font-mono uppercase text-[#00FF87] mb-1">
                    Main Responsibilities
                  </div>
                  <p>{selectedPos.responsibilities}</p>
                </div>

                <div>
                  <div className="text-xs font-mono uppercase text-[#00FF87] mb-1">
                    Why It Is Used
                  </div>
                  <p>{selectedPos.whyUsed}</p>
                </div>

                <div className="rounded-xl bg-[#F5C451]/10 border border-[#F5C451]/25 p-3.5 text-slate-200">
                  <div className="text-[11px] font-mono uppercase text-[#F5C451] mb-1">
                    Simple Example
                  </div>
                  <p className="text-xs sm:text-sm">{selectedPos.example}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Position Picker Grid */}
        <h3 className="font-display text-lg font-bold text-white mb-4">
          All 19 Fielding Positions (Click to Focus)
        </h3>
        <div className="flex flex-wrap gap-2">
          {FIELDING_POSITIONS.map((pos) => (
            <button
              key={pos.id}
              onClick={() => setSelectedPos(pos)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono border transition-all ${
                selectedPos.id === pos.id
                  ? 'bg-[#F5C451] text-[#04070D] border-[#F5C451] font-bold'
                  : 'glass-card border-white/10 text-slate-300 hover:border-[#00FF87]/50 hover:text-[#00FF87]'
              }`}
            >
              {pos.name}
            </button>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
