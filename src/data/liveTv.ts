export type StreamAccessType = 'free' | 'subscription';
export type StreamStatus = 'live' | 'upcoming' | 'ended';

export interface VideoSource {
  id: string;
  title: string;
  homeTeam: string;
  awayTeam: string;
  tournament: string;
  format: 'Test' | 'ODI' | 'T20' | 'Other';
  region: string;
  channelName: string;
  youtubeVideoId: string;
  officialWatchUrl: string;
  accessType: StreamAccessType;
  embedAllowed: boolean;
  status: StreamStatus;
  enabled: boolean;
  scheduledStart?: string;
  scheduledEnd?: string;
  note?: string;
}

export interface BroadcasterEntry {
  id: string;
  region: string;
  tournament: string;
  broadcasterName: string;
  officialWebsite: string;
  streamingUrl: string;
  accessType: StreamAccessType;
  embedAllowed: boolean;
  verifiedSourceUrl: string;
  note: string;
}

export const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

export function isValidYouTubeId(id: string): boolean {
  return YOUTUBE_ID_REGEX.test(id.trim());
}

export const LIVE_TV_STORAGE_KEY = 'knowcrics_live_tv_sources_v1';

// Configurable official broadcaster directory — update per tournament/cycle as rights change.
export const OFFICIAL_BROADCASTERS: BroadcasterEntry[] = [
  {
    id: 'ind-icc-jiohotstar',
    region: 'India',
    tournament: 'ICC Global Events (Configurable)',
    broadcasterName: 'JioHotstar',
    officialWebsite: 'https://www.hotstar.com/in',
    streamingUrl: 'https://www.hotstar.com/in/sports/cricket',
    accessType: 'subscription',
    embedAllowed: false,
    verifiedSourceUrl:
      'https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/official-broadcasters',
    note: 'Rights holder & tier vary by tournament. Check ICC official broadcaster page for the active event.',
  },
  {
    id: 'icc-tv-global',
    region: 'Global (Selected Territories)',
    tournament: 'ICC Events & Qualifiers',
    broadcasterName: 'ICC.tv',
    officialWebsite: 'https://www.icc-cricket.com/videos',
    streamingUrl: 'https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/official-broadcasters',
    accessType: 'free',
    embedAllowed: false,
    verifiedSourceUrl:
      'https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/official-broadcasters',
    note: 'Official ICC destination for match highlights, selected free streams, and regional broadcaster lookup.',
  },
  {
    id: 'uk-sky-sports',
    region: 'United Kingdom',
    tournament: 'ICC Events & International Series (Configurable)',
    broadcasterName: 'Sky Sports Cricket',
    officialWebsite: 'https://www.skysports.com/cricket',
    streamingUrl: 'https://www.skysports.com/cricket',
    accessType: 'subscription',
    embedAllowed: false,
    verifiedSourceUrl:
      'https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/official-broadcasters',
    note: 'Direct embedding is disabled by broadcaster DRM policy; opens official Sky Sports site.',
  },
  {
    id: 'aus-prime-fox',
    region: 'Australia',
    tournament: 'ICC Events (Configurable)',
    broadcasterName: 'Prime Video / Fox Cricket (Check Current Event)',
    officialWebsite: 'https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/official-broadcasters',
    streamingUrl: 'https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/official-broadcasters',
    accessType: 'subscription',
    embedAllowed: false,
    verifiedSourceUrl:
      'https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/official-broadcasters',
    note: 'Confirm the active tournament rights holder on ICC’s official broadcaster directory.',
  },
  {
    id: 'usa-willow',
    region: 'USA & Canada',
    tournament: 'ICC & Bilateral Series (Configurable)',
    broadcasterName: 'Willow TV',
    officialWebsite: 'https://www.willow.tv',
    streamingUrl: 'https://www.willow.tv',
    accessType: 'subscription',
    embedAllowed: false,
    verifiedSourceUrl:
      'https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/official-broadcasters',
    note: 'Subscription service; direct embedding is not permitted.',
  },
  {
    id: 'sa-supersport',
    region: 'South Africa & Sub-Saharan Africa',
    tournament: 'ICC Events & Domestic Series (Configurable)',
    broadcasterName: 'SuperSport',
    officialWebsite: 'https://supersport.com/cricket',
    streamingUrl: 'https://supersport.com/cricket',
    accessType: 'subscription',
    embedAllowed: false,
    verifiedSourceUrl:
      'https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/official-broadcasters',
    note: 'Official broadcaster link; opens SuperSport directly.',
  },
];

// Default approved placeholders — admins can add verified live YouTube video IDs via /admin/live-tv.
export const DEFAULT_VIDEO_SOURCES: VideoSource[] = [];

export function loadVideoSources(): VideoSource[] {
  try {
    const raw = localStorage.getItem(LIVE_TV_STORAGE_KEY);
    if (!raw) return DEFAULT_VIDEO_SOURCES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_VIDEO_SOURCES;
  } catch {
    return DEFAULT_VIDEO_SOURCES;
  }
}

export function saveVideoSources(sources: VideoSource[]) {
  try {
    localStorage.setItem(LIVE_TV_STORAGE_KEY, JSON.stringify(sources));
  } catch {
    // ignore storage quota errors
  }
}
