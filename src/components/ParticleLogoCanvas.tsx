import React, { useEffect, useRef } from 'react';
import { MotionValue } from 'motion/react';

interface ParticleLogoCanvasProps {
  /** Scroll-driven progress (0..1). Used when assemblyProgress is undefined. */
  scrollProgress?: MotionValue<number>;
  /** Explicit numeric assembly progress (0..1) for timed sequences such as Preloader. */
  assemblyProgress?: number;
  /** Dynamic scale multiplier for zoom/scale transitions once assembled. */
  scaleMultiplier?: number;
  /** Color theme: 'dark-ink' on white/ivory surfaces, 'light-glow' on dark obsidian backgrounds. */
  colorScheme?: 'dark-ink' | 'light-glow';
  /** Maximum logo width inside the canvas bounds. */
  maxLogoWidth?: number;
  className?: string;
}

interface LogoParticle {
  sx: number;
  sy: number;
  sz: number;
  tx: number;
  ty: number;
  tz: number;
  cx: number;
  cy: number;
  cz: number;
  size: number;
  tone: number;
  phase: number;
}

export const ParticleLogoCanvas: React.FC<ParticleLogoCanvasProps> = ({
  scrollProgress,
  assemblyProgress,
  scaleMultiplier = 1,
  colorScheme = 'dark-ink',
  maxLogoWidth = 540,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false, normX: 0, normY: 0 });
  const latestScrollRef = useRef(0);
  const explicitAssemblyRef = useRef<number | undefined>(assemblyProgress);
  const scaleRef = useRef(scaleMultiplier);
  const schemeRef = useRef(colorScheme);
  const maxWidthRef = useRef(maxLogoWidth);

  explicitAssemblyRef.current = assemblyProgress;
  scaleRef.current = scaleMultiplier;
  schemeRef.current = colorScheme;
  maxWidthRef.current = maxLogoWidth;

  useEffect(() => {
    if (!scrollProgress) return;
    latestScrollRef.current = scrollProgress.get();
    const unsubscribe = scrollProgress.on('change', (v) => {
      latestScrollRef.current = v;
    });
    return () => unsubscribe();
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: LogoParticle[] = [];
    let isDisposed = false;

    const buildParticlesFromLogo = (img: HTMLImageElement, targetWidth: number) => {
      const offscreen = document.createElement('canvas');
      const sampleScale = 148;
      const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const drawW = sampleScale;
      const drawH = Math.round(sampleScale / aspect);
      offscreen.width = drawW;
      offscreen.height = drawH;

      const octx = offscreen.getContext('2d');
      if (!octx) return;
      octx.clearRect(0, 0, drawW, drawH);
      octx.drawImage(img, 0, 0, drawW, drawH);

      const pixels = octx.getImageData(0, 0, drawW, drawH).data;
      const logoRenderW = Math.min(targetWidth * 0.92, maxWidthRef.current);
      const logoRenderH = logoRenderW / aspect;

      const generated: LogoParticle[] = [];
      const step = targetWidth < 420 ? 4 : 3;
      const isLightGlow = schemeRef.current === 'light-glow';

      for (let y = 0; y < drawH; y += step) {
        for (let x = 0; x < drawW; x += step) {
          const i = (y * drawW + x) * 4;
          const alpha = pixels[i + 3];
          if (alpha > 110) {
            const normX = x / drawW - 0.5;
            const normY = y / drawH - 0.5;
            const tx = normX * logoRenderW;
            const ty = normY * logoRenderH;

            // Rich volumetric 3D extrusion layers front-to-back
            const depthLayer = Math.random();
            const tz = (depthLayer - 0.5) * 54;

            const angle = Math.atan2(normY, normX) + (Math.random() - 0.5) * 2.4;
            const dist = 170 + Math.random() * 280;

            const tone = isLightGlow
              ? depthLayer > 0.6
                ? 255
                : depthLayer > 0.3
                ? 215
                : 145
              : depthLayer > 0.6
              ? 14
              : depthLayer > 0.3
              ? 46
              : 108;

            generated.push({
              sx: Math.cos(angle) * dist,
              sy: Math.sin(angle) * dist + (Math.random() - 0.5) * 150,
              sz: (Math.random() - 0.5) * 440,
              tx,
              ty,
              tz,
              cx: Math.cos(angle) * dist,
              cy: Math.sin(angle) * dist,
              cz: (Math.random() - 0.5) * 360,
              size: depthLayer > 0.65 ? 2.65 : depthLayer > 0.3 ? 2.1 : 1.55,
              tone,
              phase: Math.random() * Math.PI * 2,
            });
          }
        }
      }

      particles = generated;
    };

    const img = new Image();
    img.src = './assets/af-logo.png';

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(260, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (img.complete && img.naturalWidth > 0) {
        buildParticlesFromLogo(img, width);
      }
    };

    img.onload = () => {
      if (!isDisposed) {
        updateSize();
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(canvas);

    let smoothedAssembly = 0;
    let smoothedScale = 1;
    let isVisible = true;

    const visibilityObserver =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              const wasVisible = isVisible;
              isVisible = Boolean(entry?.isIntersecting);
              if (isVisible && !wasVisible && !isDisposed) {
                rafId = requestAnimationFrame(render);
              }
            },
            { threshold: 0.01 }
          )
        : null;

    if (visibilityObserver) visibilityObserver.observe(canvas);

    const render = (timeMs: number) => {
      if (isDisposed || !isVisible) return;

      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      if (particles.length > 0) {
        const isTimed = explicitAssemblyRef.current !== undefined;
        let targetAssembly = 1;

        if (isTimed) {
          targetAssembly = Math.max(0, Math.min(1, explicitAssemblyRef.current || 0));
        } else {
          const raw = latestScrollRef.current;
          if (raw < 0.25) {
            targetAssembly = Math.max(0, Math.min(1, raw / 0.25));
          } else if (raw > 0.78) {
            targetAssembly = Math.max(0.18, 1 - (raw - 0.78) / 0.22);
          }
        }

        const easedTarget =
          targetAssembly < 0.5
            ? 4 * targetAssembly * targetAssembly * targetAssembly
            : 1 - Math.pow(-2 * targetAssembly + 2, 3) / 2;

        smoothedAssembly += (easedTarget - smoothedAssembly) * (isTimed ? 0.14 : 0.085);
        smoothedScale += (scaleRef.current - smoothedScale) * 0.14;

        // 3D pointer tilt & smooth orbital rotation
        const targetRotY = pointerRef.current.active
          ? pointerRef.current.normX * 0.35
          : Math.sin(t * 0.75) * 0.16;
        const targetRotX = pointerRef.current.active
          ? -pointerRef.current.normY * 0.25
          : Math.cos(t * 0.55) * 0.1;

        const cosY = Math.cos(targetRotY);
        const sinY = Math.sin(targetRotY);
        const cosX = Math.cos(targetRotX);
        const sinX = Math.sin(targetRotX);

        const focalLength = 600;
        const centerX = width * 0.5;
        const centerY = height * 0.5;
        const isLightGlow = schemeRef.current === 'light-glow';

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const scatterWeight = 1 - smoothedAssembly;

          const swirlAngle = scatterWeight * 2.2 + Math.sin(t * 1.4 + p.phase) * 0.12 * scatterWeight;
          const swirlCos = Math.cos(swirlAngle);
          const swirlSin = Math.sin(swirlAngle);

          const baseScatteredX = p.sx * swirlCos - p.sy * swirlSin;
          const baseScatteredY = p.sx * swirlSin + p.sy * swirlCos;

          const breathOffset = Math.sin(t * 1.8 + p.phase) * (1.1 + scatterWeight * 8);

          const destX = (p.tx * smoothedAssembly + baseScatteredX * scatterWeight) * smoothedScale + breathOffset * 0.45;
          const destY = (p.ty * smoothedAssembly + baseScatteredY * scatterWeight) * smoothedScale + Math.cos(t * 1.5 + p.phase) * 1.05;
          const destZ = p.tz * smoothedAssembly + p.sz * scatterWeight;

          const lerpSpeed = isTimed ? 0.18 : 0.14;
          p.cx += (destX - p.cx) * lerpSpeed;
          p.cy += (destY - p.cy) * lerpSpeed;
          p.cz += (destZ - p.cz) * lerpSpeed;

          if (pointerRef.current.active) {
            const dx = p.cx + centerX - pointerRef.current.x;
            const dy = p.cy + centerY - pointerRef.current.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 4200 && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = ((65 - dist) / 65) * 14;
              p.cx += (dx / dist) * force;
              p.cy += (dy / dist) * force;
            }
          }

          // 3D rotation Y then X
          const x1 = p.cx * cosY - p.cz * sinY;
          const z1 = p.cz * cosY + p.cx * sinY;
          const y2 = p.cy * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.cy * sinX;

          const perspective = focalLength / Math.max(110, focalLength + z2);
          const screenX = centerX + x1 * perspective;
          const screenY = centerY + y2 * perspective;
          const dotRadius = Math.max(0.95, p.size * perspective * (0.9 + Math.min(0.6, (smoothedScale - 1) * 0.35)));

          const depthShade = Math.max(0.3, Math.min(1, 0.74 - z2 / 145));
          const alpha = (0.38 + smoothedAssembly * 0.62) * depthShade;

          if (isLightGlow) {
            ctx.fillStyle = `rgba(${p.tone}, ${p.tone}, 255, ${alpha.toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(${p.tone}, ${p.tone}, ${p.tone + 4}, ${alpha.toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(screenX, screenY, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerRef.current = {
        x,
        y,
        active: x >= -40 && x <= rect.width + 40 && y >= -40 && y <= rect.height + 40,
        normX: Math.max(-1, Math.min(1, ((x / Math.max(1, rect.width)) - 0.5) * 2)),
        normY: Math.max(-1, Math.min(1, ((y / Math.max(1, rect.height)) - 0.5) * 2)),
      };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      visibilityObserver?.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block pointer-events-auto ${className}`}
      aria-label="3D interactive AF particle logo"
    />
  );
};
