import React, { useEffect, useRef } from 'react';
import { hasFinePointer, isSmallScreen, prefersReducedMotion, startAnimationLoop } from '../lib/motion';

interface HeartParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  scale: number;
}

export const FloatingHeartsCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Corações flutuantes são puramente decorativos: desligados com "reduzir movimento"
    if (prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const small = isSmallScreen();
    const maxParticles = small ? 22 : 50;
    const initialParticles = small ? 10 : 25;
    // shadowBlur é caro; usamos um brilho menor em telas pequenas
    const glow = small ? 0 : 10;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let resizeTimer: number | undefined;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 150);
    };
    window.addEventListener('resize', handleResize);

    const colors = [
      'rgba(244, 63, 94, 0.75)',   // Rose Crimson #F43F5E
      'rgba(229, 184, 105, 0.8)',  // Thai Imperial Gold #E5B869
      'rgba(251, 113, 133, 0.7)',  // Soft Rose #FB7185
      'rgba(254, 205, 211, 0.65)', // Romantic Blush Pink #FECDD3
      'rgba(255, 255, 255, 0.55)', // Pure Shimmering White
    ];

    const particles: HeartParticle[] = [];

    // Draw single heart path on canvas
    const drawHeart = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      rotation: number
    ) => {
      context.save();
      context.translate(x, y);
      context.rotate(rotation);
      context.scale(size / 20, size / 20);

      context.beginPath();
      context.moveTo(0, 5);
      // Left curve
      context.bezierCurveTo(-10, -10, -20, 5, 0, 20);
      // Right curve
      context.bezierCurveTo(20, 5, 10, -10, 0, 5);
      context.closePath();

      context.fillStyle = color;
      context.shadowColor = color;
      context.shadowBlur = glow;
      context.fill();

      context.restore();
    };

    // Ambient floating hearts spawn
    const spawnAmbientHeart = () => {
      particles.push({
        x: Math.random() * width,
        y: height + 30,
        size: 10 + Math.random() * 16,
        speedY: 0.6 + Math.random() * 1.2,
        speedX: (Math.random() - 0.5) * 0.8,
        opacity: 0.15 + Math.random() * 0.45,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: (Math.random() - 0.5) * 0.4,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        scale: 1,
      });
    };

    // Spawn on mouse move / touch
    const handlePointerMove = (e: MouseEvent) => {
      if (Math.random() > 0.3 || particles.length >= maxParticles * 2) return; // throttle
      particles.push({
        x: e.clientX,
        y: e.clientY,
        size: 8 + Math.random() * 14,
        speedY: 1.2 + Math.random() * 1.5,
        speedX: (Math.random() - 0.5) * 2,
        opacity: 0.7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: (Math.random() - 0.5) * 0.5,
        rotationSpeed: (Math.random() - 0.5) * 0.05,
        scale: 1,
      });
    };

    // Rastro de corações apenas em dispositivos com mouse
    const trackPointer = hasFinePointer();
    if (trackPointer) window.addEventListener('mousemove', handlePointerMove, { passive: true });

    // Initial pool
    for (let i = 0; i < initialParticles; i++) {
      const p = {
        x: Math.random() * width,
        y: Math.random() * height,
        size: 8 + Math.random() * 16,
        speedY: 0.5 + Math.random() * 1.2,
        speedX: (Math.random() - 0.5) * 0.8,
        opacity: 0.15 + Math.random() * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: (Math.random() - 0.5) * 0.4,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        scale: 1,
      };
      particles.push(p);
    }

    let frameCount = 0;
    const render = () => {
      frameCount++;
      ctx.clearRect(0, 0, width, height);

      // Spawn periodic ambient hearts
      if (frameCount % 45 === 0 && particles.length < maxParticles) {
        spawnAmbientHeart();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y -= p.speedY;
        p.x += Math.sin(p.y * 0.02) * 0.5 + p.speedX;
        p.rotation += p.rotationSpeed;

        if (p.y < -40) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.opacity;
        drawHeart(ctx, p.x, p.y, p.size, p.color, p.rotation);
      }

      ctx.globalAlpha = 1;
    };

    const stopLoop = startAnimationLoop(render);

    return () => {
      stopLoop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      if (trackPointer) window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 opacity-60 mix-blend-screen"
    />
  );
};
