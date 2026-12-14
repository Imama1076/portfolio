import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ParticleField } from './ParticleField';

interface ServicesSectionProps {
  onInquire?: () => void;
}

const FOCUS_PILLS = [
  {
    id: 'wordpress',
    label: 'WordPress',
    line1: 'BUILT FOR SPEED &',
    line2: 'SEAMLESS CONTROL',
    subtext:
      'Modular WordPress & Elementor websites engineered for effortless editing, mobile polish, and fast loading.',
    cornerTitle: 'WEBSITES FOR EVERY STAGE',
    cornerDesc: 'Business websites, portfolios, and agency hubs built cleanly without plugin bloat.',
    cornerImage: './assets/services/wp-portfolio.jpg',
  },
  {
    id: 'woocommerce',
    label: 'WooCommerce',
    line1: 'ONLINE STORES THAT',
    line2: 'ACTUALLY CONVERT',
    subtext:
      'Streamlined WooCommerce catalogs, mobile-ready carts, and smooth checkout funnels built from real store experience.',
    cornerTitle: 'STOREFRONT READY',
    cornerDesc: 'Tested product pages, cart flows, and clean merchant dashboards.',
    cornerImage: './assets/services/woo-bag.jpg',
  },
  {
    id: 'consultation',
    label: 'Consultation & Guidance',
    line1: 'CLEAR STRATEGY &',
    line2: 'WEBSITE GUIDANCE',
    subtext:
      'One-on-one website consultation, architecture planning, and practical guidance to help your brand launch right.',
    cornerTitle: 'GUIDED EXECUTION',
    cornerDesc: 'Honest technical direction, UX clarity, and clear project roadmaps.',
    cornerImage: './assets/services/consultation.jpg',
  },
  {
    id: 'web-solutions',
    label: 'Website Solutions',
    line1: 'CUSTOM WEBSITES &',
    line2: 'DIGITAL SOLUTIONS',
    subtext:
      'End-to-end business websites, AI-powered interfaces, and responsive custom builds tailored for modern brands.',
    cornerTitle: 'TAILORED WEB BUILDS',
    cornerDesc: 'Scalable architecture designed for speed, reliability, and growth.',
    cornerImage: './assets/services/web-solutions.jpg',
  },
];

