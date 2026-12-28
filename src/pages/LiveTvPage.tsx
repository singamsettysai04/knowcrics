import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Tv,
  Radio,
  Calendar,
  ExternalLink,
  Globe,
  ShieldCheck,
  AlertCircle,
  Clock,
  RefreshCw,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import {
  isValidYouTubeId,
  loadVideoSources,
  OFFICIAL_BROADCASTERS,
  VideoSource,
} from '../data/liveTv';
import {
  fetchCricketFixtures,
  SportScoreFixture,
} from '../services/sportScoreApi';

type WatchTab = 'free' | 'broadcasters' | 'upcoming';

export function LiveTvPage() {
  const [activeTab, setActiveTab] = useState<WatchTab>('free');
  const [sources] = useState<VideoSource[]>(loadVideoSources);
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);
  const [regionFilter, setRegionFilter] = useState('All');

  // Connected SportScore Live Scores
  const [fixtures, setFixtures] = useState<SportScoreFixture[]>([]);
  const [scoresLoading, setScoresLoading] = useState(true);
  const [scoresError, setScoresError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const loadScores = async (force = false) => {
    setScoresLoading(true);
    setScoresError(null);
    try {
      const res = await fetchCricketFixtures({ forceRefresh: force });
      setFixtures(res.fixtures);
      setLastUpdated(res.lastUpdated);
    } catch (err) {
      setScoresError(err instanceof Error ? err.message : 'Unable to load live scores.');
    } finally {
      setScoresLoading(false);
    }
  };

  useEffect(() => {
    loadScores(false);
  }, []);

  const enabledSources = useMemo(() => sources.filter((s) => s.enabled), [sources]);
  const freeStreams = useMemo(
    () => enabledSources.filter((s) => s.accessType === 'free' && s.status !== 'upcoming'),
    [enabledSources]
  );
  const upcomingStreams = useMemo(
    () => enabledSources.filter((s) => s.status === 'upcoming'),
    [enabledSources]
  );

  const activeSource = useMemo(() => {
    if (selectedSourceId) {
      return enabledSources.find((s) => s.id === selectedSourceId) || freeStreams[0] || null;
    }
    return freeStreams[0] || null;
  }, [selectedSourceId, enabledSources, freeStreams]);

  const regions = useMemo(
    () => ['All', ...Array.from(new Set(OFFICIAL_BROADCASTERS.map((b) => b.region)))],
    []
  );

  const filteredBroadcasters = useMemo(
    () =>
      regionFilter === 'All'
        ? OFFICIAL_BROADCASTERS
        : OFFICIAL_BROADCASTERS.filter((b) => b.region === regionFilter),
    [regionFilter]
  );

  const liveFixtures = useMemo(
    () => fixtures.filter((f) => f.status === 'LIVE').slice(0, 4),
    [fixtures]
  );

  const canEmbedActive =
    Boolean(activeSource) &&
    activeSource!.embedAllowed &&
    isValidYouTubeId(activeSource!.youtubeVideoId);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="KNOWCRICS LIVE TV"
          title="Watch Cricket. Follow Every Ball."
          description="Embedded official free YouTube streams and an up-to-date official broadcaster directory — paired with live SportScore match data."
        />

        {/* 3 Watch Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(
            [
              { id: 'free', label: `Watch Free (${freeStreams.length})`, icon: <Tv className="w-4 h-4" /> },
              { id: 'broadcasters', label: `Official Broadcasters (${OFFICIAL_BROADCASTERS.length})`, icon: <Globe className="w-4 h-4" /> },
              { id: 'upcoming', label: `Upcoming Streams (${upcomingStreams.length})`, icon: <Calendar className="w-4 h-4" /> },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                activeTab === tab.id
                  ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                  : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Main Video Player + Live Score Sidebar (Watch Free Tab) */}
        {activeTab === 'free' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Cinematic 16:9 Player */}
            <div className="lg:col-span-2 space-y-4">
              <div className="glass-card rounded-3xl overflow-hidden border border-white/15">
                <div className="aspect-video w-full bg-[#04070D] flex items-center justify-center relative">
                  {canEmbedActive && activeSource ? (
                    <iframe
                      title={activeSource.title}
                      src={`https://www.youtube-nocookie.com/embed/${activeSource.youtubeVideoId}?rel=0&modestbranding=1`}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="p-8 text-center max-w-md space-y-3">
                      <Tv className="w-12 h-12 text-[#F5C451] mx-auto opacity-85" />
                      <h2 className="font-display text-xl font-bold text-white">
                        {activeSource
                          ? 'Direct Playback Unavailable'
                          : 'No Verified Free Stream Active Right Now'}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        KnowCrics only embeds verified official cricket board, ICC, or authorized YouTube live streams — never unofficial or scraped channels.
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 pt-2">
                        {activeSource?.officialWatchUrl ? (
                          <a
                            href={activeSource.officialWatchUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00FF87] text-[#04070D] font-display font-bold text-xs hover:bg-emerald-300"
                          >
                            <span>Watch on Official Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <button
                            onClick={() => setActiveTab('broadcasters')}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F5C451] text-[#04070D] font-display font-bold text-xs hover:bg-amber-300"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            <span>Browse Official Broadcasters</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Stream Info Bar */}
                <div className="p-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#00FF87] mb-1">
                      <Radio className="w-3.5 h-3.5" />
                      <span>
                        {activeSource
                          ? `${activeSource.tournament} • ${activeSource.format}`
                          : 'Official YouTube Embed Player Ready'}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {activeSource
                        ? activeSource.title
                        : 'Check Official Broadcasters or Admin-Approved Streams'}
                    </h3>
                  </div>

                  {activeSource && isValidYouTubeId(activeSource.youtubeVideoId) && (
                    <a
                      href={`https://www.youtube.com/watch?v=${activeSource.youtubeVideoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600/20 border border-red-500/40 text-xs font-mono text-red-300 hover:bg-red-600/30"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Approved Free Stream Picker */}
              {freeStreams.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {freeStreams.map((src) => (
                    <button
                      key={src.id}
                      onClick={() => setSelectedSourceId(src.id)}
                      className={`text-left glass-card rounded-2xl p-4 border transition-all ${
                        activeSource?.id === src.id
                          ? 'border-[#00FF87] bg-[#00FF87]/[0.05]'
                          : 'border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="text-[10px] font-mono uppercase text-[#00FF87] mb-1">
                        {src.channelName} • {src.format}
                      </div>
                      <div className="font-display text-sm font-bold text-white">{src.title}</div>
                      <div className="text-xs text-slate-400 mt-1">
                        {src.homeTeam} vs {src.awayTeam}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Live Score Panel (SportScore Integration) */}
            <div className="glass-card rounded-3xl p-6 flex flex-col justify-between border border-white/15">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="font-display text-lg font-bold text-white">Live Match Scores</h2>
                  <button
                    onClick={() => loadScores(true)}
                    disabled={scoresLoading}
                    aria-label="Refresh scores"
                    className="p-2 rounded-lg border border-white/10 text-slate-300 hover:text-[#00FF87]"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${scoresLoading ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                {lastUpdated && (
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 mb-4">
                    <Clock className="w-3 h-3 text-[#F5C451]" />
                    Updated {lastUpdated}
                  </p>
                )}

                {scoresLoading && (
                  <p className="text-xs text-slate-400 animate-pulse py-6">
                    Fetching live scores from SportScore...
                  </p>
                )}

                {!scoresLoading && scoresError && (
                  <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 text-xs text-red-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{scoresError}</span>
                  </div>
                )}

                {!scoresLoading && !scoresError && liveFixtures.length === 0 && (
                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 text-xs text-slate-400">
                    No live matches currently returned by SportScore. View the full{' '}
                    <Link to="/live-scores" className="text-[#00FF87] hover:underline">
                      Live Matches page
                    </Link>{' '}
                    for upcoming and completed games.
                  </div>
                )}

                {!scoresLoading && !scoresError && liveFixtures.length > 0 && (
                  <div className="space-y-3">
                    {liveFixtures.map((f) => (
                      <Link
                        key={f.id}
                        to={`/live-matches/${encodeURIComponent(f.id)}`}
                        className="block rounded-xl bg-white/[0.03] border border-white/10 p-3.5 hover:border-[#00FF87]/40 transition-colors"
                      >
                        <div className="text-[10px] font-mono text-[#F5C451] truncate mb-1">
                          {f.competitionName}
                        </div>
                        <div className="flex justify-between text-xs font-bold text-white">
                          <span className="truncate">{f.homeTeam}</span>
                          <span className="font-mono text-[#00FF87]">{f.homeScore || '—'}</span>
                        </div>
                        <div className="flex justify-between text-xs font-bold text-white mt-1">
                          <span className="truncate">{f.awayTeam}</span>
                          <span className="font-mono text-[#F5C451]">{f.awayScore || '—'}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                <p className="mt-5 rounded-xl bg-white/[0.02] border border-white/5 p-3 text-[11px] text-slate-400 leading-relaxed">
                  Ball-by-ball commentary and individual batter/bowler scorecards are displayed whenever provided by the connected API feed; KnowCrics never fabricates player scores.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-[11px]">
                <a
                  href="https://sportscore.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-slate-300 hover:text-[#00FF87] inline-flex items-center gap-1"
                >
                  Powered by SportScore <ExternalLink className="w-3 h-3" />
                </a>
                <Link to="/live-scores" className="text-[#00FF87] hover:underline">
                  All Matches →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Official Broadcasters Directory */}
        {activeTab === 'broadcasters' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {regions.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRegionFilter(r)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono border transition-all ${
                      regionFilter === r
                        ? 'bg-[#F5C451]/15 border-[#F5C451] text-[#F5C451]'
                        : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <a
                href="https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/official-broadcasters"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00FF87] hover:underline"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>ICC Official Broadcaster Directory</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredBroadcasters.map((b) => (
                <div key={b.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-mono uppercase text-slate-300">
                        {b.region}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase border ${
                          b.accessType === 'free'
                            ? 'bg-[#00FF87]/10 border-[#00FF87]/35 text-[#00FF87]'
                            : 'bg-[#F5C451]/10 border-[#F5C451]/35 text-[#F5C451]'
                        }`}
                      >
                        {b.accessType}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {b.broadcasterName}
                    </h3>
                    <p className="text-xs font-mono text-[#00FF87] mt-1">{b.tournament}</p>
                    <p className="text-xs text-slate-400 mt-3 leading-relaxed">{b.note}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-400">
                      Embed: {b.embedAllowed ? 'Permitted' : 'External Only'}
                    </span>
                    <a
                      href={b.streamingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00FF87]/15 border border-[#00FF87]/35 text-xs font-mono text-[#00FF87] hover:bg-[#00FF87]/25"
                    >
                      <span>Open Official Site</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Streams Tab */}
        {activeTab === 'upcoming' && (
          <div>
            {upcomingStreams.length === 0 ? (
              <div className="glass-card rounded-3xl p-12 text-center border border-white/10">
                <Calendar className="w-10 h-10 text-[#F5C451] mx-auto mb-3 opacity-80" />
                <h2 className="font-display text-xl font-bold text-white">
                  No Upcoming Approved Streams Scheduled
                </h2>
                <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto">
                  Authorized administrators can schedule official YouTube live broadcasts and broadcaster links for upcoming matches.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {upcomingStreams.map((s) => (
                  <div key={s.id} className="glass-card rounded-2xl p-6 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase">
                      <span className="text-[#00FF87]">{s.tournament}</span>
                      <span className="text-[#F5C451]">{s.accessType}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{s.title}</h3>
                    <p className="text-xs text-slate-300">
                      {s.homeTeam} vs {s.awayTeam} • {s.format}
                    </p>
                    {s.scheduledStart && (
                      <p className="text-xs font-mono text-slate-400">
                        Starts: {new Date(s.scheduledStart).toLocaleString()}
                      </p>
                    )}
                    <a
                      href={s.officialWatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00FF87] hover:underline pt-2"
                    >
                      <span>Official Watch Destination</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
