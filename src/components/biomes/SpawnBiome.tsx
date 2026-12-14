import React, { useEffect, useState } from 'react';
import { ArrowDown, Compass, MapPin, Sparkles } from 'lucide-react';
import { PROFILE, SPLASH_TEXTS } from '../../data/profile';
import { BreakableBlock } from '../BreakableBlock';
import { MiniVoxelCube } from '../MiniVoxelCube';
import { useMinecraftGame } from '../../context/MinecraftGameContext';
import { ChestPixelIcon, DiamondHoeIcon, DiamondPickaxeIcon, DiamondShovelIcon } from '../../utils/mcIcons';
import { mcAudio } from '../../utils/mcAudio';

export const SpawnBiome: React.FC = () => {
  const { jumpToBiome, setFreeRoam, setInventoryOpen } = useMinecraftGame();
  const [splashIdx, setSplashIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSplashIdx((i) => (i + 1) % SPLASH_TEXTS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="biome-spawn"
      data-biome="spawn"
      data-mc-material="grass"
      data-mc-label="Overworld Plains"
      className="relative flex min-h-screen flex-col justify-center px-4 pb-28 pt-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Biome Crest */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <BreakableBlock
            id="spawn-crest-badge"
            material="grass"
            label="Spawn Grass Badge"
            compactGhost
          >
            <div className="mc-stone-badge flex items-center gap-2.5 border-[#4c8729] bg-[#182914]/90 px-3.5 py-2">
              <MiniVoxelCube topKey="grass_top" sideKey="grass_side" size={24} />
              <span className="font-pixel text-[10px] tracking-wider text-[#8eff78]">
                BIOME 01 · OVERWORLD PLAINS (WORLD SPAWN)
              </span>
            </div>
          </BreakableBlock>

          <BreakableBlock
            id="spawn-location-pill"
            material="leaves"
            label="Location Foliage"
            compactGhost
          >
            <div className="mc-stone-badge flex items-center gap-1.5 border-[#3f7a28] bg-[#101c10]/85 px-3 py-2 font-mc text-sm text-white/90">
              <MapPin className="h-3.5 w-3.5 text-[#7dff6b]" />
              <span>{PROFILE.location}</span>
            </div>
          </BreakableBlock>
        </div>

        {/* Monumental Minecraft 3D Title Block + Bouncing Yellow Splash Text */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BreakableBlock
              id="spawn-title-monolith"
              material="cobblestone"
              label="Ashish Rawat Title Stone"
              texturedBorder
              tilt3d
              className="p-2 shadow-[0_12px_0_rgba(0,0,0,0.65)]"
            >
              <div className="relative border-4 border-[#1b1f26] bg-[#111722]/90 p-6 backdrop-blur-sm sm:p-8">
                {/* Floating Animated Yellow Minecraft Splash Text */}
                <div className="mc-splash-bounce pointer-events-none absolute right-4 top-20 z-20 hidden rotate-[-7deg] sm:block md:right-8 md:top-24">
                  <span className="font-pixel text-[10px] text-[#ffff55] drop-shadow-[2px_2px_0_#3f3f00] sm:text-xs">
                    {SPLASH_TEXTS[splashIdx]}
                  </span>
                </div>

                <p className="font-pixel text-[10px] tracking-widest text-[#7dff6b] uppercase">
                  {PROFILE.hero.eyebrow}
                </p>

                <h1 className="mc-title-3d mt-4 font-pixel text-3xl leading-tight tracking-wide text-[#f2f2f2] sm:text-5xl md:text-6xl">
                  {PROFILE.hero.headlineTop}
                  <span className="block text-[#5ee84b]">{PROFILE.hero.headlineBottom}</span>
                </h1>

                <p className="mt-4 font-mc text-xl text-[#ffe88a] sm:text-2xl">
                  “{PROFILE.hero.italicTagline}”
                </p>

                <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-white/85 sm:text-base">
                  {PROFILE.hero.summary}
                </p>

                {/* Primary Game Menu Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => jumpToBiome('forest')}
                    className="mc-btn mc-btn-emerald flex items-center gap-2 px-5 py-3 font-pixel text-[11px]"
                  >
                    <span>PLAY JOURNEY</span>
                    <ArrowDown className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      mcAudio.playClick();
                      setFreeRoam(true);
                    }}
                    className="mc-btn flex items-center gap-2 px-4 py-3 font-pixel text-[10px]"
                  >
                    <Compass className="h-4 w-4 text-[#4aedd9]" />
                    <span>3D FREE ROAM</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      mcAudio.playClick();
                      setInventoryOpen(true);
                    }}
                    className="mc-btn flex items-center gap-2 px-4 py-3 font-pixel text-[10px]"
                  >
                    <ChestPixelIcon size={16} />
                    <span>OPEN CHEST</span>
                  </button>
                </div>
              </div>
            </BreakableBlock>
          </div>

          {/* Interactive Tool & Mining Sandbox Showcase on Right */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <BreakableBlock
              id="spawn-guide-plaque"
              material="oak_planks"
              label="Survival Handbook"
              texturedBorder
              tilt3d
              className="p-1.5 shadow-[0_8px_0_rgba(0,0,0,0.6)]"
            >
              <div className="border-2 border-[#2b1d10] bg-[#1a130c]/92 p-4">
                <div className="flex items-center gap-2 font-pixel text-[10px] text-[#ffe16b]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>INTERACTIVE GAME RULES</span>
                </div>
                <p className="mt-2 font-body text-xs leading-relaxed text-white/85">
                  Every block, card, stat, and 3D voxel on this world is <strong className="text-[#7dff6b]">mineable</strong>! Hold click or click repeatedly to crack &amp; shatter components (or <kbd className="border border-white/30 bg-black/50 px-1 font-pixel text-[8px]">Shift+Click</kbd> to instant-break).
                </p>

                {/* Live Hover Material-Tool Demo Strip */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <BreakableBlock
                    id="spawn-demo-pickaxe"
                    material="diamond_ore"
                    label="Test Diamond Ore"
                    compactGhost
                  >
                    <div className="flex flex-col items-center border-2 border-[#4aedd9]/60 bg-[#1a222b] p-2 text-center">
                      <DiamondPickaxeIcon size={22} />
                      <span className="mt-1 font-pixel text-[8px] text-[#4aedd9]">ORE</span>
                      <span className="font-mc text-[11px] text-white/75">Pickaxe</span>
                    </div>
                  </BreakableBlock>

                  <BreakableBlock
                    id="spawn-demo-shovel"
                    material="grass"
                    label="Test Grass Block"
                    compactGhost
                  >
                    <div className="flex flex-col items-center border-2 border-[#866043] bg-[#211b14] p-2 text-center">
                      <DiamondShovelIcon size={22} />
                      <span className="mt-1 font-pixel text-[8px] text-[#f5d24c]">GRASS</span>
                      <span className="font-mc text-[11px] text-white/75">Shovel</span>
                    </div>
                  </BreakableBlock>

                  <BreakableBlock
                    id="spawn-demo-hoe"
                    material="wheat"
                    label="Test Golden Wheat"
                    compactGhost
                  >
                    <div className="flex flex-col items-center border-2 border-[#6ee854]/60 bg-[#152414] p-2 text-center">
                      <DiamondHoeIcon size={22} />
                      <span className="mt-1 font-pixel text-[8px] text-[#6ee854]">CROP</span>
                      <span className="font-mc text-[11px] text-white/75">Hoe</span>
                    </div>
                  </BreakableBlock>
                </div>
              </div>
            </BreakableBlock>

            {/* Unique Biome World Highlights (No duplicate metrics) */}
            <div className="grid grid-cols-2 gap-3">
              <BreakableBlock
                id="spawn-world-biomes-card"
                material="oak_log"
                label="6 Biomes Signpost"
                texturedBorder
                tilt3d
                className="p-1.5 shadow-[0_6px_0_rgba(0,0,0,0.55)]"
              >
                <div className="border-2 border-black/70 bg-[#17120c]/92 p-3 text-center">
                  <div className="font-pixel text-base text-[#ffe16b]">6 BIOMES</div>
                  <div className="mt-1 font-mc text-sm text-white/85">Plains → The End</div>
                </div>
              </BreakableBlock>

              <BreakableBlock
                id="spawn-creative-shortcut"
                material="leaves"
                label="Controls Guide Block"
                texturedBorder
                tilt3d
                className="p-1.5 shadow-[0_6px_0_rgba(0,0,0,0.55)]"
              >
                <div className="border-2 border-black/70 bg-[#101c10]/92 p-3 text-center">
                  <div className="font-pixel text-base text-[#7dff6b]">KEYS 1–9</div>
                  <div className="mt-1 font-mc text-sm text-white/85">Hotbar · F Roam · R Fix</div>
                </div>
              </BreakableBlock>
            </div>
          </div>
        </div>

        {/* Bottom Metric Blocks Row */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PROFILE.about.metrics.map((m, i) => (
            <BreakableBlock
              key={`hero-stat-${m.label}`}
              id={`spawn-stat-bar-${i}`}
              material={i === 3 ? 'grass' : i === 2 ? 'hay' : m.material}
              label={`Stat: ${m.label}`}
              texturedBorder
              tilt3d
              className="p-1.5 shadow-[0_6px_0_rgba(0,0,0,0.55)]"
            >
              <div className="flex flex-col items-center justify-center border-2 border-black/80 bg-[#121820]/90 px-3 py-3.5 text-center">
                <span className="font-pixel text-base text-white sm:text-lg">{m.value}</span>
                <span className="mt-1 font-mc text-sm text-[#9ef590]">{m.label}</span>
              </div>
            </BreakableBlock>
          ))}
        </div>
      </div>
    </section>
  );
};
