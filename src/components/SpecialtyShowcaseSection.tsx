import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SpecialtyShowcaseSectionProps {
  onInquire?: () => void;
}

interface SpecialtyItem {
  id: string;
  label: string;
  summary: string;
  stack: string;
  cardIndex: number;
  bracketImage: string;
}

const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'wordpress',
    label: 'WORDPRESS',
    summary: 'Custom WordPress websites built for clean brand presentation, speed, and easy content control.',
    stack: 'CMS & eCommerce • WordPress',
    cardIndex: 2,
    bracketImage: './assets/editorial/modular-ui-3d.jpg',
  },
  {
    id: 'elementor',
    label: 'ELEMENTOR PRO',
    summary: 'Modular, responsive Elementor layouts with custom CSS polish and zero messy plugin bloat.',
    stack: 'Visual Builder • Elementor + Custom CSS',
    cardIndex: 2,
    bracketImage: './assets/editorial/arch-mono.jpg',
  },
  {
    id: 'woocommerce',
    label: 'WOOCOMMERCE',
    summary: 'Complete online stores with structured product catalogs, cart flows, and conversion-focused checkouts.',
    stack: 'eCommerce • WooCommerce & Payments',
    cardIndex: 3,
    bracketImage: './assets/editorial/ecommerce-studio.jpg',
  },
  {
    id: 'seo-speed',
    label: 'SEO & SPEED',
    summary: 'Core Web Vitals tuning, image optimization, and clean semantic structure built to rank and load fast.',
    stack: 'Search & Performance • Core Web Vitals',
    cardIndex: 1,
    bracketImage: './assets/editorial/seo-speed-3d.jpg',
  },
  {
    id: 'fast-delivery',
    label: 'FAST DELIVERY',
    summary: 'Clear milestones, responsive communication, and focused execution so your website launches on time.',
    stack: 'Workflow • Milestone-Driven Delivery',
    cardIndex: 0,
    bracketImage: './assets/editorial/hands-typing.jpg',
  },
  {
    id: 'reliability',
    label: 'RELIABILITY',
    summary: 'Thorough testing before launch, clean HTML/CSS/JS, and AI-powered web solutions built cleanly.',
    stack: 'Web Solutions • HTML, CSS, JS & AI',
    cardIndex: 3,
    bracketImage: './assets/editorial/web-devices.jpg',
  },
];

const FLANK_CARDS = [
  {
    image: './assets/editorial/hands-typing.jpg',
    title: 'Fast Delivery',
    subtitle: 'On-time milestone execution',
  },
  {
    image: './assets/editorial/seo-speed-3d.jpg',
    title: 'SEO & Core Web Vitals',
    subtitle: 'Rank higher & load faster',
  },
  {
    image: './assets/editorial/modular-ui-3d.jpg',
    title: 'WordPress & Elementor',
    subtitle: 'Modular & easy to edit',
  },
  {
    image: './assets/editorial/ecommerce-studio.jpg',
    title: 'WooCommerce Stores',
    subtitle: 'Built to convert shoppers',
  },
];

const WORKFLOW_STEPS = [
  { num: '01', title: 'Discovery', desc: 'Clarifying goals, brand voice & store structure.' },
  { num: '02', title: 'Elementor UI', desc: 'Modular layouts tailored for clarity & mobile UX.' },
  { num: '03', title: 'SEO & Speed', desc: 'Lean assets, Core Web Vitals & checkout QA.' },
  { num: '04', title: 'Launch', desc: 'On-time handover so you manage every page easily.' },
];

