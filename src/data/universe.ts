import { UniverseCategory } from '../types/cricket';

export const UNIVERSE_CATEGORIES: UniverseCategory[] = [
  {
    slug: 'batting',
    title: 'Batting',
    tagline: 'Timing, Footwork & 360° Shot-Making',
    description:
      'Batting is the art of defending your stumps while scoring runs into gaps around the 360-degree field. From classical cover drives to audacious scoop shots, great batters blend balance, judgment, and power.',
    iconName: 'Sword',
    keyConcepts: [
      { term: 'Cover Drive', explanation: 'An elegant front-foot stroke sent racing through the off-side covers.' },
      { term: 'Pull & Hook', explanation: 'Aggressive horizontal-bat shots attacking short-pitched deliveries.' },
      { term: 'Sweep & Reverse Sweep', explanation: 'Low-stance shots used to disrupt spin bowlers’ lengths.' },
      { term: 'Strike Rotation', explanation: 'Working the ball into gaps for singles and twos to keep scoreboard pressure off.' },
    ],
    proTip: 'Watch the bowler’s hand, not just the pitch—reading release angle gives you milliseconds of extra reaction time.',
  },
  {
    slug: 'bowling',
    title: 'Bowling',
    tagline: 'Speed, Seam, Swing & Deceptive Spin',
    description:
      'Unlike throwing in baseball, cricket bowlers must keep their arm straight while propelling the ball at up to 155 km/h or spinning it sharply off the turf.',
    iconName: 'Zap',
    keyConcepts: [
      { term: 'Yorker', explanation: 'A delivery pitched right at the batter’s toes, notoriously hard to hit.' },
      { term: 'Outswinger / Inswinger', explanation: 'Aerodynamic movement curving the ball away from or into the batter.' },
      { term: 'Googly', explanation: 'A wrist-spinner’s surprise delivery that turns the opposite way to normal.' },
      { term: 'Maiden Over', explanation: 'An entire 6-ball over where the batting side scores zero runs.' },
    ],
    proTip: 'Great bowlers hunt in pairs—building pressure from one end forces mistakes at the other.',
  },
  {
    slug: 'fielding',
    title: 'Fielding',
    tagline: 'Anticipation, Reflexes & Athletic Saves',
    description:
      'Ten fielders surround the pitch in strategic formations—from close-in slip catchers inches from the edge to boundary riders saving sixes with mid-air dives.',
    iconName: 'Shield',
    keyConcepts: [
      { term: 'Slips & Gully', explanation: 'Close catchers positioned behind the batter to grab thin edges.' },
      { term: '30-Yard Circle', explanation: 'Inner ring used to enforce Powerplay fielding restrictions.' },
      { term: 'Direct Hit', explanation: 'Throwing down the stumps directly from the outfield for a Run Out.' },
      { term: 'Relay Catch', explanation: 'A fielder parrying a six back inside the rope for a teammate to catch.' },
    ],
    proTip: 'Runs saved in the field count just as much on the scoreboard as runs scored with the bat.',
  },
  {
    slug: 'wicketkeeping',
    title: 'Wicketkeeping',
    tagline: 'The Quiet General Behind the Stumps',
    description:
      'Standing crouched behind the stumps with padded gloves, the wicketkeeper is involved in almost every ball—collecting fast deliveries, effecting lightning stumpings, and guiding field angles.',
    iconName: 'Hand',
    keyConcepts: [
      { term: 'Stumping', explanation: 'Knocking off the bails when a batter steps out of their crease and misses.' },
      { term: 'Standing Up / Back', explanation: 'Positioning close to the stumps for spinners or deeper for fast bowlers.' },
      { term: 'Bye', explanation: 'Runs scored if the ball passes both batter and wicketkeeper.' },
      { term: 'DRS Consultation', explanation: 'Keepers have the best angle to advise the captain on caught-behind reviews.' },
    ],
    proTip: 'Soft hands and quiet footwork allow top keepers to absorb 150 km/h deliveries effortlessly.',
  },
  {
    slug: 'cricket-rules',
    title: 'Cricket Rules',
    tagline: 'Laws, Extras, Powerplays & DRS',
    description:
      'Governed by the 42 Laws of Cricket maintained by the MCC, the rules balance fair competition between bat and ball—including extras, no-balls, and video review technology.',
    iconName: 'BookOpen',
    keyConcepts: [
      { term: 'Wide & No-Ball', explanation: 'Illegal deliveries that award 1 extra run and must be re-bowled.' },
      { term: 'Free Hit', explanation: 'After a foot-fault No-Ball in white-ball cricket, the batter cannot be bowled or caught next ball.' },
      { term: 'DRS (Decision Review)', explanation: 'Ball-tracking & UltraEdge technology used to challenge on-field umpire calls.' },
      { term: 'Follow-On', explanation: 'In Tests, forcing a trailing team to bat again consecutively.' },
    ],
    proTip: 'Understanding "Extras" (Wides, No-Balls, Byes, Leg-Byes) instantly unlocks how scorecards add up.',
  },
  {
    slug: 'cricket-equipment',
    title: 'Cricket Equipment',
    tagline: 'Willow Bats, Leather Balls & Armor',
    description:
      'Modern cricket gear blends traditional English willow craftsmanship with aerospace-grade carbon fiber helmets, leg pads, and sensor-equipped smart balls.',
    iconName: 'Package',
    keyConcepts: [
      { term: 'English Willow Bat', explanation: 'Hand-crafted flat-faced blade prized for lightweight ping and balance.' },
      { term: 'Leather Cricket Ball', explanation: 'Cork-and-twine core wrapped in stitched leather weighing 155.9–163g.' },
      { term: 'Pads & Thigh Guard', explanation: 'High-density foam armor protecting legs against 150 km/h impacts.' },
      { term: 'Helmet & Grille', explanation: 'Titanium or steel faceguard engineered to withstand direct ball strikes.' },
    ],
    proTip: 'Notice the raised stitched seam on a cricket ball—that single ridge makes swing and spin possible.',
  },
  {
    slug: 'cricket-ground',
    title: 'Cricket Ground',
    tagline: '22 Yards, Outfield Geometry & Sight Screens',
    description:
      'Unlike standardized rectangular fields, every cricket stadium has unique boundary dimensions, pitch soil characteristics, and iconic sight screens.',
    iconName: 'Compass',
    keyConcepts: [
      { term: '22-Yard Pitch', explanation: 'The central strip where the ball bounces; its moisture and cracks dictate the match.' },
      { term: 'Popping Crease', explanation: 'The white line 4 feet in front of the stumps—batters must ground their bat behind it.' },
      { term: 'Sight Screen', explanation: 'Large white or black backdrop behind the bowler so batters clearly spot the ball.' },
      { term: 'Off Side vs. Leg Side', explanation: 'The two halves of the field relative to the batter’s stance.' },
    ],
    proTip: 'Melbourne’s MCG has huge boundaries favoring runners, while smaller grounds turn edges into sixes.',
  },
  {
    slug: 'cricket-terminology',
    title: 'Cricket Terminology',
    tagline: 'Decode Every Term Like a Pro',
    description:
      'From "Duck" to "Googly" and "Silly Mid-Off", cricket has the richest vocabulary in world sport. Master the essential terms in minutes.',
    iconName: 'MessageSquareQuote',
    keyConcepts: [
      { term: 'Duck / Golden Duck', explanation: 'Getting out for 0 runs (Golden Duck = out on your very first ball).' },
      { term: 'Century (100) & Half-Century (50)', explanation: 'Milestone scores celebrated by raising the bat to the crowd.' },
      { term: 'Hat-Trick', explanation: 'A bowler taking 3 wickets on 3 consecutive deliveries.' },
      { term: 'Net Run Rate (NRR)', explanation: 'Tiebreaker metric comparing scoring rate per over vs. conceding rate.' },
    ],
    proTip: 'Once you know what a Duck, Maiden, and Century mean, 80% of live commentary makes instant sense.',
  },
];
