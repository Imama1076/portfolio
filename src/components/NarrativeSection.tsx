import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { getLenis } from '../hooks/useSmoothScroll';

const TYPEWRITER_PHRASES = [
  'amama fayyaz',
  'a wordpress builder',
  'an ai web developer',
  'an ecommerce specialist',
];

export const NarrativeSection: React.FC = () => {
  const [isCardExpanded, setIsCardExpanded] = useState(false);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(TYPEWRITER_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  // Continuous typewriter loop matching the portfolio aesthetic
  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIdx];
    let delay = isDeleting ? 45 : 85;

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
      className="w-full min-h-[88vh] lg:min-h-[92vh] bg-white border-b border-[#e5e2da] py-24 sm:py-32 md:py-40 flex items-center overflow-hidden relative bg-fixed"
      style={{
        backgroundImage: 'radial-gradient(rgba(25, 24, 23, 0.055) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
      id="intro"
    >
      {/* Slowly floating soft grey architectural circles in background */}
      <motion.div
        animate={{
          x: [0, 26, -12, 0],
          y: [0, 22, -16, 0],
          scale: [1, 1.07, 0.96, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-[#e9e4da]/85 will-change-transform"
        aria-hidden="true"
      />
      <motion.div
        animate={{
          x: [0, -24, 14, 0],
          y: [0, -20, 16, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-28 -right-20 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-[#e9e4da]/85 will-change-transform"
        aria-hidden="true"
      />

      <div className="w-full px-5 sm:px-10 md:px-14 lg:px-20 xl:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Slides in from Left on Scroll + Interactive Click-to-Expand Skills Card */}
          <motion.div
            initial={{ opacity: 0, x: -72, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-2 lg:order-1 relative flex items-center justify-center py-14 sm:py-20 lg:py-24"
          >
            {/* Large Bold AF Monogram Logo sitting clearly behind the skills card */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center z-0 overflow-visible"
              aria-hidden="true"
            >
              <img
                src="./assets/af-logo.png"
                alt=""
                className="w-[340px] sm:w-[480px] md:w-[540px] lg:w-[600px] max-w-[92vw] h-auto object-contain opacity-95 -translate-y-3 sm:-translate-y-5 select-none"
              />
            </div>

            {/* Foreground Interactive Skills Container (Click toggles bigger size smoothly) */}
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
              className={`relative z-10 w-full max-w-[350px] sm:max-w-[375px] bg-white/88 backdrop-blur-md border rounded-2xl sm:rounded-3xl p-6 sm:p-7 space-y-5 text-left cursor-pointer transition-shadow duration-300 focus:outline-none ${
                isCardExpanded
                  ? 'border-[#191817] shadow-[0_32px_80px_-14px_rgba(25,24,23,0.34)]'
                  : 'border-[#d6d2c4] shadow-[0_25px_65px_-15px_rgba(25,24,23,0.22)]'
              }`}
            >
              <div className="border-b border-[#e5e2da] pb-3.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7a776f]">
                  Core Stack &amp; Focus
                </span>
              </div>

              <div className="space-y-4 text-left">
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#7a776f]">
                    CMS &amp; eCommerce
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#191817] mt-0.5">
                    WordPress, Elementor, WooCommerce
                  </p>
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#7a776f]">
                    CMS Solutions
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#191817] mt-0.5">
                    Business Websites, Online Stores, Custom Layouts
                  </p>
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#7a776f]">
                    Web Solutions &amp; AI
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#191817] mt-0.5">
                    AI-Powered Web Apps &amp; Interactive UI
                  </p>
                </div>
              </div>
            </motion.button>
          </motion.div>

          {/* Right Side: Slides in from Right on Scroll + Live Typewriter Intro Heading */}
          <motion.div
            initial={{ opacity: 0, x: 72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 order-1 lg:order-2 space-y-5 sm:space-y-6 text-left"
          >
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#7a776f] block">
                About Me
              </span>
              <h2
                className="text-4xl sm:text-6xl md:text-7xl font-normal text-[#191817] tracking-wide leading-[1.06] uppercase min-h-[2.2em] sm:min-h-[1.15em]"
                style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
              >
                Hello, I&apos;m{' '}
                <span className="font-editorial-italic lowercase text-[#5a5750] font-normal tracking-normal inline-block">
                  {typedText}
                  <span
                    className="inline-block w-[2px] h-[0.82em] bg-[#191817] ml-1 align-middle animate-pulse"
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
