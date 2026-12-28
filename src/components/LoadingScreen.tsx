import { motion } from 'framer-motion';

export function LoadingScreen({ message = 'Entering Stadium...' }: { message?: string }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-5 px-4">
      <div className="relative w-16 h-16 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#00FF87] border-r-[#00FF87]/40"
        />
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-red-600 to-red-900 border border-white/30 shadow-glow-green" />
      </div>
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-400">
        {message}
      </p>
    </div>
  );
}
