import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CaseStudy, SecondaryProject } from '../types';

interface ProjectModalProps {
  project: CaseStudy | SecondaryProject | null;
  onClose: () => void;
  onSelectOtherStudy?: (study: CaseStudy) => void;
  allStudies?: CaseStudy[];
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      setSelectedGalleryIndex(0);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isCaseStudy = 'number' in project;
  const technologies = isCaseStudy
    ? (project as CaseStudy).stackBadges
    : (project as SecondaryProject).stack;

  const hasVideo = 'videoUrl' in project && Boolean((project as any).videoUrl);
  const hasImage = 'imageUrl' in project && Boolean((project as any).imageUrl);
  const videoUrl = hasVideo ? (project as any).videoUrl : null;
  const imageUrl = hasImage ? (project as any).imageUrl : null;
  const galleryImages: string[] | undefined = (project as any).galleryImages;
  const imageAlt = project.title;
  const isWordPress = (project as any).mockupType === 'wordpress' || (imageUrl && imageUrl.includes('wordpress'));

  const currentDisplayImage =
    galleryImages && galleryImages.length > 0
      ? galleryImages[selectedGalleryIndex] || imageUrl
      : imageUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/85 backdrop-blur-md animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-headline"
    >
      <div
        className="bg-white p-2 sm:p-2.5 w-full max-w-5xl max-h-[92vh] rounded-[24px] sm:rounded-[28px] shadow-2xl flex flex-col overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pure Black Cutout Modal Shell */}
        <div className="bg-black text-white w-full h-full rounded-[20px] sm:rounded-[24px] flex flex-col overflow-hidden relative">
          {/* Top White Cutout Notches: Project Title/Badges Left + Close Button Right */}
          <div className="relative z-20 flex items-start justify-between gap-4 shrink-0">
            <div className="relative bg-white text-[#111113] rounded-br-[18px] sm:rounded-br-[24px] pr-4 sm:pr-7 pb-3 pt-1.5 pl-3 sm:pl-5 space-y-1.5 text-left max-w-[72%] sm:max-w-[80%]">
              <h2
                id="modal-headline"
                className="text-2xl sm:text-3xl md:text-4xl font-normal uppercase tracking-wide text-[#111113] leading-none"
                style={{ fontFamily: '"Antonio", sans-serif', fontWeight: 400 }}
              >
                {project.title}
              </h2>
              <div className="flex flex-wrap items-center gap-1.5">
                {technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 bg-[#f7f6f2] border border-[#e6e4de] text-[#111113] text-[11px] font-mono rounded-full font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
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

            <div className="relative bg-white text-[#111113] rounded-bl-[22px] sm:rounded-bl-[24px] pl-4 sm:pl-5 pb-2.5 pt-1.5 pr-2.5 sm:pr-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-[#111113] hover:bg-[#f7f6f2] rounded-full transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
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

          {/* Media & Project Details Body */}
          <div className="p-4 sm:p-6 overflow-y-auto flex flex-col items-center flex-grow scrollbar-thin space-y-6 bg-black">
            {/* Direct Video Player (No tab buttons needed) */}
            {hasVideo ? (
              <div className="w-full shrink-0 bg-black rounded-xl overflow-hidden shadow-2xl flex items-center justify-center border border-white/15">
                <video
                  ref={(videoEl) => {
                    if (!videoEl) return;
                    videoEl.defaultMuted = true;
                    videoEl.muted = true;
                    videoEl.setAttribute('muted', '');
                    videoEl.setAttribute('playsinline', '');
                    videoEl.setAttribute('webkit-playsinline', '');
                    if (videoEl.paused) {
                      videoEl.play().catch(() => { });
                    }
                  }}
                  src={videoUrl}
                  autoPlay
                  controls
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-auto max-h-[70vh] object-contain rounded-xl mx-auto"
                />
              </div>
            ) : isWordPress ? (
              /* WordPress Full Scrollable Webpage Screenshot (Clean dots only) */
              <div className="w-full rounded-xl overflow-hidden border border-neutral-700 bg-white shadow-2xl flex flex-col">
                <div className="bg-[#242424] px-4 py-2 border-b border-neutral-800 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <div className="max-h-[68vh] overflow-y-auto bg-white scrollbar-thin">
                  <img
                    src={imageUrl}
                    alt={imageAlt}
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto object-contain block"
                  />
                </div>
              </div>
            ) : (
              /* Multi-Image Gallery or Single High-Res Image Display */
              <div className="w-full flex flex-col items-center space-y-4">
                {/* Gallery Image Preview Switcher */}
                {galleryImages && galleryImages.length > 1 && (
                  <div className="flex items-center gap-2 bg-[#222222] p-1.5 rounded-xl border border-neutral-800">
                    {galleryImages.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedGalleryIndex(idx)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${selectedGalleryIndex === idx
                            ? 'bg-white text-black font-bold shadow-md'
                            : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                          }`}
                      >
                        Preview 0{idx + 1}
                      </button>
                    ))}
                  </div>
                )}

                {/* Main Expanded Image View */}
                <div className="w-full bg-black/60 rounded-xl overflow-hidden border border-neutral-800 flex items-center justify-center p-2 shadow-2xl">
                  <img
                    src={currentDisplayImage}
                    alt={imageAlt}
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto max-h-[68vh] object-contain rounded-lg"
                  />
                </div>
              </div>
            )}

            {/* Project Overview, Key Highlights & Metrics Details */}
            {project.modalData && (
              <div className="w-full border-t border-neutral-800 pt-5 space-y-5 text-left">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 block">
                    {project.modalData.subtitle}
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-sans">
                    {project.modalData.description}
                  </p>
                </div>

                {project.modalData.features && project.modalData.features.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {project.modalData.features.map((feat, fIdx) => {
                      const isWhite = fIdx % 2 === 0;
                      return (
                        <div
                          key={fIdx}
                          className={`p-4 sm:p-5 rounded-2xl space-y-1.5 transition-colors ${isWhite
                              ? 'bg-white text-[#111113] shadow-lg'
                              : 'bg-[#09090b] text-white border border-white/15'
                            }`}
                        >
                          <h4
                            className={`text-sm sm:text-base font-semibold uppercase tracking-wide ${isWhite ? 'text-[#111113]' : 'text-white'
                              }`}
                            style={{ fontFamily: '"Antonio", sans-serif' }}
                          >
                            {feat.title}
                          </h4>
                          <p
                            className={`text-xs leading-relaxed ${isWhite ? 'text-[#52525b]' : 'text-neutral-300'
                              }`}
                          >
                            {feat.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {project.modalData.metricsBreakdown && project.modalData.metricsBreakdown.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                    {project.modalData.metricsBreakdown.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        className="p-3.5 rounded-xl bg-black border border-white/20"
                      >
                        <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                          {m.label}
                        </span>
                        <span className="block text-xs sm:text-sm font-semibold text-white mt-0.5">
                          {m.stat}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
