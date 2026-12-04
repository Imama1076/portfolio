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
      className="w-full bg-white border-b border-[#e5e2da] py-16 sm:py-24 md:py-32 overflow-hidden relative"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Side: Geometric Backdrop + Branded AF Monogram Studio Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-2 lg:order-1 relative flex items-center justify-center py-6 sm:py-8"
          >
            {/* Geometric circle + architectural bars */}
            <div
              className="pointer-events-none absolute w-52 h-52 sm:w-76 sm:h-76 rounded-full bg-[#191817] -translate-x-5 sm:-translate-x-10 -translate-y-4"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute right-2 sm:right-6 top-2 w-10 sm:w-14 h-44 sm:h-64 rounded-xl bg-[#eae6dc]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-2 sm:left-4 bottom-2 w-24 sm:w-32 h-7 sm:h-9 rounded-xl bg-[#dbd7cd]"
              aria-hidden="true"
            />

            {/* Foreground Studio Identity & Skills Card with AF Monogram Logo */}
            <div className="relative z-10 w-full max-w-[440px] bg-[#fbf9f5] border border-[#d6d2c4] rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
              {/* Brand Header featuring AF Monogram Logo */}
              <div className="flex items-center justify-between gap-4 border-b border-[#e5e2da] pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white border border-[#e5e2da] p-2 flex items-center justify-center shadow-xs shrink-0">
                    <img
                      src="./assets/af-logo.jpg"
                      alt="Amama Fayyaz monogram logo"
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#7a776f]">
                      Studio Identity
                    </span>
                    <p
                      className="text-lg sm:text-xl font-normal uppercase tracking-wide text-[#191817] leading-tight"
                      style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
                    >
                      Amama Fayyaz
                    </p>
                  </div>
                </div>
                <span className="w-2 h-2 rounded-full bg-[#191817] shrink-0" />
              </div>

              {/* Core Stack Rows */}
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
                    Frontend
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#191817] mt-0.5">
                    HTML, CSS, JavaScript
                  </p>
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#7a776f]">
                    Web Solutions &amp; AI
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#191817] mt-0.5">
                    AI-Powered Web Apps, PHP, MySQL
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
