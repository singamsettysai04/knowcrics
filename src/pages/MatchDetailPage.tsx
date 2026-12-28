import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, ExternalLink, MapPin, Radio, Trophy, AlertCircle } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { LoadingScreen } from '../components/LoadingScreen';
import { getFixtureById, SportScoreFixture } from '../services/sportScoreApi';

export function MatchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [match, setMatch] = useState<SportScoreFixture | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    getFixtureById(decodeURIComponent(id))
      .then((found) => {
        if (!cancelled) setMatch(found);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load match details.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <LoadingScreen message="Loading Match Details..." />;
  }

  if (error || !match) {
    return (
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-[#F5C451] mx-auto mb-4" />
          <h1 className="font-display text-3xl font-bold text-white">
            {error ? 'Unable to Load Match' : 'Match Not Found'}
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            {error || 'This fixture may no longer be present in the current SportScore feed.'}
          </p>
          <Link
            to="/live-scores"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00FF87] text-[#04070D] font-display font-bold text-sm hover:bg-emerald-300"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Live Cricket Matches</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link
          to="/live-scores"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00FF87] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Live Cricket Matches</span>
        </Link>

        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#00FF87]/25 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase font-bold border ${
                match.status === 'LIVE'
                  ? 'bg-red-500/15 border-red-500/40 text-red-400'
                  : match.status === 'UPCOMING'
                  ? 'bg-[#00FF87]/10 border-[#00FF87]/35 text-[#00FF87]'
                  : 'bg-[#F5C451]/10 border-[#F5C451]/35 text-[#F5C451]'
              }`}
            >
              {match.status === 'LIVE' && <Radio className="w-3.5 h-3.5 animate-pulse" />}
              {match.status} ({match.rawStatus})
            </span>

            <span className="text-xs font-mono text-slate-400">
              {match.format} • {match.category}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-[#F5C451] font-mono text-xs uppercase tracking-wider">
            <Trophy className="w-4 h-4" />
            <span>{match.competitionName}</span>
          </div>

          {/* Scoreboard */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
              <div className="text-xs font-mono uppercase text-slate-400 mb-1">Home Team</div>
              <h1 className="font-display text-2xl sm:text-3xl font-black text-white">
                {match.homeTeam}
              </h1>
              <div className="mt-3 font-mono text-2xl font-bold text-[#00FF87]">
                {match.homeScore || 'Yet to bat'}
              </div>
            </div>

            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
              <div className="text-xs font-mono uppercase text-slate-400 mb-1">Away Team</div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
                {match.awayTeam}
              </h2>
              <div className="mt-3 font-mono text-2xl font-bold text-[#F5C451]">
                {match.awayScore || 'Yet to bat'}
              </div>
            </div>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
            <div className="rounded-xl bg-white/[0.02] border border-white/10 p-4 flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#00FF87] shrink-0" />
              <span>
                Start Time:{' '}
                <strong className="text-white">
                  {match.startingAt ? new Date(match.startingAt).toLocaleString() : 'TBD'}
                </strong>
              </span>
            </div>

            <div className="rounded-xl bg-white/[0.02] border border-white/10 p-4 flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#F5C451] shrink-0" />
              <span>
                Venue: <strong className="text-white">{match.venue || 'Not provided by API'}</strong>
              </span>
            </div>
          </div>

          {/* Required Attribution */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <span>Fixture ID: {match.id}</span>
            <a
              href="https://sportscore.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/15 text-slate-200 hover:text-[#00FF87] font-mono transition-colors"
            >
              <span>Powered by SportScore</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
