import React, { useEffect, useRef } from 'react';

interface ParticleFieldProps {
  className?: string;
  density?: number;
  tone?: 'light' | 'dark';
  scrollSync?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  className = '',
  density = 36,
  tone = 'light',
  scrollSync = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const initParticles = () => {
      const count = width < 768 ? Math.max(18, Math.floor(density * 0.55)) : density;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.6 + 0.8,
        depth: Math.random() * 0.65 + 0.25,
      }));
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect?.width || window.innerWidth;
      height = rect?.height || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const dotColor = tone === 'light' ? 'rgba(255, 255, 255, 0.38)' : 'rgba(25, 24, 23, 0.2)';
    const lineRgb = tone === 'light' ? '255, 255, 255' : '25, 24, 23';
    const maxDist = 145;

    const handleScroll = () => {
      if (!scrollSync) return;
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = Math.max(-28, Math.min(28, scrollVelocity + delta * 0.22));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly decay scroll impulse for fluid scroll synchronization
      scrollVelocity *= 0.9;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx + (scrollSync ? scrollVelocity * 0.08 * p.depth : 0);
          p.y += p.vy - (scrollSync ? scrollVelocity * 0.35 * p.depth : 0);

          if (p.x < 0) p.x += width;
          if (p.x > width) p.x -= width;
          if (p.y < 0) p.y += height;
          if (p.y > height) p.y -= height;

          // Gentle cursor repulsion
          const dxMouse = p.x - mouse.x;
          const dyMouse = p.y - mouse.y;
          const distMouse = Math.hypot(dxMouse, dyMouse);
          if (distMouse < 120 && distMouse > 0) {
            p.x += (dxMouse / distMouse) * 0.55;
            p.y += (dyMouse / distMouse) * 0.55;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < maxDist) {
            const boost = Math.min(0.12, Math.abs(scrollVelocity) * 0.004);
            const alpha = (1 - dist / maxDist) * ((tone === 'light' ? 0.14 : 0.08) + boost);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion && isVisible) {
        animationFrameId = requestAnimationFrame(drawFrame);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    let isVisible = true;
    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              const wasVisible = isVisible;
              isVisible = Boolean(entry?.isIntersecting);
              if (isVisible && !wasVisible && !prefersReducedMotion) {
                animationFrameId = requestAnimationFrame(drawFrame);
              }
            },
            { threshold: 0.01 }
          )
        : null;

    if (observer) observer.observe(canvas);

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    const parentEl = canvas.parentElement;
    parentEl?.addEventListener('mousemove', handleMouseMove);
    parentEl?.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      parentEl?.removeEventListener('mousemove', handleMouseMove);
      parentEl?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [density, tone, scrollSync]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      aria-hidden="true"
    />
  );
};
