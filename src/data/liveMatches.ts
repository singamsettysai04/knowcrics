export interface MatchFixture {
  id: string;
  status: 'LIVE' | 'UPCOMING' | 'COMPLETED';
  format: 'Test' | 'ODI' | 'T20I' | 'T20';
  series: string;
  venue: string;
  dateLabel: string;
  teamA: {
    name: string;
    code: string;
    flag: string;
    score?: string;
    overs?: string;
  };
  teamB: {
    name: string;
    code: string;
    flag: string;
    score?: string;
    overs?: string;
  };
  runRate?: string;
  note: string;
}

// Clearly labeled demonstration data — NOT real-time match scores.
export const DEMO_MATCH_FIXTURES: MatchFixture[] = [
  {
    id: 'demo-live-1',
    status: 'LIVE',
    format: 'ODI',
    series: 'Demo Bilateral Series (Sample)',
    venue: 'Melbourne Cricket Ground, Australia',
    dateLabel: 'Live Demo • 2nd Innings',
    teamA: { name: 'Australia', code: 'AUS', flag: '🇦🇺', score: '286/7', overs: '50.0' },
    teamB: { name: 'India', code: 'IND', flag: '🇮🇳', score: '174/3', overs: '28.4' },
    runRate: '6.07',
    note: 'SAMPLE DATA: India need 113 runs from 128 balls (RRR: 5.30)',
  },
  {
    id: 'demo-live-2',
    status: 'LIVE',
    format: 'Test',
    series: 'Demo Test Championship Series (Sample)',
    venue: 'Lord’s Cricket Ground, London',
    dateLabel: 'Live Demo • Day 3, Session 2',
    teamA: { name: 'England', code: 'ENG', flag: '🏴', score: '342 & 118/2', overs: '31.0' },
    teamB: { name: 'South Africa', code: 'RSA', flag: '🇿🇦', score: '295', overs: '88.3' },
    runRate: '3.81',
    note: 'SAMPLE DATA: England lead by 165 runs',
  },
  {
    id: 'demo-live-3',
    status: 'LIVE',
    format: 'T20',
    series: 'Demo Franchise League (Sample)',
    venue: 'Wankhede Stadium, Mumbai',
    dateLabel: 'Live Demo • 1st Innings',
    teamA: { name: 'Mumbai XI', code: 'MUM', flag: '🏏', score: '148/4', overs: '15.2' },
    teamB: { name: 'Chennai XI', code: 'CHE', flag: '🏏', score: 'Yet to bat', overs: '0.0' },
    runRate: '9.65',
    note: 'SAMPLE DATA: Strategic Timeout completed',
  },
  {
    id: 'demo-up-1',
    status: 'UPCOMING',
    format: 'T20I',
    series: 'Demo International T20 Series (Sample)',
    venue: 'Eden Gardens, Kolkata',
    dateLabel: 'Tomorrow • 19:00 IST',
    teamA: { name: 'India', code: 'IND', flag: '🇮🇳' },
    teamB: { name: 'New Zealand', code: 'NZ', flag: '🇳🇿' },
    note: 'SAMPLE DATA: Match scheduled under floodlights',
  },
  {
    id: 'demo-up-2',
    status: 'UPCOMING',
    format: 'ODI',
    series: 'Demo Tri-Nation Series (Sample)',
    venue: 'Newlands, Cape Town',
    dateLabel: 'In 2 Days • 13:30 SAST',
    teamA: { name: 'South Africa', code: 'RSA', flag: '🇿🇦' },
    teamB: { name: 'Pakistan', code: 'PAK', flag: '🇵🇰' },
    note: 'SAMPLE DATA: Toss 30 minutes prior to first ball',
  },
  {
    id: 'demo-comp-1',
    status: 'COMPLETED',
    format: 'T20I',
    series: 'ICC Men’s T20 World Cup 2024 Final (Verified Result)',
    venue: 'Kensington Oval, Barbados',
    dateLabel: 'Completed • Final',
    teamA: { name: 'India', code: 'IND', flag: '🇮🇳', score: '176/7', overs: '20.0' },
    teamB: { name: 'South Africa', code: 'RSA', flag: '🇿🇦', score: '169/8', overs: '20.0' },
    runRate: '8.80',
    note: 'Verified historical result: India won by 7 runs',
  },
  {
    id: 'demo-comp-2',
    status: 'COMPLETED',
    format: 'ODI',
    series: 'ICC Men’s Cricket World Cup 2023 Final (Verified Result)',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    dateLabel: 'Completed • Final',
    teamA: { name: 'India', code: 'IND', flag: '🇮🇳', score: '240', overs: '50.0' },
    teamB: { name: 'Australia', code: 'AUS', flag: '🇦🇺', score: '241/4', overs: '43.0' },
    runRate: '5.60',
    note: 'Verified historical result: Australia won by 6 wickets',
  },
];
