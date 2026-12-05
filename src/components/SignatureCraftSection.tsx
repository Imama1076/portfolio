import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { ParticleLogoCanvas } from './ParticleLogoCanvas';

interface SignatureCraftSectionProps {
  onExploreWork?: () => void;
}

interface CountUpMetricProps {
  target: number;
  suffix: string;
  label: string;
  delay?: number;
}

const CountUpMetric: React.FC<CountUpMetricProps> = ({ target, suffix, label, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.45 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setDisplayValue(0);
      return;
    }

    const controls = animate(0, target, {
      duration: 1.35,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, target, delay]);

  return (
    <div ref={ref} className="text-left space-y-0.5">
      <div
        className="text-3xl sm:text-4xl font-normal uppercase tracking-wide text-[#191817] leading-none tabular-nums"
        style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
      >
        {displayValue}
        <span className="text-[#5a5750]">{suffix}</span>
      </div>
      <span className="block text-[10px] font-mono uppercase tracking-[0.12em] text-[#7a776f]">
        {label}
      </span>
    </div>
  );
};

export const SignatureCraftSection: React.FC<SignatureCraftSectionProps> = ({
  onExploreWork,
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const logoScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.88, 1.06, 0.94]);

  return (
    <section
      ref={sectionRef}
      className="w-full lg:min-h-screen bg-[#fbf9f5] text-[#191817] border-y border-[#e5e2da] relative overflow-hidden px-5 sm:px-10 md:px-14 lg:px-20 xl:px-24 pt-14 sm:pt-16 lg:pt-20 pb-6 sm:pb-8 flex flex-col justify-between select-none"
    >
      {/* Monumental Centered 3D Scroll-Assembled Particle AF Logo Backdrop on Desktop */}
      <motion.div
        style={{ scale: logoScale }}
        className="hidden lg:flex absolute inset-x-0 top-12 bottom-32 items-center justify-center z-0 pointer-events-auto"
      >
        <div className="w-[520px] xl:w-[600px] h-[380px] xl:h-[430px] -translate-y-4">
          <ParticleLogoCanvas
            scrollProgress={scrollYProgress}
            colorScheme="dark-ink"
            maxLogoWidth={480}
          />
        </div>
      </motion.div>

      {/* Top Split Row: Full-width composition with bigger, readable side text & animated metric counters */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10 mt-1 sm:mt-2 pointer-events-none">
        {/* Top-Left: Slides in from Left */}
        <motion.div
          initial={{ opacity: 0, x: -56 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 space-y-4 text-left will-change-transform pointer-events-auto"
        >
          <p className="text-base sm:text-lg md:text-[20px] font-mono uppercase tracking-[0.1em] text-[#191817] font-semibold leading-snug max-w-md">
            Launch your next website with trusted WordPress &amp; web solutions.
          </p>
          <p className="text-sm sm:text-base text-[#5a5750] max-w-md leading-relaxed font-sans">
            Helping founders, local vendors, and digital brands stand out with clean design and reliable builds.
          </p>
          <button
            type="button"
            onClick={onExploreWork}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#191817] text-white hover:bg-neutral-800 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-200 shadow-lg hover:scale-[1.03] active:scale-95 cursor-pointer group"
          >
            <span>Explore Work</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.div>

        {/* Center Spacer over 3D AF Particle Logo (Desktop) */}
        <div className="hidden lg:block lg:col-span-4" />

        {/* Mobile/Tablet Centered 3D AF Particle Sculpture */}
        <div className="lg:hidden flex items-center justify-center py-2 h-[240px] sm:h-[290px] w-full pointer-events-auto">
          <ParticleLogoCanvas
            scrollProgress={scrollYProgress}
            colorScheme="dark-ink"
            maxLogoWidth={290}
          />
        </div>

        {/* Top-Right: Slides in from Right + Animated Metrics Counter */}
        <motion.div
          initial={{ opacity: 0, x: 56 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex flex-col lg:items-end text-left lg:text-right space-y-5 will-change-transform pointer-events-auto"
        >
          <div>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[68px] font-light uppercase tracking-wide text-[#191817] leading-[0.92]"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 300 }}
            >
              TRUSTED
              <br />
              WEB &amp; CMS
              <br />
              <span className="text-[#5a5750]">STUDIO</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5a5750] max-w-md lg:ml-auto mt-3 leading-relaxed font-sans">
              End-to-end WordPress, Elementor, and WooCommerce builds focused on speed, clarity, and effortless ownership.
            </p>
          </div>

          {/* Animated Scroll-Triggered Studio Metrics Counter (No header bar, 100% Responsive & 24h Turnaround) */}
          <div className="w-full max-w-[300px] rounded-2xl bg-white/95 backdrop-blur-md border border-[#d6d2c4] px-5 py-4 sm:py-5 shadow-xl">
            <div className="grid grid-cols-2 divide-x divide-[#e5e2da]">
              <div className="pr-4 flex justify-center lg:justify-start">
                <CountUpMetric target={100} suffix="%" label="Responsive" delay={0.08} />
              </div>
              <div className="pl-5 flex justify-center lg:justify-start">
                <CountUpMetric target={24} suffix="h" label="Turnaround" delay={0.18} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Area: Floating Trust Cards Lifted Slightly + Giant Edge-to-Edge "TRUSTED BY BRANDS" Text */}
      <div className="w-full relative z-10 space-y-6 sm:space-y-8 mt-auto pt-8 sm:pt-10 lg:pt-6">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-end gap-3 -translate-y-1 sm:-translate-y-3 will-change-transform"
        >
          <div className="rounded-2xl bg-[#191817] text-white px-5 py-3.5 shadow-xl flex-1 sm:flex-none min-w-[165px]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                Turnaround
              </span>
              <Clock className="w-3.5 h-3.5 text-white" />
            </div>
            <p
              className="text-2xl sm:text-3xl font-normal uppercase tracking-wide leading-none"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
            >
              Fast Delivery
            </p>
            <span className="text-[11px] sm:text-xs text-neutral-300">Milestone-driven launches</span>
          </div>

          <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-[#d6d2c4] text-[#191817] px-5 py-3.5 shadow-xl flex-1 sm:flex-none min-w-[170px]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#7a776f]">
                Standard
              </span>
              <ShieldCheck className="w-3.5 h-3.5 text-[#191817]" />
            </div>
            <p
              className="text-2xl sm:text-3xl font-normal uppercase tracking-wide leading-none"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
            >
              100% Reliable
            </p>
            <span className="text-[11px] sm:text-xs text-[#5a5750]">Tested UX &amp; easy editing</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden w-full border-t border-[#e6e4de] pt-3 will-change-transform"
        >
          <h3
            className="text-[12.5vw] sm:text-[11.8vw] md:text-[11.2vw] font-normal uppercase text-[#111113] leading-[0.88] tracking-tight text-center w-full whitespace-nowrap select-none"
            style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
          >
            TRUSTED BY BRANDS
          </h3>
        </motion.div>
      </div>
    </section>
  );
};
