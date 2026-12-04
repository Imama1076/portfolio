import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ParticleField } from './ParticleField';

interface SignatureCraftSectionProps {
  onExploreWork?: () => void;
}

const CRAFT_PILLARS = [
  {
    id: 'delivery',
    label: 'Modular Design',
    tag: 'WordPress & Elementor',
    caption: 'Clean modular templates & effortless client editing',
    image: './assets/editorial/modular-ui-3d.jpg',
  },
  {
    id: 'seo',
    label: 'SEO & Speed',
    tag: 'Performance & Search',
    caption: 'Core Web Vitals tuned for higher visibility & speed',
    image: './assets/editorial/seo-speed-3d.jpg',
  },
  {
    id: 'ecommerce',
    label: 'Online Stores',
    tag: 'WooCommerce Craft',
    caption: 'Conversion-ready catalogs & smooth checkout flows',
    image: './assets/editorial/ecommerce-studio.jpg',
  },
];

const TICKER_ITEMS = [
  'WORDPRESS',
  'ELEMENTOR',
  'WOOCOMMERCE',
  'FAST DELIVERY',
  'SEO & SPEED',
  'RELIABILITY',
  'CLEAN UX',
  'ON-TIME LAUNCH',
];

export const SignatureCraftSection: React.FC<SignatureCraftSectionProps> = ({
  onExploreWork,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = CRAFT_PILLARS[activeIndex];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const mediaScale = useTransform(scrollYProgress, [0.12, 0.5, 0.88], [0.88, 1.06, 0.94]);
  const ribbonShift = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  return (
    <section
      ref={containerRef}
      className="w-full min-h-screen bg-black text-white border-y border-neutral-900 relative overflow-hidden pt-20 sm:pt-24 pb-8 sm:pb-10 flex flex-col justify-between select-none"
    >
      {/* Plain Black Background with Scroll-Synchronized Particles */}
      <ParticleField density={54} tone="light" scrollSync />

      <div className="w-full flex-grow px-5 sm:px-10 md:px-14 lg:px-20 xl:px-24 relative z-10 flex flex-col justify-between gap-8">
        {/* Top Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
        >
          <div className="lg:col-span-7">
            <h2
              className="text-3xl sm:text-5xl md:text-6xl font-light uppercase tracking-wide text-white leading-[0.96]"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 300 }}
            >
              Built With Speed &mdash; Delivered On Time
              <br />
              <span className="text-neutral-400">Engineered To Last</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right flex flex-col lg:items-end justify-between gap-2">
            <p className="text-xs sm:text-sm text-neutral-300 max-w-md leading-relaxed font-sans">
              Clients hire me for clean WordPress &amp; Elementor design, fast delivery, and websites they can rely on every day.
            </p>
            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-white border-b border-white/40 hover:border-white pb-0.5 transition-colors cursor-pointer group w-fit"
            >
              <span>See Featured Work</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>

        {/* Center Stage: Larger Scroll-Zooming Visual Card + Full-Width Ticker */}
        <div className="relative py-4 flex items-center justify-center my-auto w-full">
          <div
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-screen top-1/2 -translate-y-1/2 border-y border-white/15 bg-black/80 py-3.5 sm:py-4 overflow-hidden z-0"
            aria-hidden="true"
          >
            <motion.div
              style={{ x: ribbonShift }}
              className="flex items-center justify-center whitespace-nowrap gap-8 sm:gap-12 text-[11px] sm:text-xs font-mono uppercase tracking-[0.28em] text-neutral-300 w-max mx-auto"
            >
              {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-8 sm:gap-12">
                  <span>{item}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-500" />
                </span>
              ))}
            </motion.div>
          </div>

          {/* Larger Visual-First Scroll-Scaling Card */}
          <motion.div
            style={{ scale: mediaScale }}
            className="relative z-10 w-full max-w-[340px] sm:max-w-[520px] md:max-w-[580px] lg:max-w-[620px] bg-white text-[#191817] rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 shadow-[0_30px_90px_-10px_rgba(0,0,0,0.95)] border border-white/25"
          >
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[16/10] bg-[#141414]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePillar.id}
                  src={activePillar.image}
                  alt={activePillar.label}
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover object-center"
                />
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="pt-3.5 pb-1 px-2 flex items-center justify-between gap-3"
              >
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#7a776f]">
                    {activePillar.tag}
                  </span>
                  <span className="block text-sm sm:text-base font-semibold text-[#191817] mt-0.5">
                    {activePillar.caption}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="w-9 h-9 rounded-full bg-[#191817] text-white flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer"
                  aria-label="Explore projects"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom Row: Anchored cleanly at bottom edge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-auto grid grid-cols-1 lg:grid-cols-12 gap-4 items-end pt-5 border-t border-white/10"
        >
          <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
            {CRAFT_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-white text-black font-bold shadow-md'
                      : 'bg-white/[0.06] text-neutral-300 border border-white/15 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {pillar.label}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p
              className="text-2xl sm:text-3xl md:text-4xl font-light uppercase tracking-wide text-white leading-none"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 300 }}
            >
              Speed &mdash; Trust &amp; Reliability
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
