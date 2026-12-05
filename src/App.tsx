/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Preloader } from './components/Preloader';
import { NarrativeSection } from './components/NarrativeSection';
import { ScrollManifestoSection } from './components/ScrollManifestoSection';
import { ProductionSystemsSection } from './components/ProductionSystemsSection';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollToTop } from './components/ScrollToTop';
import { useSmoothScroll, getLenis } from './hooks/useSmoothScroll';
import { CASE_STUDIES } from './data/portfolioData';
import { CaseStudy, SecondaryProject } from './types';

// Lazy-loaded lower sections for fast initial load & smooth performance
const MoreProjectsSection = lazy(() =>
  import('./components/MoreProjectsSection').then((m) => ({ default: m.MoreProjectsSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const TechStackSection = lazy(() =>
  import('./components/TechStackSection').then((m) => ({ default: m.TechStackSection }))
);
const SignatureCraftSection = lazy(() =>
  import('./components/SignatureCraftSection').then((m) => ({ default: m.SignatureCraftSection }))
);
const ToolkitSection = lazy(() =>
  import('./components/ToolkitSection').then((m) => ({ default: m.ToolkitSection }))
);
const SpecialtyShowcaseSection = lazy(() =>
  import('./components/SpecialtyShowcaseSection').then((m) => ({ default: m.SpecialtyShowcaseSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

export default function App() {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | SecondaryProject | null>(null);
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Initialize Lenis + GSAP kinetic smooth scrolling
  useSmoothScroll();

  const scrollToSection = (id: string) => {
    const lenis = getLenis();
    const element = document.getElementById(id);
    if (lenis && element) {
      lenis.scrollTo(element, { offset: 0, duration: 1.2 });
    } else if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#ffffff] font-sans text-[#111113] antialiased min-h-screen flex flex-col selection:bg-[#111113] selection:text-white w-full overflow-x-clip relative">
      {/* Interactive Loading Screen */}
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      {/* Top Reading Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Top Header Navigation */}
      <Navbar onNavigate={scrollToSection} />

      {/* Fixed Hero Curtain Container */}
      <div id="hero" className="relative w-full h-[100dvh] min-h-screen">
        <div className="fixed top-0 left-0 w-full h-[100dvh] min-h-screen z-0">
          <Hero
            isReady={preloaderDone}
            onExploreClick={() => scrollToSection('work')}
            onContactClick={() => scrollToSection('contact')}
          />
        </div>
      </div>

      {/* Main Content Sections: Strict Alternating Flow per User Order */}
      <main className="relative z-10 w-full bg-white flex-grow shadow-[0_-25px_60px_rgba(0,0,0,0.5)]">
        {/* 01 [WHITE] About Me + Giant AF Logo & Expandable Core Stack Card */}
        <NarrativeSection />

        {/* 02 [BLACK] Letter-by-Letter Custom Websites Statement */}
        <ScrollManifestoSection />

        {/* 03 [WHITE TRUST BAR -> BLACK] Featured Projects Staircase */}
        <ProductionSystemsSection onSelectCaseStudy={setSelectedProject} />

        <Suspense fallback={<div className="w-full py-24 bg-white" />}>
          {/* 04 [WHITE] More Projects Carousel */}
          <MoreProjectsSection onSelectProject={setSelectedProject} />

          {/* 05 [BLACK -> WHITE] Services Cutout Bento & Benefits */}
          <ServicesSection onInquire={() => scrollToSection('contact')} />

          {/* 06 [BLACK] Tech Stack & Skills Marquee */}
          <TechStackSection />

          {/* 07 [IVORY] Giant AF Logo, Metrics & Trusted By Brands (Right after Tech Stack) */}
          <SignatureCraftSection onExploreWork={() => scrollToSection('work')} />

          {/* 08 [BLACK] Engineering Standards & Tilted Ribbons */}
          <ToolkitSection />

          {/* 09 [WHITE] Core Specialties & 01-04 Delivery Workflow */}
          <SpecialtyShowcaseSection onInquire={() => scrollToSection('contact')} />
        </Suspense>
      </main>

      {/* 10 [BLACK] Editorial Footer with Direct Contact */}
      <div className="relative z-10">
        <Suspense fallback={<div className="w-full py-16 bg-black" />}>
          <Footer />
        </Suspense>
      </div>

      {/* Floating Smooth Scroll-to-Top Button */}
      <ScrollToTop />

      {/* Interactive Monograph Brief / Schema Modal */}
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onSelectOtherStudy={(study) => setSelectedProject(study)}
            allStudies={CASE_STUDIES}
          />
        </Suspense>
      )}
    </div>
  );
}
