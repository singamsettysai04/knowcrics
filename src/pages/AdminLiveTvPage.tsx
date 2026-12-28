import { FormEvent, useState } from 'react';
import { Lock, Plus, Trash2, Power, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import {
  isValidYouTubeId,
  loadVideoSources,
  saveVideoSources,
  StreamAccessType,
  StreamStatus,
  VideoSource,
} from '../data/liveTv';

export function AdminLiveTvPage() {
  const configuredPasscode = import.meta.env.VITE_ADMIN_PASSCODE as string | undefined;
  const [passInput, setPassInput] = useState('');
  const [authorized, setAuthorized] = useState(false);
  const [authError, setAuthError] = useState('');

  const [sources, setSources] = useState<VideoSource[]>(loadVideoSources);
  const [title, setTitle] = useState('');
  const [homeTeam, setHomeTeam] = useState('');
  const [awayTeam, setAwayTeam] = useState('');
  const [tournament, setTournament] = useState('');
  const [format, setFormat] = useState<'Test' | 'ODI' | 'T20' | 'Other'>('T20');
  const [region, setRegion] = useState('Global');
  const [channelName, setChannelName] = useState('');
  const [youtubeVideoId, setYoutubeVideoId] = useState('');
  const [officialWatchUrl, setOfficialWatchUrl] = useState('');
  const [accessType, setAccessType] = useState<StreamAccessType>('free');
  const [status, setStatus] = useState<StreamStatus>('live');
  const [scheduledStart, setScheduledStart] = useState('');
  const [scheduledEnd, setScheduledEnd] = useState('');
  const [formMsg, setFormMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!configuredPasscode) {
      setAuthError('Set VITE_ADMIN_PASSCODE in your .env file to enable administrator login.');
      return;
    }
    if (passInput === configuredPasscode) {
      setAuthorized(true);
      setAuthError('');
    } else {
      setAuthError('Invalid administrator passcode.');
    }
  };

  const handleAddSource = (e: FormEvent) => {
    e.preventDefault();
    setFormMsg(null);
    const cleanId = youtubeVideoId.trim();
    if (!isValidYouTubeId(cleanId)) {
      setFormMsg({
        type: 'err',
        text: 'Invalid YouTube Video ID. Must be an exact 11-character ID (letters, numbers, - or _).',
      });
      return;
    }
    if (!title.trim() || !homeTeam.trim() || !awayTeam.trim() || !tournament.trim()) {
      setFormMsg({ type: 'err', text: 'Please fill in title, teams, and tournament.' });
      return;
    }

    const newEntry: VideoSource = {
      id: `src-${Date.now()}`,
      title: title.trim(),
      homeTeam: homeTeam.trim(),
      awayTeam: awayTeam.trim(),
      tournament: tournament.trim(),
      format,
      region: region.trim() || 'Global',
      channelName: channelName.trim() || 'Official Channel',
      youtubeVideoId: cleanId,
      officialWatchUrl:
        officialWatchUrl.trim() || `https://www.youtube.com/watch?v=${cleanId}`,
      accessType,
      embedAllowed: true,
      status,
      enabled: true,
      scheduledStart: scheduledStart || undefined,
      scheduledEnd: scheduledEnd || undefined,
    };

    const next = [newEntry, ...sources];
    setSources(next);
    saveVideoSources(next);
    setTitle('');
    setHomeTeam('');
    setAwayTeam('');
    setTournament('');
    setChannelName('');
    setYoutubeVideoId('');
    setOfficialWatchUrl('');
    setFormMsg({ type: 'ok', text: 'Approved stream saved to Live TV directory.' });
  };

  const toggleEnabled = (id: string) => {
    const next = sources.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s));
    setSources(next);
    saveVideoSources(next);
  };

  const removeSource = (id: string) => {
    const next = sources.filter((s) => s.id !== id);
    setSources(next);
    saveVideoSources(next);
  };

  if (!authorized) {
    return (
      <PageTransition>
        <div className="max-w-md mx-auto px-4 py-24">
          <div className="glass-card rounded-3xl p-8 border border-[#F5C451]/35 text-center space-y-5">
            <Lock className="w-10 h-10 text-[#F5C451] mx-auto" />
            <h1 className="font-display text-2xl font-bold text-white">
              Admin Video Management
            </h1>
            <p className="text-xs text-slate-400">
              Restricted area. Only authorized KnowCrics administrators may manage official YouTube streams and broadcaster links.
            </p>
            <form onSubmit={handleLogin} className="space-y-3 text-left">
              <input
                type="password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder="Administrator Passcode"
                className="w-full rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white focus:border-[#00FF87] focus:outline-none"
              />
              {authError && (
                <p className="text-xs text-red-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>{authError}</span>
                </p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#00FF87] text-[#04070D] font-display font-bold text-sm hover:bg-emerald-300"
              >
                Unlock Admin Console
              </button>
            </form>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <SectionHeading
          eyebrow="Administrator Console"
          title="Live TV Source Management"
          description="Add verified official YouTube video IDs, configure regions, and enable/disable approved streams."
        />

        <form onSubmit={handleAddSource} className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#00FF87]" />
            <span>Add Approved YouTube Stream</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Stream / Match Title *" className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white" />
            <input value={homeTeam} onChange={(e) => setHomeTeam(e.target.value)} placeholder="Home Team *" className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white" />
            <input value={awayTeam} onChange={(e) => setAwayTeam(e.target.value)} placeholder="Away Team *" className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white" />
            <input value={tournament} onChange={(e) => setTournament(e.target.value)} placeholder="Tournament Name *" className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white" />
            <input value={youtubeVideoId} onChange={(e) => setYoutubeVideoId(e.target.value)} placeholder="11-char YouTube Video ID *" className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white font-mono" />
            <input value={channelName} onChange={(e) => setChannelName(e.target.value)} placeholder="Verified Channel Name" className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white" />
            <input value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Country / Region" className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white" />
            <input value={officialWatchUrl} onChange={(e) => setOfficialWatchUrl(e.target.value)} placeholder="Official Watch URL" className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white" />
            <select value={format} onChange={(e) => setFormat(e.target.value as VideoSource['format'])} className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white">
              <option value="Test">Test</option>
              <option value="ODI">ODI</option>
              <option value="T20">T20</option>
              <option value="Other">Other</option>
            </select>
            <select value={accessType} onChange={(e) => setAccessType(e.target.value as StreamAccessType)} className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white">
              <option value="free">Free</option>
              <option value="subscription">Subscription</option>
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value as StreamStatus)} className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-sm text-white">
              <option value="live">Live</option>
              <option value="upcoming">Upcoming</option>
              <option value="ended">Ended</option>
            </select>
            <input type="datetime-local" value={scheduledStart} onChange={(e) => setScheduledStart(e.target.value)} className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-xs text-white" />
            <input type="datetime-local" value={scheduledEnd} onChange={(e) => setScheduledEnd(e.target.value)} className="rounded-xl bg-[#04070D] border border-white/15 px-4 py-2.5 text-xs text-white" />
          </div>

          {formMsg && (
            <div className={`text-xs flex items-center gap-2 ${formMsg.type === 'ok' ? 'text-[#00FF87]' : 'text-red-400'}`}>
              {formMsg.type === 'ok' ? <CheckCircle2 className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
              <span>{formMsg.text}</span>
            </div>
          )}

          <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#00FF87] text-[#04070D] font-display font-bold text-sm hover:bg-emerald-300">
            Save Approved Source
          </button>
        </form>

        {/* Manage Existing Sources */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-bold text-white">
            Configured Sources ({sources.length})
          </h2>
          {sources.length === 0 ? (
            <p className="text-sm text-slate-400">No custom stream sources added yet.</p>
          ) : (
            <div className="space-y-3">
              {sources.map((s) => (
                <div key={s.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-display font-bold text-white">
                      {s.title}{' '}
                      <span className="text-xs font-mono text-[#00FF87] ml-2">{s.youtubeVideoId}</span>
                    </div>
                    <div className="text-xs text-slate-400">
                      {s.tournament} • {s.region} • {s.accessType} • {s.status}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleEnabled(s.id)} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono ${s.enabled ? 'border-[#00FF87] text-[#00FF87]' : 'border-white/15 text-slate-400'}`}>
                      <Power className="w-3.5 h-3.5" />
                      {s.enabled ? 'Enabled' : 'Disabled'}
                    </button>
                    <button onClick={() => removeSource(s.id)} className="p-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
