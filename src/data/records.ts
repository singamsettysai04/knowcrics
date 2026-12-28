import { CricketRecord } from '../types/cricket';

export const CRICKET_RECORDS: CricketRecord[] = [
  {
    slug: 'greatest-batting-knocks',
    title: 'Greatest Batting Knocks',
    category: 'Batting',
    headlineStat: '153* & 270*',
    holder: 'Brian Lara / Kusal Perera',
    country: 'WI / SL',
    context: 'Match-Defining Innings Under Extreme Pressure',
    description:
      'Numbers alone never tell the full story. These are the innings played on treacherous pitches, against lethal bowling attacks, that turned impossible chases into immortality.',
    topEntries: [
      { rank: 1, player: 'Brian Lara (153* vs AUS)', country: 'WI', value: '153*', numericValue: 153, detail: 'Bridgetown 1999 — 1-wicket miracle chase' },
      { rank: 2, player: 'Kusal Perera (153* vs RSA)', country: 'SL', value: '153*', numericValue: 153, detail: 'Durban 2019 — Greatest away Test chase' },
      { rank: 3, player: 'Ben Stokes (135* vs AUS)', country: 'ENG', value: '135*', numericValue: 135, detail: 'Headingley 2019 — Ashes rescue' },
      { rank: 4, player: 'VVS Laxman (281 vs AUS)', country: 'IND', value: '281', numericValue: 281, detail: 'Eden Gardens 2001 — Following on victory' },
    ],
  },
  {
    slug: 'best-bowling-figures',
    title: 'Best Bowling Figures',
    category: 'Bowling',
    headlineStat: '10/53',
    holder: 'Jim Laker',
    country: 'ENG',
    context: 'All 10 Wickets in a Single Test Innings',
    description:
      'Taking all 10 opposition wickets in a single innings is cricket’s rarest bowling feat—achieved only three times in 147 years of Test history.',
    topEntries: [
      { rank: 1, player: 'Jim Laker (vs AUS, 1956)', country: 'ENG', value: '10/53', numericValue: 10, detail: '19 wickets in the entire match' },
      { rank: 2, player: 'Anil Kumble (vs PAK, 1999)', country: 'IND', value: '10/74', numericValue: 10, detail: 'Delhi — Famous Feroz Shah Kotla spell' },
      { rank: 3, player: 'Ajaz Patel (vs IND, 2021)', country: 'NZ', value: '10/119', numericValue: 10, detail: 'Wankhede — Mumbai-born Kiwi spinner' },
      { rank: 4, player: 'Chaminda Vaas (ODI vs ZIM)', country: 'SL', value: '8/19', numericValue: 8, detail: 'Best-ever ODI bowling figures' },
    ],
  },
  {
    slug: 'most-runs',
    title: 'Most Runs',
    category: 'Batting',
    headlineStat: '34,357',
    holder: 'Sachin Tendulkar',
    country: 'IND',
    context: 'All-Time International Runs (Tests + ODIs + T20Is)',
    description:
      'Longevity, adaptability across continents, and hunger for runs separate the legends from the merely great.',
    topEntries: [
      { rank: 1, player: 'Sachin Tendulkar', country: 'IND', value: '34,357', numericValue: 34357, detail: '664 Matches • 100 Centuries' },
      { rank: 2, player: 'Kumar Sangakkara', country: 'SL', value: '28,016', numericValue: 28016, detail: '594 Matches • 63 Centuries' },
      { rank: 3, player: 'Ricky Ponting', country: 'AUS', value: '27,483', numericValue: 27483, detail: '560 Matches • 71 Centuries' },
      { rank: 4, player: 'Virat Kohli', country: 'IND', value: '27,300+', numericValue: 27300, detail: 'Active • 81 Centuries' },
    ],
  },
  {
    slug: 'most-wickets',
    title: 'Most Wickets',
    category: 'Bowling',
    headlineStat: '1,347',
    holder: 'Muttiah Muralitharan',
    country: 'SL',
    context: 'All-Time International Wickets',
    description:
      'The greatest wicket-takers hunted batters across eras, formats, and conditions with relentless precision.',
    topEntries: [
      { rank: 1, player: 'Muttiah Muralitharan', country: 'SL', value: '1,347', numericValue: 1347, detail: '800 Test • 534 ODI • 13 T20I' },
      { rank: 2, player: 'Shane Warne', country: 'AUS', value: '1,001', numericValue: 1001, detail: '708 Test • 293 ODI' },
      { rank: 3, player: 'James Anderson', country: 'ENG', value: '991', numericValue: 991, detail: '704 Test Wickets (Most by a Pacer)' },
      { rank: 4, player: 'Anil Kumble', country: 'IND', value: '956', numericValue: 956, detail: '619 Test • 337 ODI' },
    ],
  },
  {
    slug: 'fastest-centuries',
    title: 'Fastest Centuries',
    category: 'Batting',
    headlineStat: '31 Balls',
    holder: 'AB de Villiers',
    country: 'RSA',
    context: 'Fastest ODI Hundred in History',
    description:
      'Explosive power-hitting where batters turn international bowling attacks into boundary practice.',
    topEntries: [
      { rank: 1, player: 'AB de Villiers (ODI vs WI)', country: 'RSA', value: '31 balls', numericValue: 31, detail: 'Johannesburg 2015 — 149 off 44 balls' },
      { rank: 2, player: 'Corey Anderson (ODI vs WI)', country: 'NZ', value: '36 balls', numericValue: 36, detail: 'Queenstown 2014' },
      { rank: 3, player: 'Shahid Afridi (ODI vs SL)', country: 'PAK', value: '37 balls', numericValue: 37, detail: 'Nairobi 1996 — Held record for 17 years' },
      { rank: 4, player: 'David Miller (T20I vs BAN)', country: 'RSA', value: '35 balls', numericValue: 35, detail: 'Joint-fastest Full Member T20I ton' },
    ],
  },
  {
    slug: 'highest-individual-scores',
    title: 'Highest Individual Scores',
    category: 'Batting',
    headlineStat: '400*',
    holder: 'Brian Lara',
    country: 'WI',
    context: 'Highest Test Innings Score Ever Recorded',
    description:
      'Monumental innings of concentration and stamina that pushed the boundaries of what seemed possible.',
    topEntries: [
      { rank: 1, player: 'Brian Lara (Test vs ENG)', country: 'WI', value: '400*', numericValue: 400, detail: 'Antigua 2004 — 582 balls' },
      { rank: 2, player: 'Matthew Hayden (Test vs ZIM)', country: 'AUS', value: '380', numericValue: 380, detail: 'Perth 2003' },
      { rank: 3, player: 'Rohit Sharma (ODI vs SL)', country: 'IND', value: '264', numericValue: 264, detail: 'Kolkata 2014 — Highest ODI Score' },
      { rank: 4, player: 'Aaron Finch (T20I vs ZIM)', country: 'AUS', value: '172', numericValue: 172, detail: 'Harare 2018 — Highest T20I Score' },
    ],
  },
  {
    slug: 'hat-tricks',
    title: 'Hat-Tricks',
    category: 'Bowling',
    headlineStat: '3 in 3',
    holder: 'Lasith Malinga & Legends',
    country: 'SL / Global',
    context: 'Three Wickets on Three Consecutive Balls',
    description:
      'The ultimate momentum swing in cricket—when a bowler dismantles three batters in three straight deliveries.',
    topEntries: [
      { rank: 1, player: 'Lasith Malinga', country: 'SL', value: '5 Int. Hat-Tricks', numericValue: 5, detail: 'Includes 4 wickets in 4 balls twice!' },
      { rank: 2, player: 'Wasim Akram', country: 'PAK', value: '4 Int. Hat-Tricks', numericValue: 4, detail: '2 in Tests, 2 in ODIs' },
      { rank: 3, player: 'Chaminda Vaas', country: 'SL', value: 'First 3 Balls of WC Match', numericValue: 3, detail: '2003 World Cup vs Bangladesh' },
      { rank: 4, player: 'Jasprit Bumrah', country: 'IND', value: 'Test vs WI (2019)', numericValue: 3, detail: '3rd Indian to take a Test hat-trick' },
    ],
  },
  {
    slug: 'historic-partnerships',
    title: 'Historic Partnerships',
    category: 'Team & Partnership',
    headlineStat: '624 Runs',
    holder: 'Sangakkara & Jayawardene',
    country: 'SL',
    context: 'Highest Partnership in Test Cricket History',
    description:
      'Cricket is a team game at heart—these monumental stands forged unbreakable bonds at the crease.',
    topEntries: [
      { rank: 1, player: 'Sangakkara & Jayawardene (Test)', country: 'SL', value: '624 runs', numericValue: 624, detail: 'vs South Africa, Colombo 2006' },
      { rank: 2, player: 'Gayle & Samuels (ODI)', country: 'WI', value: '372 runs', numericValue: 372, detail: 'vs Zimbabwe, 2015 World Cup' },
      { rank: 3, player: 'Laxman & Dravid (Test)', country: 'IND', value: '376 runs', numericValue: 376, detail: 'vs Australia, Eden Gardens 2001' },
      { rank: 4, player: 'Zazai & Usman Ghani (T20I)', country: 'AFG', value: '236 runs', numericValue: 236, detail: 'Highest T20I opening stand' },
    ],
  },
];
