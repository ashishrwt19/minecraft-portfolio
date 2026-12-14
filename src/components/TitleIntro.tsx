import React, { useEffect, useState } from 'react';
import { MiniVoxelCube } from './MiniVoxelCube';
import { getTextureDataUrl } from '../utils/mcTextures';

export const TitleIntro: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setDismissed(true), 240);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (dismissed) return null;

  const dirtUrl = getTextureDataUrl('dirt');

  return (
    <div
      onClick={() => setDismissed(true)}
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center transition-opacity duration-400 ${
        progress >= 100 ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        backgroundImage: `linear-gradient(rgba(12,9,7,0.74), rgba(12,9,7,0.82)), url(${dirtUrl})`,
        backgroundSize: '64px 64px',
        imageRendering: 'pixelated',
      }}
    >
      <MiniVoxelCube topKey="grass_top" sideKey="grass_side" size={64} />

      <h1 className="mt-8 text-center font-pixel text-lg tracking-widest text-white drop-shadow-[3px_3px_0_#000] sm:text-2xl">
        GENERATING BIOME WORLD
      </h1>
      <p className="mt-2 font-mc text-lg text-[#b7e8a7]">
        Loading 6 Biomes · Spawning Ashish Rawat’s Journey...
      </p>

      {/* Authentic Minecraft Chunk Progress Bar */}
      <div className="mt-6 h-5 w-72 border-2 border-[#a8a8a8] bg-[#1a1a1a] p-0.5 shadow-[0_4px_0_#000]">
        <div
          className="h-full bg-[#5ee84b] transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="mt-2 font-pixel text-[10px] text-white/75">{progress}%</span>
    </div>
  );
};
