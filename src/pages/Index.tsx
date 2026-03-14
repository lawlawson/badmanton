import { useState } from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Lightbulb, MessageCircle, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const stagger = {
  animate: { transition: { staggerChildren: 0.05 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.2, 0, 0, 1] as const },
  },
};

const quickLinks = [
  {
    label: 'Strength',
    icon: Dumbbell,
    path: '/strength',
    desc: 'Explosive power programs',
  },
  {
    label: 'Skills',
    icon: Lightbulb,
    path: '/skills',
    desc: 'Technical tips & drills',
  },
  {
    label: 'Coach',
    icon: MessageCircle,
    path: '/coach',
    desc: 'AI tactical advice',
  },
];

const stats = [
  { label: 'Sessions', value: '24', sub: 'this month' },
  { label: 'Volume', value: '12.4k', sub: 'kg total' },
  { label: 'Streak', value: '6', sub: 'days' },
];

export default function Index() {
  const navigate = useNavigate();
  const [heroImageMissing, setHeroImageMissing] = useState(false);

  return (
    <motion.div
      className='relative min-h-screen overflow-hidden px-5 pt-14'
      variants={stagger}
      initial='initial'
      animate='animate'>
      <div aria-hidden className='pointer-events-none absolute inset-0'>
        <div className='absolute inset-0 bg-emerald-950' />
        <img
          src='/hero/guyana-badminton.png'
          alt=''
          onError={() => setHeroImageMissing(true)}
          onLoad={() => setHeroImageMissing(false)}
          className='absolute inset-0 h-full w-full object-contain object-[center_38%] md:object-cover md:[object-position:68%_56%]'
        />
        <div className='absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/20 md:from-black/55 md:via-black/30 md:to-black/15' />
        <div className='absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/72 md:to-black/65' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(255,255,255,0.24),transparent_42%)]' />
      </div>

      <motion.div variants={fadeUp} className='relative z-10'>
        {heroImageMissing && (
          <div className='mb-4 inline-flex rounded-full border border-amber-300/40 bg-amber-200/15 px-3 py-1 text-xs font-medium text-amber-100 backdrop-blur-sm'>
            Missing background image at /hero/guyana-badminton.png
          </div>
        )}
        <p className='mb-1 text-sm font-semibold uppercase tracking-widest text-white/80'>
          BadMANton
        </p>
        <h1 className='text-display text-white'>
          Ready for
          <br />
          the court?
        </h1>
      </motion.div>

      {/* Stats row */}
      <motion.div
        variants={fadeUp}
        className='relative z-10 mt-8 grid grid-cols-3 gap-3'>
        {stats.map((s) => (
          <div
            key={s.label}
            className='rounded-2xl border border-white/25 bg-white/15 p-4 shadow-layered backdrop-blur-sm'>
            <p className='text-display tabular text-white'>{s.value}</p>
            <p className='mt-1 text-xs text-white/80'>{s.label}</p>
            <p className='text-[10px] text-white/65'>{s.sub}</p>
          </div>
        ))}
      </motion.div>

      {/* Quick start */}
      <motion.div variants={fadeUp} className='relative z-10 mt-8'>
        <p className='mb-3 text-sm font-semibold uppercase tracking-widest text-white/80'>
          Quick Start
        </p>
        <button
          onClick={() => navigate('/strength')}
          className='flex w-full items-center justify-between rounded-xl bg-primary p-4 text-primary-foreground shadow-layered press-effect'>
          <div className='flex items-center gap-3'>
            <TrendingUp className='h-5 w-5' />
            <div className='text-left'>
              <p className='font-semibold text-sm'>Start Training</p>
              <p className='text-xs opacity-80'>Explosive Power A</p>
            </div>
          </div>
          <span className='text-xs opacity-60'>→</span>
        </button>
      </motion.div>

      {/* Navigation cards */}
      <motion.div
        variants={fadeUp}
        className='relative z-10 mt-6 space-y-3 pb-4'>
        <p className='mb-3 text-sm font-semibold uppercase tracking-widest text-white/80'>
          Explore
        </p>
        {quickLinks.map((link) => (
          <button
            key={link.label}
            onClick={() => navigate(link.path)}
            className='flex w-full items-center gap-4 rounded-2xl border border-white/25 bg-white/15 p-4 text-left shadow-layered backdrop-blur-sm press-effect'>
            <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-white/20'>
              <link.icon className='h-5 w-5 text-white' />
            </div>
            <div>
              <p className='text-sm font-semibold text-white'>{link.label}</p>
              <p className='text-xs text-white/75'>{link.desc}</p>
            </div>
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
}
