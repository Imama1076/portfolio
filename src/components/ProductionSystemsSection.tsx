import React from 'react';
import { CASE_STUDIES } from '../data/portfolioData';
import { CaseStudy } from '../types';
import { ArrowUpRight, Clock, ShieldCheck, Zap, Compass, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductionSystemsSectionProps {
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
}

const TRUST_STRIP_ITEMS = [
  { label: 'Trusted Quality', icon: ShieldCheck },
  { label: 'Fast Delivery', icon: Clock },
  { label: 'Web & Growth Advisory', icon: Compass },
  { label: 'Conversion Focus', icon: Zap },
  { label: 'Clean Handover', icon: Award },
];

export const ProductionSystemsSection: React.FC<ProductionSystemsSectionProps> = ({
  onSelectCaseStudy,
}) => {
  const cardHeights = [
    'h-[340px] sm:h-[430px] lg:h-[520px]',
    'h-[300px] sm:h-[370px] lg:h-[415px]',
    'h-[250px] sm:h-[290px] lg:h-[325px]',
  ];

  return (
    <section
      className="w-full bg-[#0a0a0a] text-white border-b border-neutral-800 relative select-none overflow-hidden"
      id="work"
    >
      {/* Full-Width White Centered Trust & Advisory Bar */}
      <div className="w-full bg-white text-[#191817] border-y border-[#e5e2da] py-7 sm:py-9 lg:py-10 px-4 sm:px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-5 gap-x-4 lg:gap-0 lg:divide-x lg:divide-[#e5e2da]"
        >
          {TRUST_STRIP_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex items-center justify-center gap-3 px-3 sm:px-5 py-1.5 text-sm sm:text-base font-sans font-semibold text-[#191817] tracking-wide ${
                  idx === TRUST_STRIP_ITEMS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#f4f1ea] border border-[#e5e2da] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#191817]" />
                </span>
                <span className="leading-tight text-left">{item.label}</span>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Black Featured Projects Showcase */}
      <div className="w-full px-5 sm:px-10 md:px-14 lg:px-20 xl:px-24 py-14 sm:py-20 md:py-24 space-y-10 sm:space-y-14">
        {/* Upper Split Row: Large Clean "Featured Projects" Heading Left + Bold Headline Right */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-neutral-800/80 pb-8 sm:pb-10"
        >
          {/* Left: Clean Prominent "Featured Projects" Display Title */}
          <div className="text-left">
            <h2
              className="text-4xl sm:text-6xl md:text-7xl font-light uppercase tracking-wide text-white leading-none"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 300 }}
            >
              Featured Projects
            </h2>
          </div>

          {/* Right: Bold Condensed Statement */}
          <div className="text-left lg:text-right">
            <p
              className="text-2xl sm:text-4xl md:text-5xl font-normal uppercase tracking-wide text-white leading-[0.98]"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
            >
              CRAFTED TO ELEVATE{' '}
              <span className="text-neutral-400">YOUR DIGITAL BRAND</span>
            </p>
          </div>
        </motion.div>

        {/* 3-Column Stepped Descending Cards (Large -> Medium -> Small, Strictly the 3 Featured Projects) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-start pt-2">
          {CASE_STUDIES.map((study, idx) => {
            const heightClass = cardHeights[idx] || cardHeights[0];

            return (
              <div
                key={study.id}
                className={`flex flex-col ${
                  idx === 1 ? 'lg:mt-14' : idx === 2 ? 'lg:mt-28 md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  onClick={() => onSelectCaseStudy(study)}
                  className="group cursor-pointer rounded-2xl overflow-hidden bg-[#141414] border border-neutral-800 hover:border-white/50 transition-all duration-300 shadow-2xl relative flex flex-col"
                >
                  {/* Media Frame with Descending Heights & Full Uncropped Video */}
                  <div className={`relative w-full overflow-hidden bg-black ${heightClass}`}>
                    {study.videoUrl ? (
                      <video
                        ref={(videoEl) => {
                          if (!videoEl) return;
                          videoEl.defaultMuted = true;
                          videoEl.muted = true;
                          videoEl.setAttribute('muted', '');
                          videoEl.setAttribute('playsinline', '');
                          videoEl.setAttribute('webkit-playsinline', '');
                          const triggerPlay = () => {
                            if (videoEl.paused) videoEl.play().catch(() => {});
                          };
                          triggerPlay();
                          videoEl.onloadeddata = triggerPlay;
                          videoEl.oncanplay = triggerPlay;
                        }}
                        src={study.videoUrl}
                        poster={study.imageUrl}
                        preload="metadata"
                        autoPlay
                        loop
                        muted
                        playsInline
                        disablePictureInPicture
                        className="w-full h-full object-contain bg-black transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <img
                        src={study.imageUrl}
                        alt={study.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    )}

                    {/* Bottom Gradient Overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />

                    {/* Top-Right Hover Inspect Badge */}
                    <span className="absolute top-3.5 right-3.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-[#191817] flex items-center justify-center shadow-xl opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>

                    {/* Bottom Card Metadata Overlay */}
                    <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 space-y-1.5">
                      <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-300">
                        {study.category}
                      </span>
                      <h3
                        className="text-2xl sm:text-3xl font-normal uppercase tracking-wide text-white leading-none"
                        style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
                      >
                        {study.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {study.stackBadges.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 bg-white/10 backdrop-blur-sm border border-white/15 text-[10px] font-mono text-neutral-200 rounded-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