const CLIENT_BENEFITS = [
  {
    title: 'FAST, PREDICTABLE TURNAROUND',
    detail:
      'Clear delivery timelines and quick communication so your business website or online store goes live without delays.',
    thumb: './assets/specialties/fast-delivery.jpg',
  },
  {
    title: 'MODULAR WORDPRESS & ELEMENTOR',
    detail:
      'Update text, swap images, or launch new pages yourself without touching fragile code or breaking your layout.',
    thumb: './assets/specialties/wordpress-icon.jpg',
  },
  {
    title: 'SEO-READY SPEED & RELIABILITY',
    detail:
      'Lean plugins, optimized assets, mobile-first breakpoints, and tested checkouts built for search visibility and trust.',
    thumb: './assets/specialties/seo.jpg',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onInquire }) => {
  const [selectedPillIdx, setSelectedPillIdx] = useState(0);
  const bentoRef = useRef<HTMLDivElement>(null);

  const activePill = FOCUS_PILLS[selectedPillIdx];

  const { scrollYProgress } = useScroll({
    target: bentoRef,
    offset: ['start end', 'end start'],
  });
  const thumbScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.94, 1.05, 0.96]);

  return (
    <section
      id="services"
      ref={bentoRef}
      className="w-full bg-white border-b border-[#e5e2da] select-none overflow-hidden"
    >
      <div className="w-full px-3 sm:px-5 md:px-6 pt-3 sm:pt-4 pb-16 sm:pb-20">
        {/* TOP BENTO BANNER (Extra height per user markup) */}
        <div className="relative rounded-[24px] sm:rounded-[28px] bg-[#141414] text-white overflow-hidden lg:min-h-[640px] xl:min-h-[690px] flex flex-col justify-between">
          <ParticleField density={34} tone="light" scrollSync />

          {/* Centered 3D Studio Backdrop */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-end opacity-85"
            aria-hidden="true"
          >
            <img
              src="./assets/editorial/web-bento-3d.jpg"
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/85 via-[#141414]/40 to-[#141414]/70" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/30 via-transparent to-[#141414]/85" />
          </div>

          {/* TOP CUTOUT NOTCHES */}
          <div className="relative z-20 flex items-start justify-between">
            <div className="relative bg-white text-[#191817] rounded-br-[22px] sm:rounded-br-[24px] pr-4 sm:pr-7 pb-2.5 sm:pb-3 pt-1.5 pl-2.5 sm:pl-4 flex items-center gap-1.5 sm:gap-2">
              <span className="px-3 py-1 rounded-full bg-[#191817] text-white text-[10px] sm:text-xs font-mono uppercase tracking-wider font-semibold">
                Services
              </span>
              <span className="hidden md:inline-block px-2.5 py-1 text-xs font-mono text-[#5a5750]">
                WordPress &bull; Elementor &bull; WooCommerce
              </span>
              <div
                className="pointer-events-none absolute -top-[0.5px] left-full w-6 h-6"
                style={{
                  background: 'radial-gradient(circle at 100% 100%, transparent 24px, #ffffff 24.5px)',
                }}
              />
              <div
                className="pointer-events-none absolute top-full -left-[0.5px] w-6 h-6"
                style={{
                  background: 'radial-gradient(circle at 100% 100%, transparent 24px, #ffffff 24.5px)',
                }}
              />
            </div>

            <div className="relative bg-white text-[#191817] rounded-bl-[22px] sm:rounded-bl-[24px] pl-4 sm:pl-7 pb-2.5 sm:pb-3 pt-1.5 pr-2.5 sm:pr-4">
              <button
                type="button"
                onClick={onInquire}
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full hover:bg-[#f4f1ea] text-[11px] sm:text-xs font-sans font-semibold text-[#191817] transition-colors cursor-pointer"
              >
                <span>Book a Call</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <div
                className="pointer-events-none absolute -top-[0.5px] right-full w-6 h-6"
                style={{
                  background: 'radial-gradient(circle at 0% 100%, transparent 24px, #ffffff 24.5px)',
                }}
              />
              <div
                className="pointer-events-none absolute top-full -right-[0.5px] w-6 h-6"
                style={{
                  background: 'radial-gradient(circle at 0% 100%, transparent 24px, #ffffff 24.5px)',
                }}
              />
            </div>
          </div>

          {/* MIDDLE BAND: Line 1 enters from Left while Subtext & Pills enter from Right */}
          <div className="relative z-10 px-5 sm:px-8 md:px-10 pt-14 sm:pt-24 lg:pt-36 pb-8 sm:pb-10 lg:pb-8 mt-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-9 lg:gap-6 items-end">
            <motion.div
              initial={{ opacity: 0, x: -42 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 order-2 lg:order-1 will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.h2
                  key={`${activePill.id}-l1`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="text-4xl sm:text-6xl md:text-7xl xl:text-[78px] font-normal uppercase tracking-wide text-white leading-[0.88]"
                  style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
                >
                  {activePill.line1}
                </motion.h2>
              </AnimatePresence>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 42 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 order-1 lg:order-2 space-y-4 lg:pl-4 will-change-transform"
            >
              <p className="text-xs sm:text-sm text-neutral-200 max-w-md leading-relaxed font-sans drop-shadow">
                {activePill.subtext}
              </p>
              <div className="flex flex-wrap gap-2">
                {FOCUS_PILLS.map((pill, idx) => {
                  const isSelected = idx === selectedPillIdx;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setSelectedPillIdx(idx)}
                      className={`px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-white text-[#191817] font-bold shadow-lg'
                          : 'bg-white/10 backdrop-blur-sm text-white border border-white/30 hover:bg-white/25'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* BOTTOM CUTOUT ROW: Compact White Notch Left (from Left) & Giant Line 2 Right (from Right) */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end">
            {/* Bottom-Left White Cutout Step */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 relative bg-white text-[#191817] rounded-2xl lg:rounded-none lg:rounded-tr-[28px] m-3 lg:m-0 pt-6 pr-5 sm:pr-6 pb-4 lg:pb-5 pl-4 sm:pl-5 lg:pl-3 order-2 lg:order-1 will-change-transform"
            >
              <div
                className="hidden lg:block pointer-events-none absolute bottom-full left-0 w-7 h-7"
                style={{
                  background: 'radial-gradient(circle at 100% 0%, transparent 28px, #ffffff 28.5px)',
                }}
              />
              <div
                className="hidden lg:block pointer-events-none absolute bottom-0 left-full w-7 h-7"
                style={{
                  background: 'radial-gradient(circle at 100% 0%, transparent 28px, #ffffff 28.5px)',
                }}
              />

              <div className="flex items-start justify-between gap-3">
                <h3
                  className="text-2xl sm:text-3xl font-normal uppercase tracking-wide text-[#191817] leading-[0.95]"
                  style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
                >
                  {activePill.cornerTitle}
                </h3>
                {/* Two clean minimalist round monogram/status circles matching Image 3 cutout corner */}
                <div className="flex items-center -space-x-2 shrink-0 pt-0.5" aria-hidden="true">
                  <span className="w-8 h-8 rounded-full bg-[#191817] text-white border-2 border-white flex items-center justify-center text-[10px] font-mono font-bold shadow-sm">
                    WP
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#f4f1ea] text-[#191817] border-2 border-white flex items-center justify-center text-[10px] font-mono font-bold shadow-sm">
                    AI
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#5a5750] leading-relaxed font-sans mt-2.5">
                {activePill.cornerDesc}
              </p>
            </motion.div>

            {/* Bottom-Right Dark Extension: Giant Line 2 slides from Right */}
            <motion.div
              initial={{ opacity: 0, x: 42 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 px-5 sm:px-8 md:px-10 pt-1 pb-8 sm:pb-10 lg:pt-4 lg:pb-16 lg:pl-6 flex items-end justify-start text-left order-1 lg:order-2 will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.h2
                  key={`${activePill.id}-l2`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="text-4xl sm:text-6xl md:text-7xl xl:text-[78px] font-normal uppercase tracking-wide text-white leading-[0.88] drop-shadow-xl"
                  style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
                >
                  {activePill.line2}
                </motion.h2>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* LOWER 3-COLUMN SECTION (Left Thumbnail | Center Benefits Heading slightly down & CTA lifted up | Right Stacked Benefits lowered evenly) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-5 sm:pt-6">
          {/* Column 1 (Left ~33%): Rounded Preview Thumbnail enters from Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 px-1 sm:px-0 will-change-transform"
          >
            <motion.div
              style={{ scale: thumbScale }}
              onClick={onInquire}
              className="relative rounded-[20px] sm:rounded-[24px] overflow-hidden aspect-[16/9] bg-[#141414] border border-[#e5e2da] group cursor-pointer shadow-md"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePill.id}
                  src={activePill.cornerImage}
                  alt={activePill.cornerTitle}
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </AnimatePresence>
              <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white text-[#191817] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </motion.div>
          </motion.div>

          {/* Column 2 (Center ~33%): Heading stepped slightly down + CTA pulled cleanly upward per red arrows */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col justify-start space-y-5 lg:pt-7 px-1 sm:px-2 will-change-transform"
          >
            <h3
              className="text-3xl sm:text-4xl xl:text-[42px] font-normal uppercase tracking-wide text-[#191817] leading-[0.98]"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
            >
              Benefits You
              <br />
              Can Get By Using
              <br />
              My Services
            </h3>
            <div>
              <button
                type="button"
                onClick={onInquire}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#191817] text-[#191817] hover:bg-[#191817] hover:text-white font-sans text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-200 cursor-pointer group"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </motion.div>

          {/* Column 3 (Right ~33%): 3 Stacked Benefit Items shifted cleanly down + staggered slide from Right */}
          <div className="lg:col-span-4 divide-y divide-[#efece3] lg:pt-7 px-1 sm:px-0">
            {CLIENT_BENEFITS.map((benefit, idx) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: 36 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="py-3.5 sm:py-4 first:pt-0 last:pb-0 flex items-start gap-3.5 group will-change-transform"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-[#f4f1ea] border border-[#e5e2da] shrink-0 shadow-xs">
                  <img
                    src={benefit.thumb}
                    alt={benefit.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="space-y-1">
                  <h4
                    className="text-base sm:text-lg font-normal uppercase tracking-wide text-[#191817] leading-tight"
                    style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
                  >
                    {benefit.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-[#5a5750] leading-relaxed font-sans">
                    {benefit.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
