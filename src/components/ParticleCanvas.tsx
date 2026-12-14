import React, { useEffect, useRef } from 'react';
import type { ParticleBurstDetail } from '../context/MinecraftGameContext';

interface CubeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rot: number;
  vrot: number;
  life: number;
  maxLife: number;
}

interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: CubeParticle[] = [];
    const floats: FloatingText[] = [];
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onBurst = (e: Event) => {
      const detail = (e as CustomEvent<ParticleBurstDetail>).detail;
      if (!detail) return;
      const count = detail.xpText ? 26 : 9;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (detail.xpText ? 140 : 75) + Math.random() * (detail.xpText ? 240 : 120);
        particles.push({
          x: detail.x + (Math.random() - 0.5) * 18,
          y: detail.y + (Math.random() - 0.5) * 18,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (detail.xpText ? 160 : 90),
          size: (detail.xpText ? 6 : 4) + Math.floor(Math.random() * 6),
          color: detail.colors[Math.floor(Math.random() * detail.colors.length)] ?? '#888888',
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 9,
          life: 0,
          maxLife: (detail.xpText ? 0.65 : 0.38) + Math.random() * 0.35,
        });
      }

      if (detail.xpText) {
        floats.push({
          x: detail.x,
          y: detail.y - 16,
          vy: -56,
          text: detail.xpText,
          color: '#7dff4d',
          life: 0,
          maxLife: 1.05,
        });
      }
      if (detail.dropText) {
        floats.push({
          x: detail.x,
          y: detail.y - 36,
          vy: -42,
          text: `+1 ${detail.dropText}`,
          color: '#fff4a8',
          life: 0,
          maxLife: 1.2,
        });
      }
    };

    window.addEventListener('mc-particles', onBurst);

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.vy += 680 * dt; // Gravity
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;

        const alpha = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.strokeStyle = 'rgba(0,0,0,0.45)';
        ctx.lineWidth = 1;
        ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }

      ctx.textAlign = 'center';
      for (let i = floats.length - 1; i >= 0; i--) {
        const f = floats[i];
        f.life += dt;
        if (f.life >= f.maxLife) {
          floats.splice(i, 1);
          continue;
        }
        f.y += f.vy * dt;
        const alpha = 1 - Math.pow(f.life / f.maxLife, 1.8);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = 'bold 12px "Silkscreen", monospace';
        ctx.fillStyle = '#000000';
        ctx.fillText(f.text, f.x + 2, f.y + 2);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mc-particles', onBurst);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[90]"
      aria-hidden="true"
    />
  );
};
