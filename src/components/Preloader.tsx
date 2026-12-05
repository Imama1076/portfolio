import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'drawing' | 'scaling' | 'exiting'>('drawing');

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    const drawMs = 1150;
    const scaleMs = 520;
    const totalMs = drawMs + scaleMs;
    let fontsReady = false;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
      });
    } else {
      fontsReady = true;
    }

    const tick = (now: number) => {
      const elapsed = now - start;
      const clamped = Math.min(1, elapsed / totalMs);

      if (elapsed <= drawMs) {
        const dRatio = elapsed / drawMs;
        setPhase('drawing');
        setProgress(Math.round(dRatio * 82));
      } else {
        const sRatio = Math.min(1, (elapsed - drawMs) / scaleMs);
        setPhase('scaling');
        setProgress(fontsReady ? 82 + Math.round(sRatio * 18) : 96);
      }

      if (clamped >= 1 && fontsReady) {
        setProgress(100);
        setPhase('exiting');
        window.setTimeout(onComplete, 560);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleSkip = () => {
    if (phase === 'exiting') return;
    setProgress(100);
    setPhase('exiting');
    window.setTimeout(onComplete, 420);
  };

  return (
    <AnimatePresence>
      {phase !== 'exiting' && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.98 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] bg-[#09090b] text-white flex flex-col justify-between px-6 sm:px-10 md:px-14 py-6 sm:py-8 overflow-hidden select-none"
        >
          {/* Cohesive Subtle Obsidian Radial Ambient (Matches Hero Backdrop Seamlessly) */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_48%,rgba(255,255,255,0.055),transparent_72%)]"
            aria-hidden="true"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-400">
            <span
              className="text-sm sm:text-base tracking-wide text-white font-normal"
              style={{ fontFamily: '"Antonio", sans-serif' }}
            >
              AMAMA <span className="text-neutral-400">FAYYAZ</span>
            </span>
            <button
              type="button"
              onClick={handleSkip}
              className="px-3.5 py-1 rounded-full border border-white/15 hover:border-white/45 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              Skip &rarr;
            </button>
          </div>

          {/* Center Solid Vector AF Logo Drawing Step-by-Step -> Scale Up */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto">
            <motion.div
              animate={
                phase === 'scaling'
                  ? { scale: 2.35, opacity: 0.15 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="w-40 sm:w-52 md:w-60 h-auto flex items-center justify-center will-change-transform"
            >
              <svg
                viewBox="0 0 220 150"
                className="w-full h-auto overflow-visible"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Amama Fayyaz Logo"
              >
                <defs>
                  {/* Masks matching progressive stroke creation like Google loader */}
                  <mask id="af-a-outline-mask">
                    <motion.path
                      d="M16 138 L78 20 L102 20 L166 138 L74 138"
                      stroke="#ffffff"
                      strokeWidth="26"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
                    />
                  </mask>

                  <mask id="af-inner-leg-mask">
                    <motion.path
                      d="M52 138 L86 72"
                      stroke="#ffffff"
                      strokeWidth="28"
                      strokeLinecap="square"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.42, delay: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    />
                  </mask>

                  <mask id="af-f-top-mask">
                    <motion.path
                      d="M108 20 L206 20"
                      stroke="#ffffff"
                      strokeWidth="26"
                      strokeLinecap="square"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.36, delay: 0.55, ease: [0.4, 0, 0.2, 1] }}
                    />
                  </mask>

                  <mask id="af-f-mid-mask">
                    <motion.path
                      d="M122 46 L192 46"
                      stroke="#ffffff"
                      strokeWidth="26"
                      strokeLinecap="square"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.34, delay: 0.72, ease: [0.4, 0, 0.2, 1] }}
                    />
                  </mask>
                </defs>

                {/* Crisp Faint Ghost Wireframe Track */}
                <g opacity="0.1">
                  <polygon
                    points="12,138 74,16 104,16 168,138 74,138 82,123 141,123 96,34 84,34 29,138"
                    fill="#ffffff"
                  />
                  <polygon points="48,138 83,68 95,86 68,138" fill="#ffffff" />
                  <polygon points="108,16 206,16 196,34 118,34" fill="#ffffff" />
                  <polygon points="122,42 192,42 183,59 131,59" fill="#ffffff" />
                </g>

                {/* Sharp Geometric AF Shapes Revealed Stroke-by-Stroke */}
                <polygon
                  points="12,138 74,16 104,16 168,138 74,138 82,123 141,123 96,34 84,34 29,138"
                  fill="#ffffff"
                  mask="url(#af-a-outline-mask)"
                />
                <polygon
                  points="48,138 83,68 95,86 68,138"
                  fill="#ffffff"
                  mask="url(#af-inner-leg-mask)"
                />
                <polygon
                  points="108,16 206,16 196,34 118,34"
                  fill="#ffffff"
                  mask="url(#af-f-top-mask)"
                />
                <polygon
                  points="122,42 192,42 183,59 131,59"
                  fill="#ffffff"
                  mask="url(#af-f-mid-mask)"
                />
              </svg>
            </motion.div>

            {/* Clean Progress Hairline below Logo */}
            <motion.div
              animate={phase === 'scaling' ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="w-40 sm:w-48 mt-7 space-y-2 text-center"
            >
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="block text-[10px] font-mono uppercase tracking-[0.24em] text-neutral-400">
                {progress}%
              </span>
            </motion.div>
          </div>

          {/* Bottom Clean Studio Descriptor */}
          <div className="relative z-10 flex items-center justify-center text-[10px] font-mono uppercase tracking-[0.22em] text-neutral-500">
            WordPress &bull; AI-Powered Web &bull; eCommerce
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
