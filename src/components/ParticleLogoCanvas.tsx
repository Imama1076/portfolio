import React, { useEffect, useRef } from 'react';
import { MotionValue } from 'motion/react';

interface ParticleLogoCanvasProps {
  scrollProgress: MotionValue<number>;
  className?: string;
}

interface LogoParticle {
  // Scattered 3D position
  sx: number;
  sy: number;
  sz: number;
  // Assembled 3D logo coordinate (tx, ty relative to center, tz extrusion depth)
  tx: number;
  ty: number;
  tz: number;
  // Current damped position
  cx: number;
  cy: number;
  cz: number;
  // Visual metadata
  size: number;
  tone: number; // 0 (deep obsidian) .. 255 (light highlight)
  phase: number;
  orbitRadius: number;
}

export const ParticleLogoCanvas: React.FC<ParticleLogoCanvasProps> = ({
  scrollProgress,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false, normX: 0, normY: 0 });
  const latestProgressRef = useRef(0);

  useEffect(() => {
    // Keep synced with parent motion scroll value without re-rendering React
    latestProgressRef.current = scrollProgress.get();
    const unsubscribe = scrollProgress.on('change', (v) => {
      latestProgressRef.current = v;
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

    const buildParticlesFromLogo = (img: HTMLImageElement, targetWidth: number, targetHeight: number) => {
      const offscreen = document.createElement('canvas');
      const sampleScale = 140; // Fast & dense 3D lattice grid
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
      const logoRenderW = Math.min(targetWidth * 0.96, 540);
      const logoRenderH = logoRenderW / aspect;

      const generated: LogoParticle[] = [];
      const step = targetWidth < 420 ? 3 : 2;

      for (let y = 0; y < drawH; y += step) {
        for (let x = 0; x < drawW; x += step) {
          const i = (y * drawW + x) * 4;
          const alpha = pixels[i + 3];
          if (alpha > 110) {
            const normX = x / drawW - 0.5;
            const normY = y / drawH - 0.5;
            const tx = normX * logoRenderW;
            const ty = normY * logoRenderH;

            // Assign volumetric 3D extrusion layers (front face + sculpted depth side walls)
            const depthLayer = Math.random();
            const tz = (depthLayer - 0.5) * 44;

            // Disperse wildly in 3D space when scroll progress is at edges
            const angle = Math.atan2(normY, normX) + (Math.random() - 0.5) * 2.2;
            const dist = 160 + Math.random() * 260;

            generated.push({
              sx: Math.cos(angle) * dist,
              sy: Math.sin(angle) * dist + (Math.random() - 0.5) * 140,
              sz: (Math.random() - 0.5) * 420,
              tx,
              ty,
              tz,
              cx: Math.cos(angle) * dist,
              cy: Math.sin(angle) * dist,
              cz: (Math.random() - 0.5) * 320,
              size: depthLayer > 0.65 ? 2.5 : depthLayer > 0.3 ? 2.0 : 1.5,
              tone: depthLayer > 0.6 ? 17 : depthLayer > 0.3 ? 48 : 110,
              phase: Math.random() * Math.PI * 2,
              orbitRadius: 2 + Math.random() * 6,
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
      width = Math.max(280, Math.floor(rect.width));
      height = Math.max(280, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (img.complete && img.naturalWidth > 0) {
        buildParticlesFromLogo(img, width, height);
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

    const render = (timeMs: number) => {
      if (isDisposed) return;

      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      if (particles.length > 0) {
        // Compute bell-plateau assembly curve:
        // Scroll progress 0.0 -> 0.35: particles spiral in & assemble into exact 3D AF shape!
        // Scroll progress 0.35 -> 0.72: crisp locked 3D AF sculpture behind card
        // Scroll progress 0.72 -> 1.0: gently dissolves upward/outward on scroll away
        const raw = latestProgressRef.current;
        let targetAssembly = 1;
        if (raw < 0.32) {
          targetAssembly = Math.max(0, Math.min(1, raw / 0.32));
        } else if (raw > 0.74) {
          targetAssembly = Math.max(0.15, 1 - (raw - 0.74) / 0.26);
        }

        // Smooth cubic ease interpolation
        const easedTarget =
          targetAssembly < 0.5
            ? 4 * targetAssembly * targetAssembly * targetAssembly
            : 1 - Math.pow(-2 * targetAssembly + 2, 3) / 2;

        smoothedAssembly += (easedTarget - smoothedAssembly) * 0.085;

        // Subtle interactive 3D rotation driven by pointer + ambient micro tilt
        const targetRotY = pointerRef.current.active
          ? pointerRef.current.normX * 0.32
          : Math.sin(t * 0.7) * 0.14;
        const targetRotX = pointerRef.current.active
          ? -pointerRef.current.normY * 0.24
          : Math.cos(t * 0.55) * 0.08;

        const cosY = Math.cos(targetRotY);
        const sinY = Math.sin(targetRotY);
        const cosX = Math.cos(targetRotX);
        const sinX = Math.sin(targetRotX);

        const focalLength = 620;
        const centerX = width * 0.5;
        const centerY = height * 0.48;

        // Sort coarsely or draw back-to-front highlights cleanly
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const scatterWeight = 1 - smoothedAssembly;

          // Swirling entry trajectory + micro breathing while assembled
          const swirlAngle = scatterWeight * 2.1 + Math.sin(t * 1.4 + p.phase) * 0.12 * scatterWeight;
          const swirlCos = Math.cos(swirlAngle);
          const swirlSin = Math.sin(swirlAngle);

          const baseScatteredX = p.sx * swirlCos - p.sy * swirlSin;
          const baseScatteredY = p.sx * swirlSin + p.sy * swirlCos;

          const breathOffset = Math.sin(t * 1.8 + p.phase) * (1.2 + scatterWeight * 8);

          const destX = p.tx * smoothedAssembly + baseScatteredX * scatterWeight + breathOffset * 0.5;
          const destY = p.ty * smoothedAssembly + baseScatteredY * scatterWeight + Math.cos(t * 1.5 + p.phase) * 1.1;
          const destZ = p.tz * smoothedAssembly + p.sz * scatterWeight;

          // Spring-like damping toward destination
          p.cx += (destX - p.cx) * 0.14;
          p.cy += (destY - p.cy) * 0.14;
          p.cz += (destZ - p.cz) * 0.14;

          // Interactive cursor repulsion when hovering near container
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

          const perspective = focalLength / Math.max(120, focalLength + z2);
          const screenX = centerX + x1 * perspective;
          const screenY = centerY + y2 * perspective;
          const dotRadius = Math.max(0.9, p.size * perspective);

          // Alpha & monochrome 3D shading based on Z-depth + assembly state
          const depthShade = Math.max(0.28, Math.min(0.95, 0.72 - z2 / 140));
          const alpha = (0.35 + smoothedAssembly * 0.62) * depthShade;

          ctx.fillStyle = `rgba(${p.tone}, ${p.tone}, ${p.tone + 4}, ${alpha.toFixed(3)})`;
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
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block pointer-events-auto ${className}`}
      aria-label="3D scroll-reactive AF particle logo"
    />
  );
};
