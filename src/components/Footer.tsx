import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#04070D] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block font-display text-2xl font-black tracking-wider text-white">
              KNOW<span className="text-[#00FF87]">CRICS</span>
            </Link>
            <p className="text-sm text-[#F5C451] font-medium">
              Every Ball. Every Format. Every Legend. Every Story.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              An interactive 3D cricket education and exploration platform built to make the world’s second-largest sport accessible, visual, and unforgettable for everyone.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-300 mb-4">
              Explore Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/learn" className="hover:text-[#00FF87] transition-colors">
                  Learning Hub
                </Link>
              </li>
              <li>
                <Link to="/formats" className="hover:text-[#00FF87] transition-colors">
                  Cricket Formats
                </Link>
              </li>
              <li>
                <Link to="/players" className="hover:text-[#00FF87] transition-colors">
                  Players
                </Link>
              </li>
              <li>
                <Link to="/tournaments" className="hover:text-[#00FF87] transition-colors">
                  Tournaments
                </Link>
              </li>
              <li>
                <Link to="/records" className="hover:text-[#00FF87] transition-colors">
                  Records
                </Link>
              </li>
            </ul>
          </div>

          {/* Knowledge */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-300 mb-4">
              Cricket Universe
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/universe/batting" className="hover:text-[#00FF87] transition-colors">
                  Batting & Shot-Making
                </Link>
              </li>
              <li>
                <Link to="/universe/bowling" className="hover:text-[#00FF87] transition-colors">
                  Pace & Spin Bowling
                </Link>
              </li>
              <li>
                <Link to="/universe/cricket-rules" className="hover:text-[#00FF87] transition-colors">
                  Laws & Rules
                </Link>
              </li>
              <li>
                <Link to="/statistics" className="hover:text-[#00FF87] transition-colors">
                  Analytics & Statistics
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Info */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-300 mb-4">
              Information
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/about" className="hover:text-[#00FF87] transition-colors">
                  About KnowCrics
                </Link>
              </li>
              <li>
                <Link to="/about#contact" className="hover:text-[#00FF87] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/about#disclaimer" className="hover:text-[#00FF87] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/about#data-sources" className="hover:text-[#00FF87] transition-colors">
                  Data Sources
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} KNOWCRICS. Built for cricket learners & fans worldwide.</p>
          <p className="font-mono">Stage 1 Foundation • Interactive 3D Stadium Experience</p>
        </div>
      </div>
    </footer>
  );
}
