/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Preloader } from './components/Preloader';
import { NarrativeSection } from './components/NarrativeSection';
import { ScrollManifestoSection } from './components/ScrollManifestoSection';
import { ProductionSystemsSection } from './components/ProductionSystemsSection';
import { MoreProjectsSection } from './components/MoreProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { TechStackSection } from './components/TechStackSection';
import { SignatureCraftSection } from './components/SignatureCraftSection';
import { ToolkitSection } from './components/ToolkitSection';
import { SpecialtyShowcaseSection } from './components/SpecialtyShowcaseSection';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollToTop } from './components/ScrollToTop';
import { useSmoothScroll, getLenis } from './hooks/useSmoothScroll';
import { CASE_STUDIES } from './data/portfolioData';
import { CaseStudy, SecondaryProject } from './types';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Only modal dialog is lazy-loaded on interaction so page sections never vanish behind Suspense fallbacks
const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

class SectionBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | SecondaryProject | null>(null);
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Initialize Lenis + GSAP kinetic smooth scrolling
  useSmoothScroll();

  useEffect(() => {
    if (preloaderDone) {
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      return () => window.clearTimeout(id);
    }
  }, [preloaderDone]);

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

      {/* Main Content Sections: Direct Synchronous Rendering (Zero Suspense Gaps) */}
      <main className="relative z-10 w-full bg-white flex-grow shadow-[0_-25px_60px_rgba(0,0,0,0.5)]">
        <SectionBoundary>
          {/* 01 [WHITE] About Me + Unobstructed 3D AF Particle Logo */}
          <NarrativeSection />
        </SectionBoundary>

        <SectionBoundary>
          {/* 02 [WHITE -> BLACK CUTOUT] Letter-by-Letter Custom Websites Statement */}
          <ScrollManifestoSection />
        </SectionBoundary>

        <SectionBoundary>
          {/* 03 [WHITE TRUST BAR -> BLACK] Featured Projects Staircase */}
          <ProductionSystemsSection onSelectCaseStudy={setSelectedProject} />
        </SectionBoundary>

        <SectionBoundary>
          {/* 04 [WHITE] More Projects Carousel */}
          <MoreProjectsSection onSelectProject={setSelectedProject} />
        </SectionBoundary>

        <SectionBoundary>
          {/* 05 [BLACK -> WHITE] Services Cutout Bento & Benefits */}
          <ServicesSection onInquire={() => scrollToSection('contact')} />
        </SectionBoundary>

        <SectionBoundary>
          {/* 06 [BLACK] Tech Stack & Skills Marquee */}
          <TechStackSection />
        </SectionBoundary>

        <SectionBoundary>
          {/* 07 [IVORY] 3D Particle AF Logo, Metrics & Trusted By Brands */}
          <SignatureCraftSection onExploreWork={() => scrollToSection('work')} />
        </SectionBoundary>

        <SectionBoundary>
          {/* 08 [BLACK] Engineering Standards & Tilted Ribbons */}
          <ToolkitSection />
        </SectionBoundary>

        <SectionBoundary>
          {/* 09 [WHITE] Core Specialties & 01-04 Delivery Workflow */}
          <SpecialtyShowcaseSection onInquire={() => scrollToSection('contact')} />
        </SectionBoundary>
      </main>

      {/* 10 [BLACK] Editorial Footer with Direct Contact */}
      <div className="relative z-10">
        <SectionBoundary>
          <Footer />
        </SectionBoundary>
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
