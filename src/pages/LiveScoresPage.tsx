import { useMemo, useState } from 'react';
import { Radio, Calendar, CheckCircle2, MapPin, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { DEMO_MATCH_FIXTURES, MatchFixture } from '../data/liveMatches';

export function LiveScoresPage() {
  const [statusTab, setStatusTab] = useState<'LIVE' | 'UPCOMING' | 'COMPLETED'>('LIVE');
  const [showGuide, setShowGuide] = useState(false);

  const hasApiKey = Boolean(import.meta.env.VITE_CRICKET_API_KEY);

  const matches = useMemo(
    () => DEMO_MATCH_FIXTURES.filter((m) => m.status === statusTab),
    [statusTab]
  );

  const renderMatchCard = (m: MatchFixture) => (
    <div key={m.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between gap-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-bold border ${
              m.status === 'LIVE'
                ? 'bg-red-500/15 border-red-500/40 text-red-400'
                : m.status === 'UPCOMING'
                ? 'bg-[#00FF87]/10 border-[#00FF87]/35 text-[#00FF87]'
                : 'bg-[#F5C451]/10 border-[#F5C451]/35 text-[#F5C451]'
            }`}
          >
            {m.status === 'LIVE' && (
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            )}
            {m.status === 'LIVE' ? 'LIVE (DEMO)' : m.status}
          </span>
          <span className="px-2.5 py-0.5 rounded bg-white/[0.05] border border-white/10 text-[10px] font-mono text-slate-300">
            {m.format}
          </span>
        </div>

        <p className="text-xs font-mono text-slate-400 mb-4">{m.series}</p>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{m.teamA.flag}</span>
              <span className="font-display text-base font-bold text-white">{m.teamA.name}</span>
            </div>
            {m.teamA.score && (
              <div className="text-right font-mono">
                <span className="text-sm font-bold text-white">{m.teamA.score}</span>
                {m.teamA.overs && (
                  <span className="text-[11px] text-slate-400 ml-1.5">({m.teamA.overs})</span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{m.teamB.flag}</span>
              <span className="font-display text-base font-bold text-white">{m.teamB.name}</span>
            </div>
            {m.teamB.score && (
              <div className="text-right font-mono">
                <span className="text-sm font-bold text-[#00FF87]">{m.teamB.score}</span>
                {m.teamB.overs && (
                  <span className="text-[11px] text-slate-400 ml-1.5">({m.teamB.overs})</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-white/10 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#F5C451] font-medium">{m.note}</span>
          {m.runRate && (
            <span className="font-mono text-slate-300 shrink-0 ml-2">CRR {m.runRate}</span>
          )}
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 text-[#00FF87] shrink-0" />
            <span className="truncate">{m.venue}</span>
          </span>
          <span className="font-mono shrink-0 ml-2">{m.dateLabel}</span>
        </div>
      </div>
    </div>
  );

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="Match Center"
          title="Live Cricket Scores Dashboard"
          description="Track live matches, upcoming fixtures, and verified final results across Test, ODI, and T20 cricket."
        />

        {/* Transparent Data Notice */}
        <div className="glass-card rounded-2xl p-5 border border-[#F5C451]/35 bg-[#F5C451]/[0.05] mb-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#F5C451] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display text-sm font-bold text-[#F5C451] uppercase tracking-wider">
                  {hasApiKey
                    ? 'Live API Key Detected (Ready to Connect)'
                    : 'Demonstration Mode — Sample Live & Upcoming Scores'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
                  No live cricket data API is currently active in this browser session. Live and upcoming fixtures below are clearly labeled <strong>SAMPLE DATA</strong> for demonstration. Completed ICC finals reflect verified historical results.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowGuide((g) => !g)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-mono text-white hover:border-[#00FF87]"
            >
              <span>API Config Guide</span>
              {showGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {showGuide && (
            <div className="mt-4 pt-4 border-t border-white/10 text-xs text-slate-300 space-y-2">
              <p>
                To enable real-time scores in KnowCrics, create a <code className="text-[#00FF87]">.env</code> file in the project root with your legitimate API provider key (e.g., CricAPI or Sportmonks Cricket API):
              </p>
              <pre className="p-3 rounded-xl bg-[#04070D] border border-white/10 font-mono text-[#00FF87] overflow-x-auto">
{`VITE_CRICKET_API_URL=https://api.cricapi.com/v1/currentMatches
VITE_CRICKET_API_KEY=your_api_key_here`}
              </pre>
              <p className="text-slate-400">
                Restart <code className="text-white">npm run dev</code> after adding your credentials. Never commit secret API keys to public repositories.
              </p>
            </div>
          )}
        </div>

        {/* Status Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(
            [
              { id: 'LIVE', label: 'Live Matches (Demo)', icon: <Radio className="w-4 h-4" /> },
              { id: 'UPCOMING', label: 'Upcoming', icon: <Calendar className="w-4 h-4" /> },
              { id: 'COMPLETED', label: 'Recently Completed', icon: <CheckCircle2 className="w-4 h-4" /> },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                statusTab === tab.id
                  ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                  : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {matches.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-slate-400">
            No matches found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
            {matches.map(renderMatchCard)}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
