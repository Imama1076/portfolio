import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    const minDuration = 1250; // Crisp sub-1.5s interactive load experience
    let fontsDone = false;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsDone = true;
      });
    } else {
      fontsDone = true;
    }

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / minDuration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const current = fontsDone ? Math.round(eased * 100) : Math.min(92, Math.round(eased * 92));
      setProgress(current);

      if (ratio >= 1 && fontsDone) {
        setProgress(100);
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(onComplete, 650);
        }, 160);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleSkip = () => {
    if (exiting) return;
    setProgress(100);
    setExiting(true);
    window.setTimeout(onComplete, 550);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          onMouseMove={(e) => {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            setPointer({ x, y });
          }}
          className="fixed inset-0 z-[200] bg-[#09090b] text-white flex flex-col justify-between px-6 sm:px-10 md:px-14 py-6 sm:py-8 overflow-hidden select-none"
        >
          {/* Interactive Cursor Radial Glow */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(520px circle at ${pointer.x}% ${pointer.y}%, rgba(255,255,255,0.08), transparent 65%)`,
            }}
            aria-hidden="true"
          />

          {/* Subtle Architectural Grid Backdrop */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
            aria-hidden="true"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-400">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Amama Fayyaz Studio
            </span>
            <button
              type="button"
              onClick={handleSkip}
              className="px-3 py-1 rounded-full border border-white/15 hover:border-white/50 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              Enter &rarr;
            </button>
          </div>

          {/* Center Interactive AF Monogram Assembly */}
          <div className="relative z-10 flex flex-col items-center justify-center space-y-6 my-auto">
            <motion.div
              animate={{
                rotateY: (pointer.x - 50) * 0.28,
                rotateX: -(pointer.y - 50) * 0.28,
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative flex items-center justify-center"
            >
              {/* Orbiting Hairline Halo */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-dashed border-white/15 flex items-center justify-center"
              />

              {/* Centered AF Monogram Vector Reveal */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 120 84"
                  className="w-20 sm:w-24 h-auto overflow-visible"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="AF Logo"
                >
                  {/* Stylized Geometric AF Geometry */}
                  <motion.path
                    d="M14 72 L46 12 L78 72 M32 72 L50 38 L58 52 M42 72 L78 72"
                    stroke="#ffffff"
                    strokeWidth="6"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    initial={{ pathLength: 0, opacity: 0.2 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.path
                    d="M62 12 L106 12 M72 30 L98 30"
                    stroke="#a1a1aa"
                    strokeWidth="6"
                    strokeLinecap="square"
                    initial={{ pathLength: 0, opacity: 0.2 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </div>
            </motion.div>

            {/* Minimalist Progress Line */}
            <div className="w-48 sm:w-64 space-y-2 text-center">
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-white rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-[10px] font-mono uppercase tracking-[0.26em] text-neutral-400">
                WordPress &bull; AI Web &bull; eCommerce
              </p>
            </div>
          </div>

          {/* Bottom Percentage Counter */}
          <div className="relative z-10 flex items-end justify-between">
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
              Loading Experience
            </span>
            <span
              className="text-4xl sm:text-6xl font-light text-white leading-none tabular-nums"
              style={{ fontFamily: '"Antonio", sans-serif' }}
            >
              {String(progress).padStart(2, '0')}
              <span className="text-neutral-500 text-2xl sm:text-3xl ml-0.5">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
