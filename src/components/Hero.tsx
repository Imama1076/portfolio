import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';

interface HeroProps {
  isReady?: boolean;
  onExploreClick?: () => void;
  onContactClick?: () => void;
}

const CAPABILITY_TAGS = [
  'WordPress Architecture',
  'AI-Powered Web Apps',
  'WooCommerce Stores',
];

export const Hero: React.FC<HeroProps> = ({
  isReady = true,
  onExploreClick,
  onContactClick,
}) => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      id="hero-content"
      onMouseMove={handleMouseMove}
      className="w-full h-[100dvh] min-h-[600px] bg-[#09090b] flex flex-col justify-between items-center text-center relative overflow-hidden select-none px-5 sm:px-10 md:px-14 lg:px-20 xl:px-24 pt-20 sm:pt-24 pb-6 sm:pb-10"
    >
      {/* Architectural Perspective Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 48%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 48%, black 35%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Interactive Pointer-Reactive Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(620px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.085), transparent 65%)`,
        }}
        aria-hidden="true"
      />

      {/* Subtle Orbiting Hairline Architectural Ring behind Lockup */}
      <motion.div
        animate={{
          rotate: 360,
          x: (mousePos.x - 50) * 0.25,
          y: (mousePos.y - 50) * 0.25,
        }}
        transition={{
          rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
          x: { type: 'spring', stiffness: 60, damping: 20 },
          y: { type: 'spring', stiffness: 60, damping: 20 },
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] lg:w-[660px] lg:h-[660px] rounded-full border border-dashed border-white/[0.08]"
        aria-hidden="true"
      />

      {/* Top Subtle Status Micro-Strip inside Hero Canvas */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 pt-2 sm:pt-4 relative z-10 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400"
      >
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-neutral-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Available for Select Projects
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-neutral-400">
          <Sparkles className="w-3 h-3 text-neutral-300" />
          Modern Web &amp; CMS Engineering
        </span>
      </motion.div>

      {/* Center Architectural Lockup */}
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center relative z-10 my-auto py-4">
        <div className="overflow-hidden w-full">
          <motion.h1
            initial={{ y: '105%', opacity: 0 }}
            animate={isReady ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[15.5vw] sm:text-[14vw] md:text-[13vw] lg:text-[168px] xl:text-[205px] 2xl:text-[235px] font-light uppercase leading-[0.88] tracking-tight text-center w-full whitespace-nowrap select-none"
            style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
          >
            <span className="text-white">AMAMA </span>
            <span className="bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent">
              FAYYAZ
            </span>
          </motion.h1>
        </div>

        {/* Subtitle & Capability Pills */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 sm:mt-7 space-y-5 flex flex-col items-center"
        >
          <p className="text-neutral-300 text-xs sm:text-sm md:text-base font-sans font-normal max-w-2xl mx-auto leading-relaxed px-2">
            WordPress Developer, AI-Powered Web Builder &amp; eCommerce Specialist — engineering fast, refined digital experiences built to convert.
          </p>

          {/* Capability Micro-Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {CAPABILITY_TAGS.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/12 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Dual Modern Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#09090b] hover:bg-neutral-200 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-200 shadow-xl hover:scale-[1.03] active:scale-95 cursor-pointer group"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.12] text-white border border-white/20 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer"
            >
              <span>Book a Call</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Centered Bottom Minimal Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.75, delay: 0.45 }}
        className="w-full flex items-center justify-center relative z-10"
      >
        <button
          type="button"
          onClick={() => {
            const el = document.getElementById('intro');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.24em] text-neutral-400 hover:text-white transition-colors cursor-pointer group"
        >
          <span className="flex items-center gap-1.5">
            Scroll to Explore
            <ArrowDown className="w-3 h-3 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span className="w-px h-6 bg-neutral-400 animate-scroll-line block" />
        </button>
      </motion.div>
    </section>
  );
};
