import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ParticleLogoCanvas } from './ParticleLogoCanvas';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [assembly, setAssembly] = useState(0);
  const [logoScale, setLogoScale] = useState(1);
  const [stageLabel, setStageLabel] = useState('Assembling Identity');
  const [exiting, setExiting] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    // Phase 1 (0 -> 1150ms): Gather 3D particles to create the AF logo
    // Phase 2 (1150 -> 1750ms): Scale the formed AF logo size dramatically, then open portfolio
    const buildDuration = 1150;
    const scaleDuration = 600;
    const totalDuration = buildDuration + scaleDuration;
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
      const ratio = Math.min(1, elapsed / totalDuration);

      if (elapsed <= buildDuration) {
        const bRatio = elapsed / buildDuration;
        setAssembly(bRatio);
        setLogoScale(1);
        setStageLabel('Building AF Identity');
        setProgress(Math.round(bRatio * 75));
      } else {
        const sRatio = Math.min(1, (elapsed - buildDuration) / scaleDuration);
        const easedScale = sRatio * sRatio * (3 - 2 * sRatio);
        setAssembly(1);
        setLogoScale(1 + easedScale * 1.45);
        setStageLabel('Launching Studio');
        setProgress(fontsDone ? 75 + Math.round(easedScale * 25) : 95);
      }

      if (ratio >= 1 && fontsDone) {
        setProgress(100);
        setExiting(true);
        window.setTimeout(onComplete, 620);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleSkip = () => {
    if (exiting) return;
    setAssembly(1);
    setLogoScale(2.2);
    setProgress(100);
    setExiting(true);
    window.setTimeout(onComplete, 520);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.98 }}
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
              background: `radial-gradient(560px circle at ${pointer.x}% ${pointer.y}%, rgba(255,255,255,0.09), transparent 65%)`,
            }}
            aria-hidden="true"
          />

          {/* Architectural Grid Backdrop */}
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
              className="px-3.5 py-1 rounded-full border border-white/15 hover:border-white/50 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              Enter &rarr;
            </button>
          </div>

          {/* Center 3D Particle Logo Builder -> Scales Up Before Opening Portfolio */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto w-full">
            <motion.div
              animate={{
                scale: logoScale > 1.05 ? 1 + (logoScale - 1) * 0.45 : 1,
                opacity: logoScale > 2.2 ? 0.35 : 1,
              }}
              transition={{ duration: 0.2 }}
              className="w-[300px] h-[260px] sm:w-[440px] sm:h-[340px] md:w-[520px] md:h-[380px] relative flex items-center justify-center"
            >
              <ParticleLogoCanvas
                assemblyProgress={assembly}
                scaleMultiplier={logoScale}
                colorScheme="light-glow"
                maxLogoWidth={340}
              />
            </motion.div>

            {/* Minimal Progress Track */}
            <div className="w-52 sm:w-64 space-y-2 text-center mt-2">
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-neutral-400">
                {stageLabel}
              </p>
            </div>
          </div>

          {/* Bottom Percentage Counter */}
          <div className="relative z-10 flex items-end justify-between">
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
              WordPress &bull; AI Web &bull; eCommerce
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
