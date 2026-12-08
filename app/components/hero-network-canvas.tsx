"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

const CONNECT_DISTANCE = 140;
const DOT_RADIUS = 2.2;

function particleCount(width: number, height: number) {
  return Math.min(110, Math.max(48, Math.floor((width * height) / 12000)));
}

export function HeroNetworkCanvas({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frameId = 0;

    const isDark = () => document.documentElement.classList.contains("dark");

    const spawnParticles = () => {
      const count = particleCount(width, height);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
      }));
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spawnParticles();
    };

    const draw = () => {
      const dark = isDark();
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        for (const particle of particles) {
          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x <= 0 || particle.x >= width) particle.vx *= -1;
          if (particle.y <= 0 || particle.y >= height) particle.vy *= -1;

          particle.x = Math.max(0, Math.min(width, particle.x));
          particle.y = Math.max(0, Math.min(height, particle.y));
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance > CONNECT_DISTANCE) continue;

          const strength = 1 - distance / CONNECT_DISTANCE;
          const lineAlpha = strength * (dark ? 0.42 : 0.46);
          ctx.strokeStyle = dark
            ? `rgba(217, 184, 120, ${lineAlpha})`
            : `rgba(143, 110, 44, ${lineAlpha})`;
          ctx.lineWidth = strength * 1.15;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const particle of particles) {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, DOT_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = dark ? "rgba(217, 184, 120, 0.92)" : "rgba(143, 110, 44, 0.96)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, DOT_RADIUS + 2.5, 0, Math.PI * 2);
        ctx.fillStyle = dark ? "rgba(173, 133, 54, 0.18)" : "rgba(173, 133, 54, 0.22)";
        ctx.fill();
      }
    };

    const tick = () => {
      draw();
      frameId = window.requestAnimationFrame(tick);
    };

    resize();
    tick();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} className="hero-bg-network-canvas block h-full w-full" />
    </div>
  );
}
