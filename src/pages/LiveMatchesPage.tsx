import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Radio,
  Calendar,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  ExternalLink,
  Clock,
  Trophy,
  ArrowRight,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import {
  fetchCricketFixtures,
  NormalizedMatchFormat,
  NormalizedMatchStatus,
  SportScoreFixture,
} from '../services/sportScoreApi';

type StatusTab = 'LIVE' | 'UPCOMING' | 'COMPLETED';
type FormatFilter = 'All' | 'Test' | 'ODI' | 'T20';

const AUTO_REFRESH_MS = 60_000;

export function LiveMatchesPage() {
  const [fixtures, setFixtures] = useState<SportScoreFixture[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [fromCache, setFromCache] = useState(false);

  const [statusTab, setStatusTab] = useState<StatusTab>('LIVE');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('All');

  const loadFixtures = useCallback(async (force = false) => {
    if (force) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const result = await fetchCricketFixtures({ forceRefresh: force });
      setFixtures(result.fixtures);
      setLastUpdated(result.lastUpdated);
      setFromCache(result.fromCache);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach SportScore API right now.';
      setError(msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Initial load + 60-second auto-refresh
  useEffect(() => {
    loadFixtures(false);
    const interval = setInterval(() => {
      loadFixtures(true);
    }, AUTO_REFRESH_MS);
    return () => clearInterval(interval);
  }, [loadFixtures]);

  const counts = useMemo(() => {
    const map: Record<NormalizedMatchStatus, number> = {
      LIVE: 0,
      UPCOMING: 0,
      COMPLETED: 0,
      OTHER: 0,
    };
    fixtures.forEach((f) => {
      map[f.status] += 1;
    });
    return map;
  }, [fixtures]);

  const filtered = useMemo(() => {
    return fixtures.filter((f) => {
      const matchesStatus = f.status === statusTab;
      const matchesFormat =
        formatFilter === 'All' || f.format === (formatFilter as NormalizedMatchFormat);
      return matchesStatus && matchesFormat;
    });
  }, [fixtures, statusTab, formatFilter]);

  const formatStartTime = (iso: string | null) => {
    if (!iso) return 'TBD';
    try {
      return new Date(iso).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="SportScore Live Feed"
            title="Live Cricket Matches"
            description="Real-time fixtures and scores across international, domestic, franchise, and women’s cricket — auto-refreshing every 60 seconds."
          />

          <div className="flex flex-col items-start md:items-end gap-2 mb-12 shrink-0">
            <button
              onClick={() => loadFixtures(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00FF87]/15 border border-[#00FF87]/40 text-xs font-mono uppercase text-[#00FF87] hover:bg-[#00FF87]/25 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'Refreshing...' : 'Refresh Now'}</span>
            </button>
            {lastUpdated && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <Clock className="w-3 h-3 text-[#F5C451]" />
                Last updated: {lastUpdated} {fromCache ? '(cached)' : ''}
              </span>
            )}
          </div>
        </div>

        {/* Status Tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          {(
            [
              { id: 'LIVE', label: `Live (${counts.LIVE})`, icon: <Radio className="w-4 h-4" /> },
              { id: 'UPCOMING', label: `Upcoming (${counts.UPCOMING})`, icon: <Calendar className="w-4 h-4" /> },
              { id: 'COMPLETED', label: `Completed (${counts.COMPLETED})`, icon: <CheckCircle2 className="w-4 h-4" /> },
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

        {/* Format Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <span className="text-xs font-mono text-slate-400 mr-1">Format:</span>
          {(['All', 'Test', 'ODI', 'T20'] as FormatFilter[]).map((fmt) => (
            <button
              key={fmt}
              onClick={() => setFormatFilter(fmt)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                formatFilter === fmt
                  ? 'bg-[#F5C451]/15 border-[#F5C451] text-[#F5C451]'
                  : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="glass-card rounded-2xl p-6 animate-pulse space-y-4">
                <div className="h-4 w-24 rounded bg-white/10" />
                <div className="h-5 w-3/4 rounded bg-white/10" />
                <div className="h-5 w-2/3 rounded bg-white/10" />
                <div className="h-3 w-1/2 rounded bg-white/10" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="glass-card rounded-3xl p-8 border border-red-500/35 bg-red-500/[0.04] text-center max-w-2xl mx-auto">
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <h2 className="font-display text-xl font-bold text-white">
              Could Not Load Live Fixtures
            </h2>
            <p className="text-sm text-slate-300 mt-2">{error}</p>
            <p className="text-xs text-slate-400 mt-2">
              KnowCrics never displays fabricated scores as live data. If your network or browser blocks cross-origin requests to SportScore, try refreshing or checking your connection.
            </p>
            <button
              onClick={() => loadFixtures(true)}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00FF87] text-[#04070D] font-display font-bold text-sm hover:bg-emerald-300"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry Connection</span>
            </button>
          </div>
        )}

        {/* Empty / No Match State */}
        {!loading && !error && filtered.length === 0 && (
          <div className="glass-card rounded-3xl p-12 text-center border border-white/10">
            <Trophy className="w-10 h-10 text-[#F5C451] mx-auto mb-3 opacity-80" />
            <h2 className="font-display text-xl font-bold text-white">
              No {statusTab.toLowerCase()} matches found
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              {formatFilter !== 'All'
                ? `Try switching the format filter from "${formatFilter}" back to "All".`
                : 'Check the Upcoming or Completed tabs to explore other SportScore cricket fixtures.'}
            </p>
          </div>
        )}

        {/* Match Cards */}
        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((match) => (
              <Link
                key={match.id}
                to={`/live-matches/${encodeURIComponent(match.id)}`}
                className="group glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 transition-all"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-bold border ${
                        match.status === 'LIVE'
                          ? 'bg-red-500/15 border-red-500/40 text-red-400'
                          : match.status === 'UPCOMING'
                          ? 'bg-[#00FF87]/10 border-[#00FF87]/35 text-[#00FF87]'
                          : 'bg-[#F5C451]/10 border-[#F5C451]/35 text-[#F5C451]'
                      }`}
                    >
                      {match.status === 'LIVE' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                      )}
                      {match.status}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 text-[10px] font-mono text-slate-300">
                        {match.format}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 text-[10px] font-mono text-[#F5C451]">
                        {match.category}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs font-mono text-slate-400 truncate mb-4">
                    {match.competitionName}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-base font-bold text-white truncate">
                        {match.homeTeam}
                      </span>
                      {match.homeScore && (
                        <span className="font-mono text-sm font-bold text-[#00FF87] shrink-0">
                          {match.homeRunsWickets}
                          {match.homeOvers && (
                            <span className="text-[11px] text-slate-400 ml-1">
                              ({match.homeOvers})
                            </span>
                          )}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-base font-bold text-white truncate">
                        {match.awayTeam}
                      </span>
                      {match.awayScore && (
                        <span className="font-mono text-sm font-bold text-[#F5C451] shrink-0">
                          {match.awayRunsWickets}
                          {match.awayOvers && (
                            <span className="text-[11px] text-slate-400 ml-1">
                              ({match.awayOvers})
                            </span>
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-400 truncate">
                    {formatStartTime(match.startingAt)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#00FF87] font-medium shrink-0">
                    Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Required SportScore Attribution */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            Cricket fixture & live score data is fetched directly from the public SportScore Cricket API (60s edge cache).
          </span>
          <a
            href="https://sportscore.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/15 text-slate-200 hover:text-[#00FF87] hover:border-[#00FF87]/40 font-mono transition-colors"
          >
            <span>Powered by SportScore</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </PageTransition>
  );
}
