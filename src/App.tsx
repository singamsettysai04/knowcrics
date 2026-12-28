import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { LearnDashboardPage } from './pages/learn/LearnDashboardPage';
import { BasicsPage } from './pages/learn/BasicsPage';
import { CricketGroundPage } from './pages/learn/CricketGroundPage';
import { EquipmentPage } from './pages/learn/EquipmentPage';
import { RulesPage } from './pages/learn/RulesPage';
import { BattingPage } from './pages/learn/BattingPage';
import { BowlingPage } from './pages/learn/BowlingPage';
import { FieldingPage } from './pages/learn/FieldingPage';
import { HistoryPage } from './pages/learn/HistoryPage';
import { QuizPage } from './pages/learn/QuizPage';
import { FormatsPage } from './pages/FormatsPage';
import { UniversePage } from './pages/UniversePage';
import { PlayersPage } from './pages/PlayersPage';
import { PlayerDetailPage } from './pages/PlayerDetailPage';
import { TournamentsPage } from './pages/TournamentsPage';
import { RecordsPage } from './pages/RecordsPage';
import { PerformancesPage } from './pages/PerformancesPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { StadiumPage } from './pages/StadiumPage';
import { LiveMatchesPage } from './pages/LiveMatchesPage';
import { MatchDetailPage } from './pages/MatchDetailPage';
import { LiveTvPage } from './pages/LiveTvPage';
import { AdminLiveTvPage } from './pages/AdminLiveTvPage';
import { ComparePlayersPage } from './pages/ComparePlayersPage';
import { MomentsPage } from './pages/MomentsPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

const PAGE_TITLES: Record<string, string> = {
  '/': 'KNOWCRICS — Every Ball. Every Format. Every Legend. Every Story.',
  '/stadium': 'Interactive 3D Stadium — KNOWCRICS',
  '/live-scores': 'Live Cricket Matches — KNOWCRICS',
  '/live-matches': 'Live Cricket Matches — KNOWCRICS',
  '/live-tv': 'Live TV & Official Streams — KNOWCRICS',
  '/watch': 'Watch Cricket — KNOWCRICS',
  '/admin/live-tv': 'Admin Video Management — KNOWCRICS',
  '/compare': 'Player Comparison Studio — KNOWCRICS',
  '/moments': 'Legendary Cricket Moments — KNOWCRICS',
  '/learn': 'Learning Hub & Dashboard — KNOWCRICS',
  '/learn/basics': 'Cricket Basics for Beginners — KNOWCRICS',
  '/learn/cricket-ground': 'Interactive 3D Cricket Ground — KNOWCRICS',
  '/learn/equipment': 'Cricket Equipment Explorer — KNOWCRICS',
  '/learn/rules': 'Cricket Rules & Dismissals — KNOWCRICS',
  '/learn/batting': 'Batting Masterclass — KNOWCRICS',
  '/learn/bowling': 'Bowling Masterclass — KNOWCRICS',
  '/learn/fielding': 'Fielding & Wicketkeeping — KNOWCRICS',
  '/learn/history': 'Cricket History Timeline — KNOWCRICS',
  '/learn/quiz': 'Cricket Quiz Arena — KNOWCRICS',
  '/formats': 'Cricket Formats & Comparison — KNOWCRICS',
  '/universe': 'Cricket Universe — KNOWCRICS',
  '/players': 'Hall of Legends — KNOWCRICS',
  '/tournaments': 'Tournaments & World Cups Hub — KNOWCRICS',
  '/records': 'Cricket Records Hub — KNOWCRICS',
  '/performances': 'Famous Cricket Performances — KNOWCRICS',
  '/statistics': 'Cricket Statistics Dashboard — KNOWCRICS',
  '/about': 'About KnowCrics — KNOWCRICS',
};

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title =
      PAGE_TITLES[pathname] ||
      (pathname.startsWith('/players/')
        ? 'Player Profile — KNOWCRICS'
        : pathname.startsWith('/tournaments/')
        ? 'Tournament Details — KNOWCRICS'
        : pathname.startsWith('/formats/')
        ? 'Format Guide — KNOWCRICS'
        : pathname.startsWith('/records/')
        ? 'Record Book — KNOWCRICS'
        : pathname.startsWith('/performances/')
        ? 'Historic Performance — KNOWCRICS'
        : 'KNOWCRICS — Cricket Education Platform');

    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const [lowPower3D, setLowPower3D] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#04070D] text-slate-100">
      <ScrollToTop />
      <Navbar
        lowPower3D={lowPower3D}
        onToggle3D={() => setLowPower3D((prev) => !prev)}
      />
      <main className="flex-1">
        <ErrorBoundary>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage lowPower3D={lowPower3D} />} />
              <Route path="/stadium" element={<StadiumPage />} />
              <Route path="/live-scores" element={<LiveMatchesPage />} />
              <Route path="/live-matches" element={<LiveMatchesPage />} />
              <Route path="/live-matches/:id" element={<MatchDetailPage />} />
              <Route path="/live-tv" element={<LiveTvPage />} />
              <Route path="/watch" element={<LiveTvPage />} />
              <Route path="/admin/live-tv" element={<AdminLiveTvPage />} />
              <Route path="/compare" element={<ComparePlayersPage />} />
              <Route path="/moments" element={<MomentsPage />} />
              <Route path="/learn" element={<LearnDashboardPage />} />
              <Route path="/learn/basics" element={<BasicsPage />} />
              <Route path="/learn/cricket-ground" element={<CricketGroundPage />} />
              <Route path="/learn/equipment" element={<EquipmentPage />} />
              <Route path="/learn/rules" element={<RulesPage />} />
              <Route path="/learn/batting" element={<BattingPage />} />
              <Route path="/learn/bowling" element={<BowlingPage />} />
              <Route path="/learn/fielding" element={<FieldingPage />} />
              <Route path="/learn/history" element={<HistoryPage />} />
              <Route path="/learn/quiz" element={<QuizPage />} />
              <Route path="/formats" element={<FormatsPage />} />
              <Route path="/formats/:slug" element={<FormatsPage />} />
              <Route path="/universe" element={<UniversePage />} />
              <Route path="/universe/:slug" element={<UniversePage />} />
              <Route path="/players" element={<PlayersPage />} />
              <Route path="/players/:slug" element={<PlayerDetailPage />} />
              <Route path="/tournaments" element={<TournamentsPage />} />
              <Route path="/tournaments/:slug" element={<TournamentsPage />} />
              <Route path="/records" element={<RecordsPage />} />
              <Route path="/records/:slug" element={<RecordsPage />} />
              <Route path="/performances" element={<PerformancesPage />} />
              <Route path="/performances/:slug" element={<PerformancesPage />} />
              <Route path="/statistics" element={<StatisticsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
