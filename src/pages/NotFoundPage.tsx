import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';

export function NotFoundPage() {
  return (
    <PageTransition>
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00FF87] mb-3">
          404 • Out of Bounds
        </span>
        <h1 className="font-display text-4xl sm:text-6xl font-black text-white">
          Hit Over the Boundary
        </h1>
        <p className="mt-4 text-slate-400 max-w-md">
          The page you’re looking for isn’t on the pitch. Head back to the stadium to continue exploring KnowCrics.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00FF87] text-[#04070D] font-display font-bold text-sm hover:bg-emerald-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Stadium</span>
        </Link>
      </div>
    </PageTransition>
  );
}
