import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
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
      className="w-full h-[100dvh] min-h-[560px] bg-black flex flex-col justify-between items-center text-center relative overflow-hidden select-none px-4 sm:px-10 md:px-14 lg:px-20 xl:px-24 pt-20 sm:pt-28 pb-6 sm:pb-12"
    >
      {/* Subtle mouse-reactive ambient spotlight (no particle dots/lines in Hero) */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.05), transparent 65%)`,
        }}
        aria-hidden="true"
      />

      {/* Spacer for vertical centering */}
      <div className="h-4" aria-hidden="true" />

      {/* Center Giant Typographic Statement with Masked Reveal */}
      <div className="w-full flex flex-col items-center justify-center relative z-10 px-2 sm:px-4 my-auto">
        <div className="overflow-hidden w-full">
          <motion.h1
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 1.0,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[16vw] sm:text-[16.5vw] md:text-[15.5vw] lg:text-[180px] xl:text-[225px] 2xl:text-[265px] font-normal uppercase text-white leading-[0.9] tracking-tight drop-shadow-2xl text-center w-full whitespace-nowrap select-none"
            style={{ fontFamily: '"Bebas Neue", "Antonio", "Oswald", sans-serif' }}
          >
            AMAMA FAYYAZ
          </motion.h1>
        </div>

        {/* Updated Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 sm:mt-7"
        >
          <p className="text-neutral-300 text-[11px] sm:text-sm md:text-base lg:text-lg font-medium uppercase tracking-[0.12em] sm:tracking-[0.2em] max-w-5xl mx-auto leading-relaxed px-2 flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 gap-y-1">
            <span>WordPress Developer</span>
            <span className="text-neutral-600 font-bold" aria-hidden="true">|</span>
            <span>AI-Powered Web Developer</span>
            <span className="text-neutral-600 font-bold" aria-hidden="true">|</span>
            <span>eCommerce &amp; CMS</span>
          </p>
        </motion.div>
      </div>

      {/* Centered Bottom Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.65 }}
        className="w-full flex items-center justify-center relative z-10"
      >
        <button
          type="button"
          onClick={onExploreClick}
          className="flex flex-col items-center gap-2 text-[10px] font-sans font-semibold uppercase tracking-[0.24em] text-neutral-400 hover:text-white transition-colors cursor-pointer group"
        >
          <span className="flex items-center gap-1.5">
            Scroll to Explore
            <ArrowDown className="w-3 h-3 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span className="w-px h-7 bg-neutral-400 animate-scroll-line block" />
        </button>
      </motion.div>
    </section>
  );
};
