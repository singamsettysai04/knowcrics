import { Link } from 'react-router-dom';
import {
  Sword,
  Zap,
  Shield,
  Hand,
  BookOpen,
  Package,
  Compass,
  MessageSquareQuote,
  Award,
  ArrowRight,
  GraduationCap,
  Radio,
  Scale,
  Flame,
  Sparkles,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { CricketCard } from '../components/CricketCard';
import { FormatCard } from '../components/FormatCard';
import { PlayerCard } from '../components/PlayerCard';
import { TournamentCard } from '../components/TournamentCard';
import { PageTransition } from '../components/PageTransition';
import { JOURNEY_PATHS } from '../data/journey';
import { CRICKET_FORMATS } from '../data/formats';
import { UNIVERSE_CATEGORIES } from '../data/universe';
import { LEGENDARY_PLAYERS } from '../data/players';
import { TOURNAMENTS } from '../data/tournaments';
import { CRICKET_RECORDS } from '../data/records';

const UNIVERSE_ICONS: Record<string, JSX.Element> = {
  Sword: <Sword className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
  Hand: <Hand className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  Package: <Package className="w-5 h-5" />,
  Compass: <Compass className="w-5 h-5" />,
  MessageSquareQuote: <MessageSquareQuote className="w-5 h-5" />,
};

export function HomePage({ lowPower3D }: { lowPower3D: boolean }) {
  return (
    <PageTransition>
      {/* B. HERO SECTION */}
      <HeroSection lowPower3D={lowPower3D} />

      {/* C. START YOUR CRICKET JOURNEY */}
      <section id="journey" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Start Your Cricket Journey"
          title="Choose Your Starting Line"
          description="Whether you have never seen a cricket ball bowled or want to master tactical matchups, pick your level and dive right in."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {JOURNEY_PATHS.map((path, idx) => (
            <CricketCard
              key={path.id}
              to={`/learn?level=${path.id}`}
              title={path.title}
              subtitle={`Level ${path.step} • ${path.subtitle}`}
              description={path.description}
              badge={path.estimatedTime}
              accent={path.accent}
              icon={<GraduationCap className="w-5 h-5" />}
              index={idx}
            />
          ))}
        </div>
      </section>

      {/* D. EXPLORE CRICKET FORMATS */}
      <section className="py-20 sm:py-24 border-t border-white/10 bg-[#070B12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Explore Cricket Formats"
              title="Seven Ways the Game Is Played"
              description="From five-day Test chess matches to 90-minute T10 sprints—every format changes the rules, pace, and strategy."
            />
            <Link
              to="/formats"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#00FF87] hover:text-emerald-300 shrink-0 mb-12"
            >
              <span>Compare All Formats</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {CRICKET_FORMATS.map((format, idx) => (
              <FormatCard key={format.slug} format={format} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* E. CRICKET UNIVERSE */}
      <section className="py-20 sm:py-24 border-t border-white/10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Cricket Universe"
          title="Every Pillar of the Sport"
          description="Explore the skills, laws, gear, ground geometry, and vocabulary that bring every delivery to life."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {UNIVERSE_CATEGORIES.map((cat, idx) => (
            <CricketCard
              key={cat.slug}
              to={`/universe/${cat.slug}`}
              title={cat.title}
              subtitle={cat.tagline}
              description={cat.description}
              icon={UNIVERSE_ICONS[cat.iconName] ?? <Compass className="w-5 h-5" />}
              index={idx}
            />
          ))}
        </div>
      </section>

      {/* F. LEGENDARY PLAYERS */}
      <section className="py-20 sm:py-24 border-t border-white/10 bg-[#070B12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Hall of Legends"
              title="Icons Who Defined Cricket"
              description="Meet the batters, bowlers, captains, and all-rounders whose records and courage shaped cricket history."
              accent="gold"
            />
            <Link
              to="/players"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#F5C451] hover:text-amber-300 shrink-0 mb-12"
            >
              <span>View All Legends</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {LEGENDARY_PLAYERS.map((player, idx) => (
              <PlayerCard key={player.slug} player={player} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* G. TOURNAMENT UNIVERSE */}
      <section className="py-20 sm:py-24 border-t border-white/10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Tournament Universe"
            title="Where Championships Are Won"
            description="From World Cups to global franchise leagues—explore the stages where cricket’s greatest rivalries unfold."
          />
          <Link
            to="/tournaments"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#00FF87] hover:text-emerald-300 shrink-0 mb-12"
          >
            <span>All Tournaments</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOURNAMENTS.map((tournament, idx) => (
            <TournamentCard key={tournament.slug} tournament={tournament} index={idx} />
          ))}
        </div>
      </section>

      {/* H. RECORDS AND ACHIEVEMENTS */}
      <section className="py-20 sm:py-24 border-t border-white/10 bg-[#070B12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Records & Achievements"
              title="Numbers Carved in History"
              description="Unbreakable batting marathons, 10-wicket spells, lightning centuries, and historic partnerships."
              accent="gold"
            />
            <Link
              to="/records"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#F5C451] hover:text-amber-300 shrink-0 mb-12"
            >
              <span>Explore Record Books</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CRICKET_RECORDS.map((rec, idx) => (
              <CricketCard
                key={rec.slug}
                to={`/records/${rec.slug}`}
                title={rec.title}
                subtitle={`${rec.headlineStat} • ${rec.holder}`}
                description={rec.description}
                badge={rec.category}
                accent="gold"
                icon={<Award className="w-5 h-5 text-[#F5C451]" />}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* I. INTERACTIVE ARENA & LATEST HIGHLIGHTS */}
      <section className="py-20 sm:py-24 border-t border-white/10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience KnowCrics"
          title="Interactive Stadium, Live Center & Studio Tools"
          description="Jump directly into our flagship 3D arena, match center, player comparison studio, and legendary moments gallery."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <CricketCard
            to="/stadium"
            title="3D Cricket Stadium"
            subtitle="Interactive Arena"
            description="Orbit a Day/Night stadium with floodlights, animated scoreboard, and 3D bat, ball & stumps."
            badge="3D"
            icon={<Sparkles className="w-5 h-5" />}
            index={0}
          />
          <CricketCard
            to="/live-scores"
            title="Live Scores Center"
            subtitle="Match Updates"
            description="Track live demo fixtures, upcoming schedules, and verified World Cup final results."
            badge="Demo + Guide"
            accent="gold"
            icon={<Radio className="w-5 h-5 text-[#F5C451]" />}
            index={1}
          />
          <CricketCard
            to="/compare"
            title="Player Comparison Studio"
            subtitle="Head-to-Head"
            description="Search and compare two legends across batting, bowling, achievements, and formats."
            badge="Charts"
            icon={<Scale className="w-5 h-5" />}
            index={2}
          />
          <CricketCard
            to="/moments"
            title="Legendary Moments"
            subtitle="Historic Gallery"
            description="Relive iconic World Cup finals, miracle chases, and 10-wicket bowling spells."
            badge="Verified"
            accent="gold"
            icon={<Flame className="w-5 h-5 text-[#F5C451]" />}
            index={3}
          />
        </div>
      </section>
    </PageTransition>
  );
}
