export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';

export interface JourneyPath {
  id: SkillLevel;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  estimatedTime: string;
  topics: string[];
  accent: 'green' | 'silver' | 'gold';
}

export interface CricketFormat {
  slug: string;
  aliasSlug?: string;
  name: string;
  shortName: string;
  overs: string;
  innings: string;
  duration: string;
  ballColor: string;
  kitColor: string;
  powerplay: string;
  fieldingRestrictions: string;
  drawPossible: string;
  matchStructure: string;
  strategySummary: string;
  category: 'International' | 'Domestic' | 'Franchise';
  summary: string;
  description: string;
  keyRules: string[];
  iconicFact: string;
  paceRating: number;
  strategyRating: number;
}

export interface UniverseCategory {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  keyConcepts: {
    term: string;
    explanation: string;
  }[];
  proTip: string;
}

export interface CareerMilestone {
  year: string;
  title: string;
  detail: string;
}

export interface PlayerProfile {
  slug: string;
  name: string;
  country: string;
  countryCode: string;
  flag: string;
  role: string;
  era: string;
  jerseyNumber: number;
  accentColor: string;
  nickname: string;
  tagline: string;
  bio: string;
  stats: {
    matches: number;
    runs?: number;
    wickets?: number;
    average: string;
    strikeRate?: string;
    centuries?: number;
    halfCenturies?: number;
    bestFigure?: string;
  };
  formatBreakdown: {
    format: string;
    runs: number;
    wickets: number;
    matches: number;
  }[];
  careerTimeline?: CareerMilestone[];
  recordsHeld?: string[];
  majorAchievements?: string[];
  iconicMoments: string[];
}

export interface FamousPerformance {
  slug: string;
  title: string;
  player: string;
  country: string;
  discipline: 'Batting' | 'Bowling';
  format: 'Test' | 'ODI' | 'T20I';
  statLine: string;
  opposition: string;
  venue: string;
  year: string;
  matchContext: string;
  significance: string;
  highlights: string[];
}

export interface RecordEntryItem {
  id: string;
  category:
    | 'Batting'
    | 'Bowling'
    | 'Fielding'
    | 'Team'
    | 'World Cup'
    | 'T20 League'
    | 'Partnership';
  format: 'Test' | 'ODI' | 'T20I' | 'T20 League' | 'All-Format';
  title: string;
  holder: string;
  country: string;
  value: string;
  numericValue: number;
  detail: string;
}

export interface TournamentWinner {
  year: string;
  champion: string;
  runnerUp: string;
  host: string;
  finalInfo: string;
}

export interface Tournament {
  slug: string;
  name: string;
  shortName: string;
  format: string;
  formatType: 'Test' | 'ODI' | 'T20' | '100-Ball';
  founded: string;
  frequency: string;
  tier: 'ICC Global' | 'Continental' | 'Franchise' | "Women's Global";
  categoryGroup: 'International' | 'Franchise';
  currentChampions: string;
  mostSuccessful: string;
  description: string;
  rulesSummary: string;
  participatingTeams: string[];
  previousWinners: TournamentWinner[];
  championshipRecords: string[];
  famousMatches: string[];
  legendaryPlayers: string[];
  tournamentStats: { label: string; value: string }[];
  highlights: string[];
}

export interface CricketRecord {
  slug: string;
  title: string;
  category: 'Batting' | 'Bowling' | 'Team & Partnership';
  headlineStat: string;
  holder: string;
  country: string;
  context: string;
  description: string;
  topEntries: {
    rank: number;
    player: string;
    country: string;
    value: string;
    numericValue: number;
    detail: string;
  }[];
}

export interface LearnLesson {
  id: string;
  level: SkillLevel;
  title: string;
  duration: string;
  summary: string;
  keyTakeaways: string[];
  visualAnalogy: string;
}

// Stage 2 Learning Hub Types
export interface BeginnerConcept {
  id: string;
  title: string;
  category: 'Core Game' | 'Scoring' | 'Match Flow' | 'Tactics';
  simpleSummary: string;
  whatItMeans: string;
  howItWorks: string;
  whyItMatters: string;
  realExample: string;
  relatedConcepts: string[];
}

export interface FieldingPosition {
  id: string;
  name: string;
  zone: 'Close Catching' | 'Off Side Ring' | 'Leg Side Ring' | 'Boundary';
  coords: [number, number, number]; // x, y, z in 3D stadium space
  whereStands: string;
  responsibilities: string;
  whyUsed: string;
  example: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: 'Bat and Ball' | 'Protective Equipment' | 'Other Equipment';
  purpose: string;
  howUsed: string;
  interestingFact: string;
  color: string;
}

export interface RuleItem {
  id: string;
  name: string;
  category: 'Dismissals' | 'Deliveries and Extras' | 'Match Rules';
  shortSummary: string;
  howItWorks: string;
  whyItMatters: string;
  example: string;
  conditions?: string[];
  animationType?: 'bowled' | 'caught' | 'lbw' | 'runout' | 'stumped';
}

export interface BattingShot {
  id: string;
  name: string;
  type: 'Classical' | 'Aggressive' | 'Innovative';
  explanation: string;
  whenToPlay: string;
  ballPosition: string;
  technique: string;
  proExample: string;
  angleDeg: number; // 0 = straight down ground, + = off side, - = leg side
  lofted: boolean;
}

export interface BowlingDelivery {
  id: string;
  name: string;
  discipline: 'Fast Bowling' | 'Spin Bowling';
  grip: string;
  seamOrSpin: string;
  movement: string;
  strategy: string;
  curveX: number; // lateral curve for trajectory animation
  bounceZ: number; // 0 = yorker, 0.5 = good length, 0.85 = bouncer
  bounceHeight: number;
  speedLabel: string;
}

export interface FieldingSkill {
  id: string;
  name: string;
  discipline: 'Fielding' | 'Wicketkeeping';
  explanation: string;
  technique: string;
  whyItMatters: string;
  example: string;
}

export interface HistoryMilestone {
  year: string;
  era: string;
  title: string;
  summary: string;
  significance: string;
  keyFact: string;
}

export interface QuizQuestion {
  id: number;
  level: SkillLevel;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}
