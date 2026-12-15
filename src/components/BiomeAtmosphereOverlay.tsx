import React from 'react';
import { useMinecraftGame } from '../context/MinecraftGameContext';
import { BIOMES } from '../data/profile';

/**
 * Adds BSL/Complementary Shader-inspired atmospheric lighting tint + subtle screen vignette
 * AND a sleek vertical 6-Biome Journey Minimap Rail on wide desktops (xl+).
 */
export const BiomeAtmosphereOverlay: React.FC = () => {
  const { activeBiome, shaderPreset, dayTime, freeRoam, jumpToBiome } = useMinecraftGame();

  const getAtmosphereGradient = () => {
    if (shaderPreset === 'classic') return 'none';

    if (activeBiome === 'nether') {
      return 'radial-gradient(circle at 50% 85%, rgba(255,90,25,0.20) 0%, transparent 55%), radial-gradient(circle at 50% 50%, transparent 52%, rgba(25,4,6,0.52) 100%)';
    }
    if (activeBiome === 'end') {
      return 'radial-gradient(circle at 50% 20%, rgba(168,85,247,0.18) 0%, transparent 50%), radial-gradient(circle at 50% 50%, transparent 54%, rgba(8,4,18,0.58) 100%)';
    }
    if (activeBiome === 'caverns') {
      return 'radial-gradient(circle at 50% 50%, rgba(74,237,217,0.06) 0%, transparent 50%, rgba(5,9,18,0.56) 100%)';
    }
    if (dayTime === 'sunset') {
      return 'radial-gradient(circle at 75% 15%, rgba(255,155,70,0.28) 0%, transparent 52%), radial-gradient(circle at 50% 50%, transparent 58%, rgba(30,10,15,0.4) 100%)';
    }
    if (dayTime === 'night') {
      return 'radial-gradient(circle at 25% 15%, rgba(120,170,255,0.16) 0%, transparent 50%), radial-gradient(circle at 50% 50%, transparent 56%, rgba(4,8,20,0.52) 100%)';
    }
    // Warm sunlit BSL golden glow in Overworld / Forest / Jungle
    return shaderPreset === 'vibrant'
      ? 'radial-gradient(circle at 78% 12%, rgba(255,240,165,0.22) 0%, transparent 48%), radial-gradient(circle at 50% 50%, transparent 62%, rgba(0,12,20,0.32) 100%)'
      : 'radial-gradient(circle at 78% 12%, rgba(255,236,170,0.16) 0%, transparent 46%), radial-gradient(circle at 50% 50%, transparent 64%, rgba(0,0,0,0.34) 100%)';
  };

  return (
    <>
      {/* Subtle Shader Atmospheric Vignette & Light Bloom (Zero pointer interference) */}
      <div
        className="pointer-events-none fixed inset-0 z-[5] transition-all duration-700"
        style={{ background: getAtmosphereGradient() }}
        aria-hidden="true"
      />

      {/* Sleek Vertical 6-Biome Journey Waypoint Rail (Wide Desktop xl+ only) */}
      {!freeRoam && (
        <aside
          aria-label="Biome Waypoint Rail"
          data-no-break="true"
          className="pointer-events-auto fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 border-2 border-white/15 bg-[#10131a]/78 px-2 py-3 shadow-[0_6px_0_rgba(0,0,0,0.65)] backdrop-blur-xs xl:flex"
        >
          <span className="font-pixel text-[6px] tracking-widest text-white/50">MAP</span>
          <div className="relative flex flex-col items-center gap-3 py-1">
            {/* Vertical Spine */}
            <div
              className="pointer-events-none absolute bottom-2 top-2 w-[2px] bg-white/15"
              aria-hidden="true"
            />
            {BIOMES.map((b) => {
              const isActive = activeBiome === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => jumpToBiome(b.id)}
                  title={`${b.slot}. ${b.name} — ${b.sectionTitle}`}
                  className="group relative z-10 flex items-center justify-center p-0.5"
                >
                  <span
                    className={`block border border-black transition-all ${
                      isActive
                        ? 'h-3.5 w-3.5 scale-110 shadow-[0_0_10px_currentColor]'
                        : 'h-2.5 w-2.5 opacity-60 hover:scale-110 hover:opacity-100'
                    }`}
                    style={{
                      backgroundColor: b.accent,
                      color: b.accent,
                    }}
                  />
                  {/* Hover Biome Tooltip to the left */}
                  <span className="pointer-events-none absolute right-7 hidden whitespace-nowrap border-2 border-[#2a174a] bg-[#12091f]/95 px-2 py-0.5 font-pixel text-[8px] text-white shadow-md group-hover:block">
                    {b.slot}. {b.name}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      )}
    </>
  );
};
