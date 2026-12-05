import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import { getLenis } from '../hooks/useSmoothScroll';

interface HeroProps {
  isReady?: boolean;
  onExploreClick?: () => void;
  onContactClick?: () => void;
}

const CAPABILITY_TAGS = [
  'WordPress Architecture',
  'AI-Powered Web Apps',
  'WooCommerce Stores',
];

const HERO_NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'intro', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'services', label: 'Services' },
];

export const Hero: React.FC<HeroProps> = ({
  isReady = true,
  onExploreClick,
  onContactClick,
}) => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const navigateTo = (id: string) => {
    setMobileMenuOpen(false);
    const lenis = getLenis();
    const el = document.getElementById(id);
    if (lenis && el) {
      lenis.scrollTo(el, { duration: 1.2 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-content"
      onMouseMove={handleMouseMove}
      className="w-full h-[100dvh] min-h-[600px] bg-white p-2 sm:p-3 md:p-4 select-none overflow-hidden"
    >
      {/* Signature Inverted-Radius Cutout Bento Canvas */}
      <div className="relative w-full h-full rounded-[24px] sm:rounded-[28px] bg-[#09090b] text-white overflow-hidden flex flex-col justify-between">
        {/* Subtle Architectural Grid Backdrop */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 75% 65% at 50% 48%, black 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 48%, black 35%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Interactive Pointer-Reactive Ambient Glow */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(620px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.085), transparent 65%)`,
          }}
          aria-hidden="true"
        />

        {/* Orbiting Hairline Architectural Ring */}
        <motion.div
          animate={{
            rotate: 360,
            x: (mousePos.x - 50) * 0.25,
            y: (mousePos.y - 50) * 0.25,
          }}
          transition={{
            rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
            x: { type: 'spring', stiffness: 60, damping: 20 },
            y: { type: 'spring', stiffness: 60, damping: 20 },
          }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[490px] sm:h-[490px] lg:w-[600px] lg:h-[600px] rounded-full border border-dashed border-white/[0.08]"
          aria-hidden="true"
        />

        {/* TOP WHITE CUTOUT NOTCHES (Matching ServicesSection signature silhouette) */}
        <div className="relative z-30 flex items-start justify-between">
          {/* Top-Left White Notch: Brand Wordmark + Nav Links */}
          <div className="relative bg-white text-[#111113] rounded-br-[22px] sm:rounded-br-[26px] pr-4 sm:pr-7 pb-2.5 sm:pb-3 pt-1.5 pl-2.5 sm:pl-4 flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => navigateTo('hero')}
              className="px-3.5 py-1 rounded-full bg-[#111113] text-white text-xs sm:text-sm uppercase tracking-wide cursor-pointer hover:bg-neutral-800 transition-colors"
              style={{ fontFamily: '"Antonio", sans-serif' }}
            >
              AMAMA FAYYAZ
            </button>

            <nav className="hidden md:flex items-center gap-5 lg:gap-7">
              {HERO_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[#52525b] hover:text-[#111113] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Smooth inverted radial fillets */}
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

          {/* Top-Right White Notch: Hire Me CTA + Mobile Drawer Trigger */}
          <div className="relative bg-white text-[#111113] rounded-bl-[22px] sm:rounded-bl-[26px] pl-4 sm:pl-7 pb-2.5 sm:pb-3 pt-1.5 pr-2.5 sm:pr-4 flex items-center gap-2">
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f7f6f2] hover:bg-[#111113] hover:text-white border border-[#e6e4de] text-[11px] sm:text-xs font-sans font-semibold text-[#111113] transition-all cursor-pointer"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-1.5 rounded-full text-[#111113] hover:bg-[#f7f6f2] cursor-pointer"
              aria-label="Toggle mobile navigation"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            {/* Smooth inverted radial fillets */}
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

        {/* Mobile Drawer Dropdown inside Hero Cutout */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="md:hidden absolute top-14 inset-x-4 z-40 rounded-2xl bg-[#121215]/95 backdrop-blur-xl border border-white/15 p-4 flex flex-col gap-2 shadow-2xl"
            >
              {HERO_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className="text-left px-3 py-2 rounded-xl text-xs font-semibold uppercase tracking-[0.18em] text-neutral-200 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* CENTER ARCHITECTURAL DISPLAY AREA */}
        <div className="w-full px-5 sm:px-8 md:px-12 relative z-10 my-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mb-3 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/12 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-300"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for Select Projects
          </motion.div>

          <div className="overflow-hidden w-full">
            <motion.h1
              initial={{ y: '105%', opacity: 0 }}
              animate={isReady ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
              transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-[14.5vw] sm:text-[13vw] md:text-[12vw] lg:text-[152px] xl:text-[185px] font-normal uppercase leading-[0.88] tracking-tight text-center w-full whitespace-nowrap select-none"
              style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
            >
              <span className="text-white">AMAMA </span>
              <span className="bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent">
                FAYYAZ
              </span>
            </motion.h1>
          </div>

          {/* Interactive Capability Micro-Chips */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            {CAPABILITY_TAGS.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/12 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.15em] text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* BOTTOM L-SHAPED CUTOUT ROW (Same Iconic Bento Silhouette as ServicesSection) */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 items-end">
          {/* Bottom-Left White Cutout Corner Step */}
          <div className="lg:col-span-5 relative bg-white text-[#111113] rounded-2xl lg:rounded-none lg:rounded-tr-[28px] m-3 lg:m-0 pt-4 sm:pt-5 pr-5 sm:pr-7 pb-3 sm:pb-3.5 pl-4 sm:pl-5 lg:pl-3 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-3 order-2 lg:order-1">
            {/* Inverted radial fillets connecting seamlessly to white Hero border */}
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

            <div className="space-y-1 text-left">
              <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[#71717a]">
                WordPress &bull; AI Web &bull; CMS
              </span>
              <p
                className="text-xl sm:text-2xl font-normal uppercase tracking-wide text-[#111113] leading-none"
                style={{ fontFamily: '"Antonio", sans-serif' }}
              >
                Websites Engineered to Convert
              </p>
            </div>

            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#111113] text-white hover:bg-neutral-800 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-200 shadow-md hover:scale-[1.03] active:scale-95 cursor-pointer shrink-0 group"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Bottom-Right Dark Extension: Positioning Copy + Scroll Indicator */}
          <div className="lg:col-span-7 px-5 sm:px-8 md:px-10 pb-4 sm:pb-6 lg:pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-left order-1 lg:order-2">
            <p className="text-xs sm:text-sm text-neutral-300 max-w-md leading-relaxed font-sans text-center sm:text-left">
              Modern custom WordPress builds, modular Elementor systems, WooCommerce stores &amp; intelligent interactive interfaces.
            </p>

            <button
              type="button"
              onClick={() => navigateTo('intro')}
              className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0 group"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
