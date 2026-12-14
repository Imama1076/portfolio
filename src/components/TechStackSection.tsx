import React from 'react';
import { motion } from 'motion/react';

interface TechItem {
  id: string;
  name: string;
  logoUrl: string;
}

const TECH_ROW_1: TechItem[] = [
  { id: 'wordpress', name: 'WordPress', logoUrl: './logos/wordpress.webp' },
  { id: 'antigravity', name: 'Google Antigravity', logoUrl: './logos/antigravity.webp' },
  { id: 'woocommerce', name: 'WooCommerce', logoUrl: './logos/woocommerce.webp' },
  { id: 'laravel', name: 'Laravel', logoUrl: './logos/laravel.webp' },
  { id: 'mysql', name: 'MySQL', logoUrl: './logos/mysql.webp' },
  { id: 'elementor', name: 'Elementor', logoUrl: './logos/elementor.webp' },
];

const TECH_ROW_2: TechItem[] = [
  { id: 'aistudio', name: 'Google AI Studio', logoUrl: './logos/ai-studio.webp' },
  { id: 'javascript', name: 'JavaScript', logoUrl: './logos/javascript.webp' },
  { id: 'html5', name: 'HTML5', logoUrl: './logos/html5.webp' },
  { id: 'css3', name: 'CSS3', logoUrl: './logos/css3.webp' },
  { id: 'bootstrap', name: 'Bootstrap 5', logoUrl: './logos/bootstrap.svg' },
  { id: 'github', name: 'GitHub', logoUrl: './logos/github.webp' },
  { id: 'tailwind', name: 'Tailwind CSS', logoUrl: './logos/tailwind.svg' },
];

export const TechStackSection: React.FC = () => {
  return (
    <section
      id="tech-stack"
      className="w-full bg-white px-2 sm:px-3 md:px-4 py-4 sm:py-6 overflow-hidden relative select-none"
    >
      {/* Signature Cutout Bento Shape matching Hero, Manifesto, and Services */}
      <div className="relative rounded-[24px] sm:rounded-[28px] bg-[#09090b] text-white overflow-hidden flex flex-col justify-between">
        {/* TOP WHITE CUTOUT NOTCHES */}
        <div className="relative z-20 flex items-start justify-between">
          <div className="relative bg-white text-[#111113] rounded-br-[22px] sm:rounded-br-[24px] pr-4 sm:pr-7 pb-2.5 sm:pb-3 pt-1.5 pl-2.5 sm:pl-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#111113] text-white text-[10px] sm:text-xs font-mono uppercase tracking-wider font-semibold">
              Tech Stack
            </span>
            <span className="hidden sm:inline-block text-xs font-mono text-[#52525b]">
              Core Tools &amp; Frameworks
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
              Production Ready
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

        <div className="py-12 sm:py-16 md:py-20">
          <div className="w-full px-5 sm:px-10 md:px-14 lg:px-20 mb-10 sm:mb-14 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
              <motion.div
                initial={{ opacity: 0, x: -48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2.5 will-change-transform"
              >
                <h2
                  className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light uppercase tracking-wide text-white leading-none"
                  style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 300 }}
                >
                  TECH STACK &amp; SKILLS
                </h2>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, x: 48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm text-neutral-400 max-w-sm font-sans leading-relaxed md:text-right will-change-transform"
              >
                WordPress, Elementor &amp; WooCommerce at the core — backed by HTML, CSS, JavaScript, PHP, Laravel &amp; MySQL.
              </motion.p>
            </div>
          </div>

      {/* Marquee Display with graceful horizontal edge fade */}
      <div
        className="space-y-4 sm:space-y-6 md:space-y-7 relative z-10"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 7%, black 93%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 7%, black 93%, transparent)',
        }}
      >
        {/* Row 1: Leftward infinite track */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee-slow flex items-center gap-4 sm:gap-6 md:gap-8 whitespace-nowrap pl-4">
            {[...TECH_ROW_1, ...TECH_ROW_1, ...TECH_ROW_1, ...TECH_ROW_1].map((tech, idx) => (
              <div
                key={`${tech.id}-row1-${idx}`}
                className="min-w-[190px] sm:min-w-[240px] md:min-w-[310px] h-[72px] sm:h-[88px] md:h-[108px] bg-[#111111] hover:bg-[#181818] border border-[#242424] hover:border-white/35 rounded-xl sm:rounded-2xl px-5 sm:px-7 md:px-8 py-3 sm:py-4 flex items-center justify-center gap-3.5 sm:gap-5 transition-all duration-300 shadow-xl cursor-default shrink-0 hover:-translate-y-0.5"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center shrink-0">
                  <img
                    src={tech.logoUrl}
                    alt={`${tech.name} logo`}
                    className="max-w-full max-h-full object-contain filter drop-shadow brightness-110"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <span className="text-sm sm:text-lg md:text-xl font-bold text-white tracking-wide font-sans">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Rightward infinite track */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee-slow-reverse flex items-center gap-4 sm:gap-6 md:gap-8 whitespace-nowrap pl-4">
            {[...TECH_ROW_2, ...TECH_ROW_2, ...TECH_ROW_2, ...TECH_ROW_2].map((tech, idx) => (
              <div
                key={`${tech.id}-row2-${idx}`}
                className="min-w-[190px] sm:min-w-[240px] md:min-w-[310px] h-[72px] sm:h-[88px] md:h-[108px] bg-[#111111] hover:bg-[#181818] border border-[#242424] hover:border-white/35 rounded-xl sm:rounded-2xl px-5 sm:px-7 md:px-8 py-3 sm:py-4 flex items-center justify-center gap-3.5 sm:gap-5 transition-all duration-300 shadow-xl cursor-default shrink-0 hover:-translate-y-0.5"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center shrink-0">
                  <img
                    src={tech.logoUrl}
                    alt={`${tech.name} logo`}
                    className="max-w-full max-h-full object-contain filter drop-shadow brightness-110"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <span className="text-sm sm:text-lg md:text-xl font-bold text-white tracking-wide font-sans">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
        </div>
      </div>
    </section>
  );
};
