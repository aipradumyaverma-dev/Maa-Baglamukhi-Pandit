'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  speedY: number;
  speedX: number;
  opacity: number;
}

export const DivineHeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Golden dust particles
    const particleColors = ['#FDE047', '#E5A910', '#D4900A', '#F59E0B', '#FFFBEB'];
    const particles: Particle[] = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.8 + 1,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -Math.random() * 0.6 - 0.2, // Drifting upwards
      opacity: Math.random() * 0.7 + 0.3,
      color: particleColors[Math.floor(Math.random() * particleColors.length)],
    }));

    // Floating marigold / yellow flower petals
    const petals: Petal[] = Array.from({ length: 18 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 10 + 8,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      speedY: Math.random() * 0.8 + 0.4, // Drifting gently downwards
      speedX: Math.sin(Math.random() * Math.PI) * 0.5,
      opacity: Math.random() * 0.6 + 0.35,
    }));

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.015;

      // 1. Draw central divine golden radial glow
      const cx = width / 2;
      const cy = height * 0.45;
      const gradient = ctx.createRadialGradient(cx, cy, 30, cx, cy, width * 0.55);
      gradient.addColorStop(0, 'rgba(245, 158, 11, 0.18)');
      gradient.addColorStop(0.35, 'rgba(229, 169, 16, 0.08)');
      gradient.addColorStop(0.7, 'rgba(136, 19, 27, 0.04)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw subtle golden light rays
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.05);
      const rayCount = 12;
      for (let i = 0; i < rayCount; i++) {
        const angle = (i * Math.PI * 2) / rayCount;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, width * 0.7, angle, angle + 0.08);
        ctx.closePath();
        ctx.fillStyle = 'rgba(253, 224, 71, 0.018)';
        ctx.fill();
      }
      ctx.restore();

      // 3. Draw and update golden dust particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around
        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity * (0.6 + 0.4 * Math.sin(time * 3 + p.x));
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // 4. Draw and update gently floating marigold petals
      petals.forEach((petal) => {
        petal.y += petal.speedY;
        petal.x += Math.sin(time + petal.y * 0.01) * 0.8;
        petal.rotation += petal.rotationSpeed;

        if (petal.y > height + 20) {
          petal.y = -20;
          petal.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(petal.x, petal.y);
        ctx.rotate(petal.rotation);
        ctx.globalAlpha = petal.opacity;

        // Draw curved marigold petal
        ctx.beginPath();
        ctx.moveTo(0, -petal.size);
        ctx.bezierCurveTo(
          petal.size * 0.6,
          -petal.size * 0.4,
          petal.size * 0.7,
          petal.size * 0.4,
          0,
          petal.size
        );
        ctx.bezierCurveTo(
          -petal.size * 0.7,
          petal.size * 0.4,
          -petal.size * 0.6,
          -petal.size * 0.4,
          0,
          -petal.size
        );
        ctx.closePath();

        const petalGrad = ctx.createLinearGradient(0, -petal.size, 0, petal.size);
        petalGrad.addColorStop(0, '#FEF08A');
        petalGrad.addColorStop(0.5, '#F59E0B');
        petalGrad.addColorStop(1, '#D97706');

        ctx.fillStyle = petalGrad;
        ctx.shadowColor = 'rgba(217, 119, 6, 0.4)';
        ctx.shadowBlur = 5;
        ctx.fill();
        ctx.restore();
      });

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!mounted) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.95 }}
    />
  );
};
