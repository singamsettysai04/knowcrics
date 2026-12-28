import { JourneyPath, LearnLesson } from '../types/cricket';

export const JOURNEY_PATHS: JourneyPath[] = [
  {
    id: 'beginner',
    step: '01',
    title: 'I am new to cricket.',
    subtitle: 'Zero Experience Needed',
    description:
      'Start from absolute scratch. Understand what a bat, ball, wicket, run, and over mean in plain, visual language—no confusing jargon.',
    estimatedTime: '10 min read',
    topics: ['The 22-Yard Pitch', 'How Runs Are Scored', 'How a Batter Gets Out', 'Overs & Innings'],
    accent: 'green',
  },
  {
    id: 'intermediate',
    step: '02',
    title: 'I understand cricket basics.',
    subtitle: 'Build Tactical Fluency',
    description:
      'Connect the dots between field placements, bowling variations, powerplays, and why different formats demand completely different mindsets.',
    estimatedTime: '15 min read',
    topics: ['Spin vs. Pace Bowling', 'Powerplays & Death Overs', 'Reading the Scorecard', 'DRS & Umpire Signals'],
    accent: 'silver',
  },
  {
    id: 'advanced',
    step: '03',
    title: 'I want advanced cricket knowledge.',
    subtitle: 'Master Strategy & Analytics',
    description:
      'Explore reverse swing, pitch deterioration, wagon wheels, strike-rate vs. average trade-offs, and match-winning captaincy.',
    estimatedTime: '20 min read',
    topics: ['Reverse Swing Physics', 'Fielding Traps & Matchups', 'Expected Runs & Strike Rate', 'Test Declaration Tactics'],
    accent: 'gold',
  },
];

export const LEARN_LESSONS: LearnLesson[] = [
  {
    id: 'pitch-and-wickets',
    level: 'beginner',
    title: 'The Pitch, Stumps & Objective of Cricket',
    duration: '3 min',
    summary:
      'Cricket is a bat-and-ball duel between two teams of 11 players. One team bats to score runs while the other bowls and fields to dismiss them.',
    keyTakeaways: [
      'Action centers on a 22-yard rectangular clay strip called the pitch.',
      'At each end stand 3 wooden stumps topped by 2 small bails—together called a wicket.',
      'Two batters stand at opposite ends; one faces the bowler while the other waits at the non-striker end.',
    ],
    visualAnalogy:
      'Think of it like baseball’s pitcher-vs-batter duel, except the batter protects a wooden target behind them and can hit the ball 360 degrees around the stadium.',
  },
  {
    id: 'scoring-runs',
    level: 'beginner',
    title: 'How Runs, Boundaries & Overs Work',
    duration: '4 min',
    summary:
      'Every time a batter hits the ball, they can run between the two sets of stumps to score 1, 2, or 3 runs—or hit it to the boundary rope for 4 or 6.',
    keyTakeaways: [
      '4 Runs: The ball bounces on the grass before crossing the boundary rope.',
      '6 Runs: The ball flies over the boundary rope on the full without bouncing.',
      '1 Over = 6 legal deliveries bowled by one bowler from one end.',
    ],
    visualAnalogy:
      'A 6 is cricket’s equivalent of a home run, while running between the wickets is like sprinting between bases—except both batters swap ends simultaneously.',
  },
  {
    id: 'ways-out',
    level: 'beginner',
    title: 'How Batters Get Out (The Big 4 Dismissals)',
    duration: '4 min',
    summary:
      'A batting team has 10 wickets (outs) per innings. Once 10 batters are out, the innings ends.',
    keyTakeaways: [
      'Bowled: The ball hits the stumps and dislodges the bails.',
      'Caught: A fielder catches the hit ball before it touches the ground.',
      'LBW (Leg Before Wicket): The batter’s leg blocks a ball that would have hit the stumps.',
      'Run Out: A fielder hits the stumps before the batter reaches the crease.',
    ],
    visualAnalogy:
      'Imagine guarding a goal with a wooden bat—if the ball sneaks past your bat or you hit it into a defender’s hands on the full, you’re out.',
  },
  {
    id: 'pace-vs-spin',
    level: 'intermediate',
    title: 'Pace Bowling vs. Spin Bowling',
    duration: '5 min',
    summary:
      'Bowlers attack using either raw speed and air movement (pace) or sharp wrist/finger revolutions that make the ball turn off the pitch (spin).',
    keyTakeaways: [
      'Fast bowlers deliver at 135–155 km/h using seam and swing.',
      'Spinners bowl at 75–95 km/h, using revolutions to make the ball drift and turn.',
      'Yorker, bouncer, googly, and doosra are signature tactical weapons.',
    ],
    visualAnalogy:
      'Pace bowling is like a 95 mph curving fastball; spin bowling is like a sharp-breaking curveball that also bounces sideways off the ground.',
  },
  {
    id: 'powerplays-and-phases',
    level: 'intermediate',
    title: 'Match Phases: Powerplay, Middle & Death Overs',
    duration: '5 min',
    summary:
      'Limited-overs cricket is divided into tactical phases where fielding restrictions force different risk-reward strategies.',
    keyTakeaways: [
      'Powerplay (Overs 1–6 in T20): Only 2 fielders allowed outside the 30-yard circle, encouraging aggressive batting.',
      'Middle Overs: Spinners control the tempo while batters rotate strike.',
      'Death Overs (Overs 16–20 in T20): Yorkers and slower balls battle power-hitting.',
    ],
    visualAnalogy:
      'It’s like the opening sprint, tactical midfield battle, and final two-minute drill of a championship game.',
  },
  {
    id: 'reverse-swing',
    level: 'advanced',
    title: 'Aerodynamics of Swing & Reverse Swing',
    duration: '6 min',
    summary:
      'As one side of a leather cricket ball is polished shiny and the other roughens, asymmetric airflow bends the ball’s trajectory mid-flight.',
    keyTakeaways: [
      'Conventional swing happens early with a newer ball at 130+ km/h.',
      'Reverse swing occurs with an older ball at high pace, swinging toward the shiny side unexpectedly.',
      'Seam angle and wrist position dictate whether the ball moves late or early.',
    ],
    visualAnalogy:
      'Pure fluid dynamics in motion—like a dimpled golf ball vs. smooth surface creating differential air pressure.',
  },
  {
    id: 'captaincy-matchups',
    level: 'advanced',
    title: 'Data-Driven Matchups & Test Declarations',
    duration: '7 min',
    summary:
      'Modern captains combine pitch reading, left-right batting matchups, and win-probability models to set traps and declare innings.',
    keyTakeaways: [
      'Matchups pair specific bowler types (e.g., leg-spin vs. left-hander) against batter weaknesses.',
      'Test declarations sacrifice extra runs to buy time to bowl the opponent out.',
      'Pitch wear over 5 days transforms batting paradise into a turning minefield.',
    ],
    visualAnalogy:
      'Grandmaster chess played at 145 km/h over five days or twenty explosive overs.',
  },
];
