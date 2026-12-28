export type NormalizedMatchStatus = 'LIVE' | 'UPCOMING' | 'COMPLETED' | 'OTHER';
export type NormalizedMatchFormat = 'Test' | 'ODI' | 'T20' | 'Other';
export type MatchCategory = 'International' | 'Domestic' | 'Franchise' | "Women's" | 'General';

export interface SportScoreFixture {
  id: string;
  slug: string;
  status: NormalizedMatchStatus;
  rawStatus: string;
  format: NormalizedMatchFormat;
  category: MatchCategory;
  homeTeam: string;
  awayTeam: string;
  homeScore: string | null;
  awayScore: string | null;
  homeRunsWickets: string | null;
  homeOvers: string | null;
  awayRunsWickets: string | null;
  awayOvers: string | null;
  competitionName: string;
  competitionSlug: string;
  startingAt: string | null;
  venue: string | null;
}

export interface FixturesResult {
  fixtures: SportScoreFixture[];
  lastUpdated: string;
  fromCache: boolean;
}

const API_URL = 'https://sportscore.com/api/v1/fixtures/?sport=cricket';
const CACHE_KEY = 'knowcrics_sportscore_cricket_cache_v1';
const CACHE_TTL_MS = 60_000; // 60 seconds matching SportScore edge cache

interface CachedPayload {
  fixtures: SportScoreFixture[];
  timestamp: number;
}

let memoryCache: CachedPayload | null = null;

function parseScoreString(raw: unknown): {
  full: string | null;
  runsWickets: string | null;
  overs: string | null;
} {
  if (raw === null || raw === undefined || raw === '') {
    return { full: null, runsWickets: null, overs: null };
  }
  const str = String(raw).trim();
  const match = str.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
  if (match) {
    return {
      full: str,
      runsWickets: match[1].trim(),
      overs: match[2].trim(),
    };
  }
  return { full: str, runsWickets: str, overs: null };
}

function normalizeStatus(rawStatus: string): NormalizedMatchStatus {
  const s = rawStatus.toLowerCase();
  if (
    s.includes('inprogress') ||
    s.includes('in_progress') ||
    s.includes('live') ||
    s.includes('play') ||
    s.includes('innings')
  ) {
    return 'LIVE';
  }
  if (
    s.includes('notstarted') ||
    s.includes('not_started') ||
    s.includes('scheduled') ||
    s.includes('upcoming') ||
    s.includes('pending')
  ) {
    return 'UPCOMING';
  }
  if (
    s.includes('finished') ||
    s.includes('ended') ||
    s.includes('completed') ||
    s.includes('result') ||
    s.includes('closed')
  ) {
    return 'COMPLETED';
  }
  return 'OTHER';
}

function detectFormat(text: string): NormalizedMatchFormat {
  const s = text.toLowerCase();
  if (s.includes('test') || s.includes('wtc') || s.includes('ranji') || s.includes('county')) {
    return 'Test';
  }
  if (s.includes('odi') || s.includes('one day') || s.includes('one-day') || s.includes('50')) {
    return 'ODI';
  }
  if (
    s.includes('t20') ||
    s.includes('twenty20') ||
    s.includes('ipl') ||
    s.includes('bbl') ||
    s.includes('psl') ||
    s.includes('cpl') ||
    s.includes('bpl') ||
    s.includes('sa20')
  ) {
    return 'T20';
  }
  return 'Other';
}

function detectCategory(text: string): MatchCategory {
  const s = text.toLowerCase();
  if (s.includes('women') || s.includes('wpl') || s.includes('wbbl')) return "Women's";
  if (
    s.includes('ipl') ||
    s.includes('bbl') ||
    s.includes('big bash') ||
    s.includes('psl') ||
    s.includes('cpl') ||
    s.includes('bpl') ||
    s.includes('sa20') ||
    s.includes('hundred') ||
    s.includes('ilt20') ||
    s.includes('mlc')
  ) {
    return 'Franchise';
  }
  if (
    s.includes('icc') ||
    s.includes('world cup') ||
    s.includes('asia cup') ||
    s.includes('international') ||
    s.includes('t20i') ||
    s.includes('odi') ||
    s.includes('test')
  ) {
    return 'International';
  }
  if (
    s.includes('county') ||
    s.includes('ranji') ||
    s.includes('sheffield') ||
    s.includes('trophy') ||
    s.includes('domestic')
  ) {
    return 'Domestic';
  }
  return 'General';
}

