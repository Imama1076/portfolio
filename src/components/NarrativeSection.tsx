import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { getLenis } from '../hooks/useSmoothScroll';

export const NarrativeSection: React.FC = () => {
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
      {/* Subtle architectural corner shapes */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-[#f4f1ea]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -right-20 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-[#f4f1ea]"
        aria-hidden="true"
      />

      <div className="w-full px-5 sm:px-10 md:px-14 lg:px-20 xl:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Giant Transparent AF Logo BEHIND the Skills Container */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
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

            {/* Foreground Frosted Skills Container in Front of Giant AF Logo */}
            <div className="relative z-10 w-full max-w-[350px] sm:max-w-[375px] bg-white/85 backdrop-blur-md border border-[#d6d2c4] rounded-2xl sm:rounded-3xl p-6 sm:p-7 shadow-[0_25px_65px_-15px_rgba(25,24,23,0.22)] space-y-5">
              <div className="flex items-center justify-between border-b border-[#e5e2da] pb-3.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7a776f]">
                  Core Stack &amp; Focus
                </span>
                <span className="w-2 h-2 rounded-full bg-[#191817]" />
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
            </div>
          </motion.div>

          {/* Right Side: Clean Intro Typography, Role, Bio & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 order-1 lg:order-2 space-y-5 sm:space-y-6 text-left"
          >
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#7a776f] block">
                About Me
              </span>
              <h2
                className="text-4xl sm:text-6xl md:text-7xl font-normal text-[#191817] tracking-wide leading-[1.0] uppercase"
                style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
              >
                Hello, I&apos;m{' '}
                <span className="font-editorial-italic lowercase text-[#5a5750] font-normal tracking-normal">
                  Amama Fayyaz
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
