import React, { useEffect, useRef } from 'react';
import { CASE_STUDIES } from '../data/portfolioData';
import { CaseStudy } from '../types';
import { ArrowUpRight, Clock, ShieldCheck, Zap, Compass, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const cardHeights = [
    'h-[400px] sm:h-[440px] lg:h-[480px]',
    'h-[400px] sm:h-[440px] lg:h-[480px]',
    'h-[400px] sm:h-[440px] lg:h-[480px]',
  ];

  // Continuous scroll-scrubbed staircase & header motion (uniform heights, descending stair offsets)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (stripRef.current) {
        gsap.fromTo(
          stripRef.current.children,
          { opacity: 0.25, y: 18 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: stripRef.current,
              start: 'top 92%',
              end: 'top 62%',
              scrub: 0.7,
            },
          }
        );
      }

      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0.2, y: 32 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 90%',
              end: 'top 58%',
              scrub: 0.8,
            },
          }
        );
      }

      const mm = gsap.matchMedia();
      const cards = gsap.utils.toArray<HTMLElement>('.staircase-project-card');

      mm.add('(min-width: 1024px)', () => {
        cards.forEach((card, idx) => {
          const startY = 44 + idx * 36;

          gsap.fromTo(
            card,
            { opacity: 0.25, y: startY, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: gridRef.current || card,
                start: 'top 92%',
                end: 'center 48%',
                scrub: 0.85,
              },
            }
          );
        });
      });

      mm.add('(max-width: 1023px)', () => {
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0.25, y: 42, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 48%',
                scrub: 0.75,
              },
            }
          );
        });
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#0a0a0a] text-white border-b border-neutral-800 relative select-none overflow-hidden"
      id="work"
    >
      {/* Full-Width Minimal White Trust Marquee Loop (Shows 2-3 items at a time on mobile, smooth continuous loop) */}
      <div
        className="w-full bg-white text-[#111113] border-y border-[#e6e4de] py-5 sm:py-6 overflow-hidden relative"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
        }}
      >
        <div ref={stripRef} className="animate-marquee-slow flex items-center whitespace-nowrap">
          {[...TRUST_STRIP_ITEMS, ...TRUST_STRIP_ITEMS, ...TRUST_STRIP_ITEMS, ...TRUST_STRIP_ITEMS].map(
            (item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.label}-${idx}`}
                  className="flex items-center gap-2.5 sm:gap-3 px-6 sm:px-10 lg:px-12 border-r border-[#e6e4de] text-sm sm:text-base font-sans font-semibold text-[#111113] tracking-normal shrink-0"
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#111113] shrink-0 stroke-[1.8]" />
                  <span>{item.label}</span>
                </div>
              );
            }
          )}
        </div>
      </div>

      {/* Black Featured Projects Staircase Showcase */}
      <div className="w-full px-5 sm:px-10 md:px-14 lg:px-20 xl:px-24 py-14 sm:py-20 md:py-24 space-y-10 sm:space-y-12">
        {/* Upper Split Row: Prominent "Featured Projects" Left + Stacked Headline Right */}
        <div
          ref={headerRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
        >
          <div className="lg:col-span-5 text-left">
            <h2
              className="text-4xl sm:text-6xl md:text-7xl font-light uppercase tracking-wide text-white leading-none"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 300 }}
            >
              Featured Projects
            </h2>
          </div>

          <div className="lg:col-span-7 text-left lg:text-right">
            <p
              className="text-3xl sm:text-5xl md:text-6xl xl:text-[62px] font-normal uppercase tracking-wide text-white leading-[1.12] sm:leading-[1.08]"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
            >
              OUR WEBSITES ARE
              <br />
              CRAFTED TO ELEVATE
              <br />
              <span className="text-neutral-400">YOUR DIGITAL BRAND</span>
            </p>
          </div>
        </div>

        {/* 3-Column Uniform Tall Staircase Cards matching red portrait step layout */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-start pt-2 pb-14 lg:pb-20"
        >
          {CASE_STUDIES.map((study, idx) => {
            const heightClass = cardHeights[idx] || cardHeights[0];

            return (
              <div
                key={study.id}
                className={`staircase-project-card flex flex-col will-change-transform ${idx === 1 ? 'lg:mt-20' : idx === 2 ? 'lg:mt-40 md:col-span-2 lg:col-span-1' : 'lg:mt-0'
                  }`}
              >
                <article
                  onClick={() => onSelectCaseStudy(study)}
                  className="group cursor-pointer rounded-2xl overflow-hidden bg-[#141414] border border-neutral-800 hover:border-white/50 transition-all duration-300 shadow-2xl relative flex flex-col hover:-translate-y-1"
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
                            if (videoEl.paused) videoEl.play().catch(() => { });
                          };
                          triggerPlay();
                          videoEl.onloadeddata = triggerPlay;
                          videoEl.oncanplay = triggerPlay;
                        }}
                        src={study.videoUrl}
                        poster={study.imageUrl}
                        preload="none"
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
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
