import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  accent?: 'green' | 'gold';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  accent = 'green',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const eyebrowColor = accent === 'gold' ? 'text-[#F5C451]' : 'text-[#00FF87]';
  const lineBg = accent === 'gold' ? 'bg-[#F5C451]' : 'bg-[#00FF87]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.22em] mb-3 ${eyebrowColor} ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className={`h-[2px] w-6 rounded-full ${lineBg}`} />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient-metallic">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
