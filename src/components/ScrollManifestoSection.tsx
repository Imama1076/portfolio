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
      className="w-full bg-black bg-fixed bg-cover bg-center text-white relative py-24 sm:py-32 md:py-40 border-y border-neutral-900 overflow-hidden select-none"
      style={{
        backgroundColor: '#000000',
        backgroundImage: 'url("./assets/editorial/arch-mono.jpg")',
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
      }}
      id="manifesto"
    >
      {/* Dark architectural scrim so fixed backdrop movement stands out while keeping white text razor-sharp */}
      <div
        className="pointer-events-none absolute inset-0 bg-black/78"
        aria-hidden="true"
      />

      {/* Subtle particle field behind scroll statement */}
      <ParticleField density={26} tone="light" />

      {/* Subtle ambient vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(255,255,255,0.03),rgba(0,0,0,0.65)_75%)]"
        aria-hidden="true"
      />

      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24 relative z-10 flex flex-col items-center justify-center">
        {/* Letter-by-Letter GSAP Scroll Reveal */}
        <div
          ref={textWrapRef}
          className="text-center font-normal uppercase tracking-normal leading-[1.06] text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] max-w-6xl mx-auto"
          style={{ fontFamily: '"Bebas Neue", "Antonio", "Oswald", sans-serif' }}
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
    </section>
  );
};
