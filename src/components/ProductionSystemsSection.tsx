import React, { useState, useEffect, useRef } from 'react';
import { CASE_STUDIES } from '../data/portfolioData';
import { CaseStudy } from '../types';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

interface ProductionSystemsSectionProps {
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
}

interface StackedCardProps {
  study: CaseStudy;
  index: number;
  total: number;
  isDesktop: boolean;
  progress: MotionValue<number>;
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
}

const StackedProjectCard: React.FC<StackedCardProps> = ({
  study,
  index,
  total,
  isDesktop,
  progress,
  onSelectCaseStudy,
}) => {
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const startRange = index / total;
  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);
  const overlayOpacity = useTransform(
    progress,
    [startRange, Math.min(startRange + 0.35, 1)],
    [0, index === total - 1 ? 0 : 0.08]
  );

  return (
    <div
      style={{
        top: isDesktop ? `${96 + index * 24}px` : `${68 + index * 14}px`,
        zIndex: 20 + index,
      }}
      className="sticky w-full mb-[16vh] sm:mb-[20vh] md:mb-[22vh] last:mb-0"
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="w-full bg-white border border-[#d6d2c4] rounded-2xl shadow-[0_24px_60px_-15px_rgba(25,24,23,0.14)] p-4 sm:p-7 md:p-9 lg:p-11 flex flex-col justify-between overflow-hidden relative group transition-shadow duration-300 hover:shadow-[0_30px_70px_-15px_rgba(25,24,23,0.2)]"
      >
        {/* Subtle depth dimming when covered by subsequent cards */}
        {index < total - 1 && (
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="pointer-events-none absolute inset-0 bg-[#191817] z-30 rounded-2xl"
            aria-hidden="true"
          />
        )}

        {/* Top Architectural Index Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 sm:pb-5 border-b border-[#efece3] relative z-10 text-[11px] font-mono uppercase tracking-[0.16em] text-[#7a776f]">
          <span className="text-[#191817] font-semibold">Case Study {study.number}</span>
          <span className="hidden sm:inline-block text-[#5a5750]">{study.role}</span>
        </div>

        {/* Subtle Background Watermark Numeral */}
        <span className="absolute right-4 -bottom-4 sm:right-6 sm:-bottom-6 text-[100px] sm:text-[150px] md:text-[190px] lg:text-[220px] font-bold text-[#f7f5ef] select-none pointer-events-none leading-none -z-0">
          {study.number}
        </span>

        {/* Card Main Body: 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 xl:gap-14 py-3.5 sm:py-6 md:py-7 items-center relative z-10 flex-grow">
          {/* Left Column: Title, Narrative, Technologies, Inspect Button */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-5 text-left order-2 lg:order-1">
            <div>
              <h3
                className="text-2xl sm:text-5xl md:text-6xl font-normal uppercase text-[#191817] tracking-wide leading-none"
                style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
              >
                {study.title}
              </h3>
              {study.subheading && (
                <p className="text-xs sm:text-base md:text-lg text-[#5a5750] font-sans font-medium mt-1">
                  {study.subheading}
                </p>
              )}
            </div>

            {/* Narrative Description */}
            <p className="text-xs sm:text-sm md:text-[15px] text-[#3b3a36] leading-relaxed font-sans line-clamp-3 sm:line-clamp-none">
              {study.leadParagraph}
            </p>

            {/* Stack Badges */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#7a776f] block">
                {study.stackHeading || 'Core Technologies:'}
              </span>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {study.stackBadges.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 sm:px-3 py-1 bg-[#f4f1ea] border border-[#dbd7cd] text-[11px] sm:text-xs font-mono text-[#191817] font-medium rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onSelectCaseStudy(study)}
                className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 bg-[#191817] hover:bg-neutral-800 text-white text-xs font-mono uppercase tracking-wider rounded-full transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-95 cursor-pointer group/btn"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Right Column: High-Res Interactive Browser Frame */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div
              onClick={() => onSelectCaseStudy(study)}
              className="group/img cursor-pointer rounded-xl overflow-hidden border border-[#d6d2c4] bg-[#141414] shadow-xl transition-all duration-300 hover:border-[#191817]"
            >
              {/* Browser Window Chrome Top Bar */}
              <div className="bg-[#1f1e1d] px-3.5 sm:px-4 py-2.5 border-b border-[#333333] flex items-center justify-between">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                  {study.id}.preview
                </span>
              </div>

              {/* Project Showcase Image / Live Video */}
              <div className="relative overflow-hidden bg-[#1a1a1a] h-[165px] sm:h-[250px] md:h-[330px] lg:h-[380px]">
                {study.videoUrl ? (
                  <div className="relative w-full h-full bg-black">
                    <video
                      ref={(videoEl) => {
                        if (!videoEl) return;
                        videoEl.defaultMuted = true;
                        videoEl.muted = true;
                        videoEl.setAttribute('muted', '');
                        videoEl.setAttribute('playsinline', '');
                        videoEl.setAttribute('webkit-playsinline', '');

                        const triggerPlay = () => {
                          if (videoEl.paused) {
                            videoEl.play().catch(() => { });
                          }
                        };

                        triggerPlay();
                        videoEl.onloadeddata = triggerPlay;
                        videoEl.oncanplay = triggerPlay;
                        videoEl.onpause = () => {
                          if (!document.hidden) triggerPlay();
                        };
                        videoEl.onended = () => {
                          videoEl.currentTime = 0;
                          triggerPlay();
                        };

                        if ('IntersectionObserver' in window) {
                          const observer = new IntersectionObserver(
                            (entries) => {
                              entries.forEach((entry) => {
                                if (entry.isIntersecting) triggerPlay();
                              });
                            },
                            { threshold: 0.1 }
                          );
                          observer.observe(videoEl);
                        }
                      }}
                      src={study.videoUrl}
                      poster={study.imageUrl}
                      preload="metadata"
                      autoPlay
                      loop
                      muted
                      playsInline
                      disablePictureInPicture
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <img
                    src={study.imageUrl}
                    alt={study.imageAlt}
                    className="w-full h-full object-contain sm:object-cover sm:object-top transition-transform duration-700 ease-out group-hover/img:scale-[1.03] bg-[#0c0c0c]"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      const fallback = target.parentElement?.querySelector('.fallback-container');
                      if (fallback) fallback.classList.remove('hidden');
                    }}
                  />
                )}

                {/* Hover Overlay Hint */}
                <div className="absolute inset-0 bg-[#000000]/35 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <span className="px-4 py-2 bg-white text-[#191817] rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider font-bold shadow-2xl">
                    Click to View Project
                  </span>
                </div>

                {/* Fallback container */}
                <div className="fallback-container hidden absolute inset-0 bg-[#1f1e1d] flex flex-col items-center justify-center p-6 text-center text-white">
                  <Sparkles className="w-8 h-8 text-neutral-400 mb-3" />
                  <span className="font-mono text-sm uppercase tracking-wider text-white mb-1">
                    {study.title}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card Bottom Strip */}
        <div className="pt-3 sm:pt-4 border-t border-[#f0eee6] flex items-center justify-between text-[11px] sm:text-xs font-mono text-[#7a776f] relative z-10">
          <div>
            STATUS: <span className="text-[#191817] font-semibold">{study.timeline}</span>
          </div>
          <span className="text-[#a09d95]">0{index + 1} / 0{total}</span>
        </div>
      </motion.article>
    </div>
  );
};

export const ProductionSystemsSection: React.FC<ProductionSystemsSectionProps> = ({
  onSelectCaseStudy,
}) => {
  const [isDesktop, setIsDesktop] = useState(false);
  const deckContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: deckContainerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  return (
    <section
      className="w-full bg-[#fbf9f5] border-b border-[#e5e2da] relative pt-16 sm:pt-24 md:pt-28 pb-16 sm:pb-24 md:pb-32"
      id="work"
    >
      {/* Clean Section Header (Balanced width) */}
      <div className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 mb-10 sm:mb-14 md:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="pb-6 border-b border-[#e5e2da]"
        >
          <h2
            className="text-4xl sm:text-6xl md:text-7xl font-light uppercase text-[#191817] tracking-wide leading-none"
            style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 300 }}
          >
            Featured Projects
          </h2>
        </motion.div>
      </div>

      {/* Stacking Cards Deck (Balanced narrower card width) */}
      <div
        ref={deckContainerRef}
        className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 relative"
      >
        {CASE_STUDIES.map((study, index) => (
          <StackedProjectCard
            key={study.id}
            study={study}
            index={index}
            total={CASE_STUDIES.length}
            isDesktop={isDesktop}
            progress={scrollYProgress}
            onSelectCaseStudy={onSelectCaseStudy}
          />
        ))}
      </div>
    </section>
  );
};