export const SpecialtyShowcaseSection: React.FC<SpecialtyShowcaseSectionProps> = ({
  onInquire,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const workflowRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(1);
  const activeItem = SPECIALTIES[activeIdx];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftTopScale = useTransform(scrollYProgress, [0.1, 0.45, 0.85], [0.86, 1.07, 0.92]);
  const leftBottomScale = useTransform(scrollYProgress, [0.2, 0.55, 0.9], [0.9, 1.08, 0.94]);
  const rightTopScale = useTransform(scrollYProgress, [0.1, 0.5, 0.85], [0.92, 1.07, 0.9]);
  const rightBottomScale = useTransform(scrollYProgress, [0.2, 0.6, 0.95], [0.86, 1.06, 0.94]);

  const leftY = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-25, 35]);

  // Repeatable GSAP staggered reveal (triggers on scroll down AND scroll back up)
  useEffect(() => {
    const workflow = workflowRef.current;
    if (!workflow) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.workflow-step-item',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: workflow,
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, workflowRef);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white border-b border-[#e5e2da] py-20 sm:py-24 md:py-32 overflow-hidden select-none"
    >
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24">
        {/* 3-Column Editorial Stage: Flanking Scroll-Zoom Diverse Cards + Center Typography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Flanking Cards */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-12 items-start">
            <motion.div
              style={{ scale: leftTopScale, y: leftY }}
              className={`w-full max-w-[235px] bg-[#fbf9f5] rounded-2xl p-2.5 border transition-all duration-300 shadow-lg ${
                activeItem.cardIndex === 0 ? 'border-[#191817] ring-1 ring-[#191817]' : 'border-[#dbd7cd]'
              }`}
            >
              <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#141414]">
                <img
                  src={FLANK_CARDS[0].image}
                  alt={FLANK_CARDS[0].title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="pt-2.5 px-1">
                <p className="text-xs font-bold text-[#191817]">{FLANK_CARDS[0].title}</p>
                <p className="text-[10px] font-mono text-[#7a776f]">{FLANK_CARDS[0].subtitle}</p>
              </div>
            </motion.div>

            <motion.div
              style={{ scale: leftBottomScale, y: leftY }}
              className={`w-full max-w-[215px] self-end bg-[#fbf9f5] rounded-2xl p-2.5 border transition-all duration-300 shadow-lg ${
                activeItem.cardIndex === 1 ? 'border-[#191817] ring-1 ring-[#191817]' : 'border-[#dbd7cd]'
              }`}
            >
              <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#141414]">
                <img
                  src={FLANK_CARDS[1].image}
                  alt={FLANK_CARDS[1].title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="pt-2.5 px-1">
                <p className="text-xs font-bold text-[#191817]">{FLANK_CARDS[1].title}</p>
                <p className="text-[10px] font-mono text-[#7a776f]">{FLANK_CARDS[1].subtitle}</p>
              </div>
            </motion.div>
          </div>

          {/* Center Interactive Typographic Stack (Smooth Top-Down Entrance) */}
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-center text-center space-y-1 sm:space-y-1.5 will-change-transform"
          >
            {SPECIALTIES.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="group relative flex items-center justify-center cursor-pointer py-0.5 focus:outline-none"
                >
                  <span
                    className={`text-4xl sm:text-5xl md:text-6xl xl:text-[72px] font-normal uppercase tracking-tight leading-[0.95] transition-all duration-300 ${
                      isActive
                        ? 'text-[#191817] scale-[1.03]'
                        : 'text-[#c9c4b8] hover:text-[#7a776f]'
                    }`}
                    style={{ fontFamily: '"Antonio", sans-serif', fontWeight: isActive ? 500 : 300 }}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="specialty-dot"
                      className="w-2 h-2 rounded-full bg-[#191817] ml-2.5 shrink-0"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>

          {/* Right Flanking Cards */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-12 items-end">
            <motion.div
              style={{ scale: rightTopScale, y: rightY }}
              className={`w-full max-w-[235px] bg-[#fbf9f5] rounded-2xl p-2.5 border transition-all duration-300 shadow-lg ${
                activeItem.cardIndex === 2 ? 'border-[#191817] ring-1 ring-[#191817]' : 'border-[#dbd7cd]'
              }`}
            >
              <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#141414]">
                <img
                  src={FLANK_CARDS[2].image}
                  alt={FLANK_CARDS[2].title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="pt-2.5 px-1">
                <p className="text-xs font-bold text-[#191817]">{FLANK_CARDS[2].title}</p>
                <p className="text-[10px] font-mono text-[#7a776f]">{FLANK_CARDS[2].subtitle}</p>
              </div>
            </motion.div>

            <motion.div
              style={{ scale: rightBottomScale, y: rightY }}
              className={`w-full max-w-[215px] self-start bg-[#fbf9f5] rounded-2xl p-2.5 border transition-all duration-300 shadow-lg ${
                activeItem.cardIndex === 3 ? 'border-[#191817] ring-1 ring-[#191817]' : 'border-[#dbd7cd]'
              }`}
            >
              <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#141414]">
                <img
                  src={FLANK_CARDS[3].image}
                  alt={FLANK_CARDS[3].title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="pt-2.5 px-1">
                <p className="text-xs font-bold text-[#191817]">{FLANK_CARDS[3].title}</p>
                <p className="text-[10px] font-mono text-[#7a776f]">{FLANK_CARDS[3].subtitle}</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile & Tablet 2x2 Visual Cards (So flanking cards are also visible on mobile/tablet) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-10 lg:hidden">
          {FLANK_CARDS.map((card, cIdx) => (
            <div
              key={card.title}
              className={`bg-[#fbf9f5] rounded-xl sm:rounded-2xl p-2 border transition-all duration-300 shadow-sm ${
                activeItem.cardIndex === cIdx ? 'border-[#191817] ring-1 ring-[#191817]' : 'border-[#dbd7cd]'
              }`}
            >
              <div className="rounded-lg sm:rounded-xl overflow-hidden aspect-[4/3] bg-[#141414]">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="pt-2 px-1">
                <p className="text-[11px] sm:text-xs font-bold text-[#191817] leading-tight">{card.title}</p>
                <p className="text-[9px] sm:text-[10px] font-mono text-[#7a776f] mt-0.5 line-clamp-1">{card.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Architectural Bracketed Showcase */}
        <div className="mt-10 sm:mt-16 pt-8 border-t border-[#e5e2da] max-w-4xl mx-auto">
          <div className="flex items-center justify-between gap-2 sm:gap-8">
            <span className="hidden sm:inline-block text-5xl sm:text-7xl font-light text-[#cbc6b8] select-none leading-none">
              [
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 flex-grow justify-center text-center sm:text-left"
              >
                <div className="w-28 h-20 sm:w-36 sm:h-24 rounded-xl overflow-hidden border border-[#dbd7cd] bg-[#f4f1ea] shrink-0 shadow-md">
                  <img
                    src={activeItem.bracketImage}
                    alt={activeItem.label}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="block text-[10px] sm:text-xs font-mono uppercase tracking-[0.18em] text-[#7a776f]">
                    {activeItem.stack}
                  </span>
                  <p className="text-xs sm:text-sm md:text-base text-[#191817] font-medium max-w-md leading-relaxed">
                    {activeItem.summary}
                  </p>
                  {onInquire && (
                    <button
                      type="button"
                      onClick={onInquire}
                      className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider font-bold text-[#191817] border-b border-[#191817] pb-0.5 hover:opacity-70 transition-opacity cursor-pointer"
                    >
                      <span>Start With This</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <span className="hidden sm:inline-block text-5xl sm:text-7xl font-light text-[#cbc6b8] select-none leading-none">
              ]
            </span>
          </div>
        </div>

        {/* Open Architectural Delivery Workflow Band */}
        <div ref={workflowRef} className="mt-16 sm:mt-24 pt-10 border-t border-[#e5e2da]">
          <div className="flex items-center justify-between mb-8">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#7a776f]">
              How Every Build Ships
            </span>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7a776f]">
              01 &rarr; 04
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-0 divide-y sm:divide-y-0 lg:divide-x divide-[#e5e2da]">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.num}
                className="workflow-step-item py-5 sm:py-3 lg:py-2 sm:px-4 lg:px-6 lg:first:pl-0 lg:last:pr-0 group transition-colors"
              >
                <span
                  className="block text-4xl sm:text-5xl font-light text-[#cbc6b8] group-hover:text-[#191817] transition-colors leading-none mb-3"
                  style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 300 }}
                >
                  {step.num}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-[#191817]">{step.title}</h4>
                <p className="text-xs sm:text-sm text-[#5a5750] mt-1 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
