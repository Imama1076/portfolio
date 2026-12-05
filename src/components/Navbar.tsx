import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getLenis } from '../hooks/useSmoothScroll';

interface NavbarProps {
  onNavigate?: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = Math.max(260, window.innerHeight * 0.65);
      setScrolled(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMobileMenuOpen(false);
    e.preventDefault();
    if (onNavigate) {
      onNavigate(id);
    } else {
      const lenis = getLenis();
      const element = document.getElementById(id);
      if (lenis && element) {
        lenis.scrollTo(element, { duration: 1.2 });
      } else if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navItems = [
    { id: 'hero', label: 'HOME' },
    { id: 'intro', label: 'ABOUT' },
    { id: 'work', label: 'PROJECTS' },
    { id: 'services', label: 'SERVICES' },
  ];

  const isStickyVisible = scrolled || mobileMenuOpen;

  return (
    <motion.header
      initial={false}
      animate={{
        y: isStickyVisible ? 0 : -96,
        opacity: isStickyVisible ? 1 : 0,
      }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 bg-[#09090b]/88 backdrop-blur-xl border-b border-white/10 py-3.5 sm:py-4 shadow-2xl ${
        isStickyVisible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24 flex items-center justify-between gap-4">
        {/* Brand Wordmark (Unified Antonio Display Font) */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="flex items-center text-xl sm:text-2xl md:text-[26px] font-normal uppercase tracking-wide transition-transform duration-200 hover:scale-[1.02] select-none shrink-0"
          style={{ fontFamily: '"Antonio", sans-serif' }}
        >
          <span className="text-white">AMAMA</span>
          <span className="text-neutral-400 ml-1.5">FAYYAZ</span>
        </a>

        {/* Clean Minimal Desktop Links (No glass pill container) */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-300 hover:text-white transition-colors py-1 relative group cursor-pointer"
            >
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right CTA matching theme font (clean sans-serif, not mono) */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#191817] hover:bg-neutral-200 font-sans text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-200 shadow-lg hover:scale-[1.03] active:scale-95 cursor-pointer group"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Trigger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 focus:outline-none cursor-pointer rounded-lg hover:bg-neutral-800 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-neutral-800 px-6 py-6 space-y-4 overflow-hidden shadow-2xl mt-2"
          >
            <div className="flex flex-col gap-3">
              {[...navItems, { id: 'contact', label: 'HIRE ME' }].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className="text-sm font-semibold uppercase tracking-wider text-neutral-300 hover:text-white py-1.5 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
