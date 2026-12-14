import React, { useEffect, useRef } from 'react';
import type { ParticleBurstDetail } from '../context/MinecraftGameContext';
import { mcAudio } from '../utils/mcAudio';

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
  gravity?: number;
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

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  palette: string[];
}

const FIREWORK_PALETTES = [
  ['#5ee84b', '#a8ff75', '#ffffff', '#17dd62'],
  ['#4aedd9', '#8ffff2', '#ffffff', '#2bc7b8'],
  ['#ff7a45', '#ffe875', '#ff4d4d', '#ffffff'],
  ['#c084fc', '#e879f9', '#f5d0fe', '#ffffff'],
  ['#fcee4b', '#ffb830', '#fff79e', '#ffffff'],
];

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: CubeParticle[] = [];
    const floats: FloatingText[] = [];
    const rockets: FireworkRocket[] = [];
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
          gravity: 680,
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

    const onFireworks = (e: Event) => {
      const count = (e as CustomEvent<{ count: number }>).detail?.count ?? 5;
      for (let i = 0; i < count; i++) {
        window.setTimeout(() => {
          mcAudio.playFireworkLaunch();
          rockets.push({
            x: window.innerWidth * (0.16 + Math.random() * 0.68),
            y: window.innerHeight + 10,
            vx: (Math.random() - 0.5) * 75,
            vy: -(660 + Math.random() * 200),
            targetY: window.innerHeight * (0.16 + Math.random() * 0.34),
            palette: FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)],
          });
        }, i * 240);
      }
    };

    window.addEventListener('mc-particles', onBurst);
    window.addEventListener('mc-fireworks', onFireworks);

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Update ascending Minecraft Firework Rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy *= 0.99;

        // Draw rocket pixel trail spark
        particles.push({
          x: r.x,
          y: r.y + 8,
          vx: (Math.random() - 0.5) * 35,
          vy: 40 + Math.random() * 40,
          size: 4,
          color: '#fff4b3',
          rot: 0,
          vrot: 4,
          life: 0,
          maxLife: 0.25,
          gravity: 120,
        });

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(r.x - 3, r.y - 6, 6, 12);
        ctx.fillStyle = '#ff4242';
        ctx.fillRect(r.x - 3, r.y - 6, 6, 4);

        if (r.y <= r.targetY) {
          mcAudio.playFireworkBurst();
          for (let p = 0; p < 44; p++) {
            const angle = (Math.PI * 2 * p) / 44 + (Math.random() - 0.5) * 0.2;
            const speed = 90 + Math.random() * 260;
            particles.push({
              x: r.x,
              y: r.y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              size: 5 + Math.floor(Math.random() * 5),
              color: r.palette[p % r.palette.length],
              rot: Math.random() * Math.PI,
              vrot: (Math.random() - 0.5) * 10,
              life: 0,
              maxLife: 0.85 + Math.random() * 0.55,
              gravity: 230,
            });
          }
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.vy += (p.gravity ?? 680) * dt;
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
      window.removeEventListener('mc-fireworks', onFireworks);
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
