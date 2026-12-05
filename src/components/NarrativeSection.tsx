import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { getLenis } from '../hooks/useSmoothScroll';
import { ParticleLogoCanvas } from './ParticleLogoCanvas';

const TYPEWRITER_PHRASES = [
  'amama fayyaz',
  'a wordpress developer',
  'an ai web builder',
  'an ecommerce specialist',
];

export const NarrativeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isCardExpanded, setIsCardExpanded] = useState(false);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(TYPEWRITER_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Continuous typewriter loop matching unified modern geometric sans
  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIdx];
    let delay = isDeleting ? 42 : 82;

    if (!isDeleting && charCount === currentPhrase.length) {
      delay = phraseIdx === 0 ? 2200 : 1600;
    } else if (isDeleting && charCount === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentPhrase.length) {
          setCharCount((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, phraseIdx]);

  const typedText = TYPEWRITER_PHRASES[phraseIdx].slice(0, charCount);

  const handleContactClick = () => {
    const lenis = getLenis();
    const el = document.getElementById('contact');
    if (lenis && el) {
      lenis.scrollTo(el, { duration: 1.2 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-[88vh] lg:min-h-[92vh] bg-white border-b border-[#e6e4de] py-24 sm:py-32 md:py-40 flex items-center overflow-hidden relative bg-fixed"
      style={{
        backgroundImage: 'radial-gradient(rgba(17, 17, 19, 0.05) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
      id="intro"
    >
      {/* Slowly floating soft ambient geometry in background */}
      <motion.div
        animate={{
          x: [0, 26, -12, 0],
          y: [0, 22, -16, 0],
          scale: [1, 1.07, 0.96, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-[#f1efe9] will-change-transform"
        aria-hidden="true"
      />
      <motion.div
        animate={{
          x: [0, -24, 14, 0],
          y: [0, -20, 16, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-28 -right-20 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-[#f1efe9] will-change-transform"
        aria-hidden="true"
      />

      <div className="w-full px-5 sm:px-10 md:px-14 lg:px-20 xl:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Scroll-Assembled 3D Particle AF Logo BEHIND Interactive Frosted Card */}
          <motion.div
            initial={{ opacity: 0, x: -72, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-2 lg:order-1 relative flex items-center justify-center py-20 sm:py-24 lg:py-28 min-h-[380px] sm:min-h-[460px]"
          >
            {/* Interactive 3D Particle Sculpture that gathers into AF Logo shape on scroll */}
            <div className="absolute -inset-x-6 -inset-y-8 sm:-inset-10 z-0 flex items-center justify-center pointer-events-auto">
              <ParticleLogoCanvas scrollProgress={scrollYProgress} />
            </div>

            {/* Foreground Interactive Frosted Glass Skills Container */}
            <motion.button
              type="button"
              onClick={() => setIsCardExpanded((prev) => !prev)}
              animate={{
                scale: isCardExpanded ? 1.09 : 1,
                y: isCardExpanded ? -6 : 0,
              }}
              whileHover={{ scale: isCardExpanded ? 1.1 : 1.025 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              aria-pressed={isCardExpanded}
              className={`relative z-10 w-full max-w-[340px] sm:max-w-[365px] bg-white/82 backdrop-blur-xl border rounded-2xl p-6 sm:p-7 space-y-5 text-left cursor-pointer transition-shadow duration-300 focus:outline-none ${
                isCardExpanded
                  ? 'border-[#111113] shadow-[0_32px_80px_-14px_rgba(17,17,19,0.28)]'
                  : 'border-[#d6d3cb] shadow-[0_24px_60px_-15px_rgba(17,17,19,0.18)]'
              }`}
            >
              <div className="border-b border-[#e6e4de] pb-3.5 flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#71717a]">
                  Core Stack &amp; Focus
                </span>
                <span className="text-[10px] font-mono text-[#71717a] uppercase tracking-wider">
                  {isCardExpanded ? 'Zoomed' : 'Click'}
                </span>
              </div>

              <div className="space-y-4 text-left">
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#71717a]">
                    CMS &amp; eCommerce
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#111113] mt-0.5">
                    WordPress, Elementor, WooCommerce
                  </p>
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#71717a]">
                    CMS Solutions
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#111113] mt-0.5">
                    Business Websites, Online Stores, Custom Layouts
                  </p>
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#71717a]">
                    Web Solutions &amp; AI
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#111113] mt-0.5">
                    AI-Powered Web Apps &amp; Interactive UI
                  </p>
                </div>
              </div>
            </motion.button>
          </motion.div>

          {/* Right Side: Unified Modern Typography & Live Typewriter Heading */}
          <motion.div
            initial={{ opacity: 0, x: 72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 order-1 lg:order-2 space-y-5 sm:space-y-6 text-left"
          >
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#71717a] block">
                01 / About Me
              </span>
              <h2
                className="text-4xl sm:text-6xl md:text-7xl font-normal text-[#111113] tracking-wide leading-[1.06] uppercase min-h-[2.2em] sm:min-h-[1.15em]"
                style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
              >
                Hello, I&apos;m{' '}
                <span className="font-editorial-italic lowercase text-[#52525b] tracking-tight inline-block">
                  {typedText}
                  <span
                    className="inline-block w-[2px] h-[0.78em] bg-[#111113] ml-1 align-middle animate-pulse"
                    aria-hidden="true"
                  />
                </span>
              </h2>
              <p className="text-lg sm:text-xl font-semibold text-[#191817] pt-1">
                WordPress &amp; Web Solutions Developer
              </p>
            </div>

            <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-[#4b4943] leading-[1.8] max-w-2xl font-sans">
              <p>
                I specialize in building clean, fast, and conversion-focused <strong className="font-semibold text-[#191817]">WordPress websites</strong>, custom <strong className="font-semibold text-[#191817]">Elementor layouts</strong>, <strong className="font-semibold text-[#191817]">WooCommerce stores</strong>, and modern <strong className="font-semibold text-[#191817]">AI-powered web solutions</strong> tailored for growing brands.
              </p>
              <p>
                My priority is simple: reliable execution, quick turnaround times, responsive mobile design, and clean structure — so your website loads fast, earns trust, and is effortless for you to manage after handover.
              </p>
            </div>

            {/* Action CTA */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleContactClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#191817] hover:bg-neutral-800 text-white font-sans text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-200 shadow-lg hover:scale-[1.02] active:scale-95 cursor-pointer w-fit group"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
