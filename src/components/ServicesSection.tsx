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
    cornerImage: './assets/editorial/modular-ui-3d.jpg',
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
    cornerImage: './assets/editorial/ecommerce-studio.jpg',
  },
  {
    id: 'seo-speed',
    label: 'SEO & Speed',
    line1: 'RANK HIGHER &',
    line2: 'LOAD IN A BLINK',
    subtext:
      'Core Web Vitals optimization, clean semantic markup, image compression, and SEO-friendly page hierarchy.',
    cornerTitle: 'PERFORMANCE FIRST',
    cornerDesc: 'Lean assets, structured headings, and fast mobile page speeds.',
    cornerImage: './assets/editorial/seo-speed-3d.jpg',
  },
  {
    id: 'reliability',
    label: 'Reliability',
    line1: 'DEPENDABLE CODE &',
    line2: 'CLEAN HANDOVER',
    subtext:
      'Cross-device tested interfaces in HTML, CSS & JS backed by AI-powered workflows, PHP & MySQL when custom logic is needed.',
    cornerTitle: '100% RELIABLE UX',
    cornerDesc: 'Thoroughly tested across screens with security basics and clean structure.',
    cornerImage: './assets/editorial/web-devices.jpg',
  },
];

const CLIENT_BENEFITS = [
  {
    title: 'FAST, PREDICTABLE TURNAROUND',
    detail:
      'Clear delivery timelines and quick communication so your business website or online store goes live without delays.',
    thumb: './assets/editorial/hands-typing.jpg',
  },
  {
    title: 'MODULAR WORDPRESS & ELEMENTOR',
    detail:
      'Update text, swap images, or launch new pages yourself without touching fragile code or breaking your layout.',
    thumb: './assets/editorial/modular-ui-3d.jpg',
  },
  {
    title: 'SEO-READY SPEED & RELIABILITY',
    detail:
      'Lean plugins, optimized assets, mobile-first breakpoints, and tested checkouts built for search visibility and trust.',
    thumb: './assets/editorial/seo-speed-3d.jpg',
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
      <div className="w-full px-2 sm:px-3 md:px-4 pt-2 sm:pt-3 pb-16 sm:pb-24 space-y-12 sm:space-y-16">
        {/* Cutout Bento Container occupying full screen width & height */}
        <div className="relative rounded-[24px] sm:rounded-[28px] bg-[#141414] text-white overflow-hidden lg:min-h-[calc(100dvh-1.5rem)] flex flex-col justify-between">
          <ParticleField density={34} tone="light" scrollSync />

          {/* Centered Floating Web-Portfolio 3D Diorama Backdrop */}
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
            <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/85 via-[#141414]/35 to-[#141414]/70" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/35 via-transparent to-[#141414]/90" />
          </div>

          {/* TOP CUTOUT NOTCHES */}
          <div className="relative z-20 flex items-start justify-between">
            <div className="relative bg-white text-[#191817] rounded-br-[22px] sm:rounded-br-[24px] pr-4 sm:pr-7 pb-2.5 sm:pb-3 pt-1 pl-2 sm:pl-4 flex items-center gap-1.5 sm:gap-2">
              <span className="px-3 py-1 rounded-full bg-[#191817] text-white text-[10px] sm:text-xs font-mono uppercase tracking-wider font-semibold">
                Services
              </span>
              <span className="hidden md:inline-block px-2.5 py-1 text-xs font-mono text-[#5a5750]">
                WordPress &bull; Elementor &bull; WooCommerce
              </span>
              <div
                className="pointer-events-none absolute top-0 left-full w-6 h-6"
                style={{
                  background: 'radial-gradient(circle at 100% 100%, transparent 24px, #ffffff 24.5px)',
                }}
              />
              <div
                className="pointer-events-none absolute top-full left-0 w-6 h-6"
                style={{
                  background: 'radial-gradient(circle at 100% 100%, transparent 24px, #ffffff 24.5px)',
                }}
              />
            </div>

            <div className="relative bg-white text-[#191817] rounded-bl-[22px] sm:rounded-bl-[24px] pl-4 sm:pl-7 pb-2.5 sm:pb-3 pt-1 pr-2 sm:pr-4">
              <button
                type="button"
                onClick={onInquire}
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full hover:bg-[#f4f1ea] text-[11px] sm:text-xs font-sans font-semibold text-[#191817] transition-colors cursor-pointer"
              >
                <span>Book a Call</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <div
                className="pointer-events-none absolute top-0 right-full w-6 h-6"
                style={{
                  background: 'radial-gradient(circle at 0% 100%, transparent 24px, #ffffff 24.5px)',
                }}
              />
              <div
                className="pointer-events-none absolute top-full right-0 w-6 h-6"
                style={{
                  background: 'radial-gradient(circle at 0% 100%, transparent 24px, #ffffff 24.5px)',
                }}
              />
            </div>
          </div>

          {/* UPPER DARK BAND: Lifted "BUILT FOR SPEED &" + Upper-Right Subtext & Pills cleanly above cutout seam */}
          <div className="relative z-10 px-5 sm:px-10 md:px-14 pt-8 sm:pt-12 md:pt-14 lg:pt-10 pb-4 sm:pb-6 lg:pb-16 mt-2 sm:mt-4 lg:mt-6 mb-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 order-2 lg:order-1 pt-1 lg:pt-2">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={`${activePill.id}-l1`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="text-5xl sm:text-6xl md:text-7xl xl:text-[86px] font-normal uppercase tracking-wide text-white leading-[0.88]"
                  style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
                >
                  {activePill.line1}
                </motion.h2>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-3.5 lg:pt-1">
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
            </div>
          </div>

          {/* LOWER L-SHAPED CUTOUT ROW: "SEAMLESS CONTROL" shifted upward & slightly centered-right */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Bottom-Left White Cutout Card */}
            <div className="lg:col-span-4 relative bg-white text-[#191817] rounded-2xl lg:rounded-none lg:rounded-tr-[28px] m-3 lg:m-0 pt-5 px-5 sm:px-6 lg:pr-6 pb-4 lg:pb-2 lg:pl-3 flex flex-col justify-between gap-4 order-2 lg:order-1">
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

              <div className="space-y-1 px-1">
                <h3
                  className="text-xl sm:text-2xl font-normal uppercase tracking-wide text-[#191817] leading-none"
                  style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
                >
                  {activePill.cornerTitle}
                </h3>
                <p className="text-xs text-[#5a5750] leading-relaxed font-sans">
                  {activePill.cornerDesc}
                </p>
              </div>

              <motion.div
                style={{ scale: thumbScale }}
                onClick={onInquire}
                className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#141414] border border-[#e5e2da] group cursor-pointer shadow-md"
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
                <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white text-[#191817] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </motion.div>
            </div>

            {/* Bottom-Right Dark Extension: Line 2 shifted cleanly higher & center-right toward the pills */}
            <div className="lg:col-span-8 px-5 sm:px-10 md:px-10 pt-0 pb-4 sm:pb-6 lg:pt-0 lg:pb-24 lg:-mt-10 lg:pl-20 xl:pl-28 flex items-start justify-start text-left order-1 lg:order-2">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={`${activePill.id}-l2`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="text-5xl sm:text-6xl md:text-7xl xl:text-[86px] font-normal uppercase tracking-wide text-white leading-[0.88] drop-shadow-xl"
                  style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
                >
                  {activePill.line2}
                </motion.h2>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Split: "BENEFITS YOU GET BY WORKING WITH ME" */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start pt-4 px-3 sm:px-7 md:px-10 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <h3
              className="text-3xl sm:text-5xl md:text-6xl font-normal uppercase tracking-wide text-[#191817] leading-[0.98]"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
            >
              Benefits You
              <br />
              Can Get By
              <br />
              Using My Services
            </h3>
            <button
              type="button"
              onClick={onInquire}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#191817] text-[#191817] hover:bg-[#191817] hover:text-white font-sans text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-200 cursor-pointer group"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>

          <div className="lg:col-span-7 divide-y divide-[#efece3]">
            {CLIENT_BENEFITS.map((benefit, idx) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="py-5 sm:py-6 first:pt-0 last:pb-0 flex items-start gap-4 sm:gap-5 group"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#f4f1ea] border border-[#e5e2da] shrink-0 shadow-xs">
                  <img
                    src={benefit.thumb}
                    alt={benefit.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="space-y-1 pt-0.5">
                  <h4
                    className="text-lg sm:text-2xl font-normal uppercase tracking-wide text-[#191817]"
                    style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
                  >
                    {benefit.title}
                  </h4>
                  <p className="text-xs sm:text-sm md:text-base text-[#5a5750] leading-relaxed font-sans">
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