function normalizeFixture(raw: Record<string, unknown>, idx: number): SportScoreFixture {
  const comp = (raw.competition ?? raw.tournament ?? raw.league ?? {}) as Record<string, unknown>;
  const compName =
    typeof comp === 'string'
      ? comp
      : String(comp.name ?? raw.competition_name ?? raw.tournament_name ?? 'Cricket Fixture');
  const compSlug =
    typeof comp === 'object' && comp !== null ? String(comp.slug ?? '') : '';

  const rawStatus = String(raw.status ?? raw.match_status ?? 'notstarted');
  const homeObj = raw.home_team as Record<string, unknown> | undefined;
  const awayObj = raw.away_team as Record<string, unknown> | undefined;

  const homeTeam = String(
    raw.home ?? homeObj?.name ?? raw.team1 ?? 'Home Team'
  );
  const awayTeam = String(
    raw.away ?? awayObj?.name ?? raw.team2 ?? 'Away Team'
  );

  const homeParsed = parseScoreString(raw.home_score);
  const awayParsed = parseScoreString(raw.away_score);

  const combinedMeta = `${compName} ${compSlug} ${String(raw.slug ?? '')} ${String(raw.format ?? '')}`;

  const venueRaw = raw.venue;
  const venue =
    typeof venueRaw === 'string'
      ? venueRaw
      : typeof venueRaw === 'object' && venueRaw !== null && 'name' in venueRaw
      ? String((venueRaw as Record<string, unknown>).name)
      : null;

  return {
    id: String(raw.id ?? raw.slug ?? `fixture-${idx}`),
    slug: String(raw.slug ?? raw.id ?? `fixture-${idx}`),
    status: normalizeStatus(rawStatus),
    rawStatus,
    format: detectFormat(combinedMeta),
    category: detectCategory(combinedMeta),
    homeTeam,
    awayTeam,
    homeScore: homeParsed.full,
    awayScore: awayParsed.full,
    homeRunsWickets: homeParsed.runsWickets,
    homeOvers: homeParsed.overs,
    awayRunsWickets: awayParsed.runsWickets,
    awayOvers: awayParsed.overs,
    competitionName: compName,
    competitionSlug: compSlug,
    startingAt: raw.starting_at ? String(raw.starting_at) : null,
    venue,
  };
}

function readCache(): CachedPayload | null {
  const now = Date.now();
  if (memoryCache && now - memoryCache.timestamp < CACHE_TTL_MS) {
    return memoryCache;
  }
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (Array.isArray(parsed.fixtures) && now - parsed.timestamp < CACHE_TTL_MS) {
      memoryCache = parsed;
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeCache(payload: CachedPayload) {
  memoryCache = payload;
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }
}

export async function fetchCricketFixtures(options?: {
  forceRefresh?: boolean;
}): Promise<FixturesResult> {
  if (!options?.forceRefresh) {
    const cached = readCache();
    if (cached) {
      return {
        fixtures: cached.fixtures,
        lastUpdated: new Date(cached.timestamp).toLocaleTimeString(),
        fromCache: true,
      };
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12_000);

  try {
    const res = await fetch(API_URL, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`SportScore API responded with HTTP ${res.status}`);
    }

    const json = (await res.json()) as Record<string, unknown> | unknown[];
    const list = Array.isArray(json)
      ? json
      : Array.isArray((json as Record<string, unknown>).matches)
      ? ((json as Record<string, unknown>).matches as unknown[])
      : Array.isArray((json as Record<string, unknown>).fixtures)
      ? ((json as Record<string, unknown>).fixtures as unknown[])
      : Array.isArray((json as Record<string, unknown>).data)
      ? ((json as Record<string, unknown>).data as unknown[])
      : [];

    const fixtures = list
      .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
      .map((item, idx) => normalizeFixture(item, idx));

    const now = Date.now();
    writeCache({ fixtures, timestamp: now });

    return {
      fixtures,
      lastUpdated: new Date(now).toLocaleTimeString(),
      fromCache: false,
    };
  } finally {
    clearTimeout(timeout);
  }
}

export async function getFixtureById(id: string): Promise<SportScoreFixture | null> {
  const { fixtures } = await fetchCricketFixtures();
  return fixtures.find((f) => f.id === id || f.slug === id) ?? null;
}
