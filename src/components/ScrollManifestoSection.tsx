import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ParticleField } from './ParticleField';

gsap.registerPlugin(ScrollTrigger);

export const ScrollManifestoSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textWrapRef = useRef<HTMLDivElement>(null);

  const manifestoText =
    'I BUILD CUSTOM WEBSITES AND HIGH-PERFORMANCE DIGITAL EXPERIENCES THAT TURN CASUAL VISITORS INTO COMMITTED CLIENTS. COMBINING INTUITIVE DESIGN, CLEAN CODE, AND FAST LOADING SPEEDS, I CRAFT SOLUTIONS BUILT TO HELP YOUR BUSINESS GROW.';

  const words = manifestoText.split(' ');

  useEffect(() => {
    const section = containerRef.current;
    const textWrap = textWrapRef.current;
    if (!section || !textWrap) return;

    const ctx = gsap.context(() => {
      const chars = textWrap.querySelectorAll<HTMLElement>('.manifesto-char');
      if (!chars.length) return;

      gsap.fromTo(
        chars,
        {
          opacity: 0.14,
          color: '#3f3f46',
          y: 6,
        },
        {
          opacity: 1,
          color: '#ffffff',
          y: 0,
          ease: 'none',
          stagger: 0.04,
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            end: 'bottom 58%',
            scrub: 0.65,
          },
        }
      );
    }, containerRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="w-full bg-white px-2 sm:px-3 md:px-4 py-4 sm:py-6 border-b border-[#e6e4de] select-none overflow-hidden"
      id="manifesto"
    >
      {/* Signature Middle Cutout Bento Shape matching Hero & Services */}
      <div
        className="relative rounded-[24px] sm:rounded-[28px] bg-[#09090b] bg-fixed text-white overflow-hidden flex flex-col justify-between min-h-[420px] sm:min-h-[480px] md:min-h-[540px]"
        style={{
          backgroundColor: '#09090b',
          backgroundImage:
            'radial-gradient(ellipse 68% 58% at 50% 45%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 42%, rgba(9,9,11,1) 78%)',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Subtle particle field behind scroll statement */}
        <ParticleField density={26} tone="light" />

        {/* TOP WHITE CUTOUT NOTCHES */}
        <div className="relative z-20 flex items-start justify-between">
          <div className="relative bg-white text-[#111113] rounded-br-[22px] sm:rounded-br-[24px] pr-4 sm:pr-7 pb-2.5 sm:pb-3 pt-1.5 pl-2.5 sm:pl-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#111113] text-white text-[10px] sm:text-xs font-mono uppercase tracking-wider font-semibold">
              02 / Craft
            </span>
            <span className="hidden sm:inline-block text-xs font-mono text-[#52525b]">
              Studio Philosophy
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

          <div className="relative bg-white text-[#111113] rounded-bl-[22px] sm:rounded-bl-[24px] pl-4 sm:pl-7 pb-2.5 sm:pb-3 pt-1.5 pr-2.5 sm:pr-4">
            <span className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#52525b] font-semibold">
              Built to Convert
            </span>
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

        {/* CENTER LETTER-BY-LETTER GSAP REVEAL */}
        <div className="w-full px-5 sm:px-10 md:px-14 lg:px-20 py-14 sm:py-20 relative z-10 flex flex-col items-center justify-center my-auto">
          <div
            ref={textWrapRef}
            className="text-center font-normal uppercase tracking-wide leading-[1.06] text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[74px] max-w-6xl mx-auto"
            style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
          >
            {words.map((word, wIdx) => (
              <span key={wIdx} className="inline-block whitespace-nowrap mx-[0.16em] my-[0.06em]">
                {word.split('').map((char, cIdx) => (
                  <span key={cIdx} className="manifesto-char inline-block will-change-transform">
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* BOTTOM-LEFT WHITE CUTOUT STEP */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 items-end">
          <div className="lg:col-span-4 relative bg-white text-[#111113] rounded-2xl lg:rounded-none lg:rounded-tr-[28px] m-3 lg:m-0 pt-4 pr-5 pb-2.5 pl-4 lg:pl-3 flex items-center justify-between gap-3">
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

            <div>
              <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[#71717a]">
                Performance Standard
              </span>
              <p
                className="text-lg sm:text-xl uppercase tracking-wide text-[#111113] leading-none mt-0.5"
                style={{ fontFamily: '"Antonio", sans-serif' }}
              >
                Clean Code &bull; Sub-Second Speed
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#f7f6f2] border border-[#e6e4de] text-[10px] font-mono uppercase tracking-wider text-[#111113] shrink-0">
              100%
            </span>
          </div>

          <div className="hidden lg:flex lg:col-span-8 px-8 pb-4 items-end justify-end">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
              WordPress &bull; Elementor &bull; WooCommerce &bull; AI Systems
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
