import { Mail, ShieldAlert, Database, Compass } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';

export function AboutPage() {
  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <SectionHeading
          eyebrow="About KnowCrics"
          title="Every Ball. Every Format. Every Legend. Every Story."
          description="KnowCrics is built to demystify cricket for complete beginners while giving lifelong fans a cinematic, data-rich universe to explore."
        />

        <div className="glass-card rounded-3xl p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#00FF87]">
            <Compass className="w-5 h-5" />
            <h2 className="font-display text-2xl font-bold text-white">Our Mission</h2>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Cricket is followed by over 2.5 billion people, yet newcomers often struggle to understand its rules, formats, and terminology. KnowCrics bridges that gap with step-by-step visual education, interactive 3D stadium experiences, and curated profiles of cricket’s greatest players and tournaments.
          </p>
        </div>

        <div id="data-sources" className="glass-card rounded-3xl p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#F5C451]">
            <Database className="w-5 h-5" />
            <h2 className="font-display text-2xl font-bold text-white">Data Sources</h2>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Player career statistics, tournament histories, and official Laws of Cricket references are compiled from publicly documented international cricket archives, ICC tournament records, and MCC Laws of Cricket documentation.
          </p>
        </div>

        <div id="disclaimer" className="glass-card rounded-3xl p-8 space-y-4">
          <div className="flex items-center gap-3 text-slate-300">
            <ShieldAlert className="w-5 h-5 text-[#F5C451]" />
            <h2 className="font-display text-2xl font-bold text-white">Disclaimer</h2>
          </div>
          <p className="text-slate-300 leading-relaxed">
            KnowCrics is an independent educational and informational platform. It is not affiliated with, endorsed by, or officially connected to the International Cricket Council (ICC), Marylebone Cricket Club (MCC), or any national cricket board or franchise league.
          </p>
        </div>

        <div id="contact" className="glass-card rounded-3xl p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#00FF87]">
            <Mail className="w-5 h-5" />
            <h2 className="font-display text-2xl font-bold text-white">Contact</h2>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Have feedback, topic requests, or corrections? Reach out to the KnowCrics editorial & engineering team at{' '}
            <span className="text-[#00FF87] font-mono">hello@knowcrics.com</span>.
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
