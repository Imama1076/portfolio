import React from 'react';
import { motion } from 'motion/react';

export const ToolkitSection: React.FC = () => {
  const qualitiesRow1 = [
    'CUSTOM WORDPRESS',
    'ELEMENTOR PRO BUILDS',
    'WOOCOMMERCE STORES',
    'SUB-SECOND SPEED',
    'RESPONSIVE DESIGN',
    'SEO & CORE WEB VITALS',
    'PIXEL-PERFECT DESIGN',
    'HIGH CONVERSION RATE',
  ];

  const qualitiesRow2 = [
    'ONLINE STORES',
    'BUSINESS WEBSITES',
    'HTML • CSS • JAVASCRIPT',
    'PHP • LARAVEL • MYSQL',
    'CLEAN MODULAR CODE',
    'MOBILE-FIRST UX',
    'FAST TURNAROUND',
    'DEDICATED QUALITY',
  ];

  return (
    <section
      id="toolkit"
      className="w-full bg-[#080808] text-white py-24 md:py-36 border-b border-[#1c1917] relative overflow-hidden select-none"
    >
      {/* Ambient background lighting */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_20%_40%,rgba(255,255,255,0.035),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24 relative z-10">
        {/* Top Header Statement: Opposite Left/Right Split Slide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12 sm:mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -56 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-4 text-left will-change-transform"
          >
            <h2
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light uppercase tracking-wide text-white leading-[1.15] sm:leading-[1.12] md:leading-[1.08]"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 300 }}
            >
              Code. Design. Speed.
              <br />
              <span className="text-neutral-400">WordPress &amp; eCommerce.</span>
              <br />
              &amp; Real Results.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 56 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 text-left lg:text-right pb-2 will-change-transform"
          >
            <p className="text-sm sm:text-base md:text-lg text-neutral-300 font-sans leading-relaxed border-l-2 lg:border-l-0 lg:border-r-2 border-white pl-4 lg:pl-0 lg:pr-4 py-1">
              &ldquo;Crafted with precision, sleek modern design, and optimized performance to elevate your brand and deliver real results.&rdquo;
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tilted Ticker Ribbons */}
      <div className="relative py-12 md:py-16 my-4 overflow-hidden w-full space-y-6 sm:space-y-8">
        {/* Ribbon 1: Angled White Ribbon */}
        <div className="w-[120%] -ml-[10%] rotate-[1.2deg] sm:rotate-[1deg] bg-white text-black py-4 sm:py-5 shadow-2xl relative z-20 flex items-center overflow-hidden border-y border-neutral-300">
          <div className="animate-marquee-slow flex items-center whitespace-nowrap">
            {[...qualitiesRow1, ...qualitiesRow1, ...qualitiesRow1, ...qualitiesRow1].map((quality, idx) => (
              <div key={`r1-${idx}`} className="flex items-center">
                <span className="text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-widest text-black">
                  {quality}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-black mx-4 sm:mx-6 shrink-0 shadow-xs" />
              </div>
            ))}
          </div>
        </div>

        {/* Ribbon 2: Dark Charcoal Ribbon */}
        <div className="w-[120%] -ml-[10%] rotate-[-1.5deg] sm:rotate-[-1.2deg] bg-[#141414] text-white py-4 sm:py-5 shadow-2xl relative z-10 flex items-center overflow-hidden border-y border-neutral-700">
          <div className="animate-marquee-slow-reverse flex items-center whitespace-nowrap">
            {[...qualitiesRow2, ...qualitiesRow2, ...qualitiesRow2, ...qualitiesRow2].map((quality, idx) => (
              <div key={`r2-${idx}`} className="flex items-center">
                <span className="text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-widest text-white">
                  {quality}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-white mx-4 sm:mx-6 shrink-0 shadow-xs" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
