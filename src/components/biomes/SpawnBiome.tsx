import React, { useEffect, useState } from 'react';
import { Compass, Flame, Map, Play, Sparkles } from 'lucide-react';
import { BIOMES, PROFILE, SPLASH_TEXTS } from '../../data/profile';
import { MineableRelicBlock } from '../MineableRelicBlock';
import { useMinecraftGame } from '../../context/MinecraftGameContext';
import { BiomeSlotIcon } from '../../utils/mcIcons';
import { mcAudio } from '../../utils/mcAudio';

export const SpawnBiome: React.FC = () => {
  const { jumpToBiome, setFreeRoam } = useMinecraftGame();
  const [splashIdx, setSplashIdx] = useState(0);
  const [worldMapOpen, setWorldMapOpen] = useState(false);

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
      className="pointer-events-none relative flex min-h-screen flex-col items-center justify-between px-4 pb-28 pt-24 sm:px-8"
    >
      {/* Top Spacer so the sunlit 3D Overworld sky & clouds breathe cleanly */}
      <div className="h-2" />

      {/* CENTERPIECE: Authentic Minecraft Main Menu Floating Directly Over Live 3D Panorama */}
      <div className="pointer-events-auto relative mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* Iconic 3D Cracked-Stone Minecraft Logo Block Title */}
        <div className="relative inline-block px-4 py-2">
          <div className="mb-2 inline-flex items-center gap-2 border-2 border-black/80 bg-black/55 px-3 py-1 backdrop-blur-[2px]">
            <span className="h-2 w-2 bg-[#5ee84b]" />
            <span className="font-pixel text-[8px] tracking-widest text-[#b8ffab] uppercase sm:text-[9px]">
              BIOME EDITION · {PROFILE.company.toUpperCase()}
            </span>
          </div>

          <h1 className="mc-logo-title font-pixel text-3xl leading-[1.15] tracking-wider text-[#e8e8e8] sm:text-6xl md:text-7xl">
            <span className="block">ASHISH</span>
            <span className="block text-[#7dff6b]">RAWAT</span>
          </h1>

          {/* Classic Minecraft Angled Bouncing Yellow Splash Text — clean bottom-right corner */}
          <div className="mc-splash-bounce pointer-events-none mt-2 sm:absolute sm:-bottom-1 sm:-right-10 sm:mt-0">
            <span className="font-pixel text-[9px] text-[#ffff55] drop-shadow-[2px_2px_0_#3f3f00] sm:text-xs">
              {SPLASH_TEXTS[splashIdx]}
            </span>
          </div>
        </div>

        {/* Crisp Role & Tagline Sub-banner */}
        <p className="mt-5 max-w-xl border-2 border-black/75 bg-[#0e141b]/78 px-3.5 py-2 font-mc text-lg text-white shadow-[0_4px_0_rgba(0,0,0,0.55)] backdrop-blur-xs sm:mt-7 sm:px-4 sm:text-2xl">
          {PROFILE.role} — <span className="text-[#ffe88a]">{PROFILE.hero.italicTagline}</span>
        </p>

        {/* Authentic Minecraft Main Menu Button Stack */}
        <div className="mt-7 flex w-full max-w-md flex-col gap-2.5">
          <button
            type="button"
            data-mc-material="stone"
            data-mc-label="Start Biome Journey"
            onClick={() => jumpToBiome('forest')}
            className="mc-menu-btn mc-menu-btn-primary flex w-full items-center justify-center gap-2.5 py-3.5 font-pixel text-[11px] sm:text-xs"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>BEGIN BIOME JOURNEY</span>
          </button>

          <button
            type="button"
            data-mc-material="cobblestone"
            data-mc-label="3D World Explorer"
            onClick={() => {
              mcAudio.playClick();
              setFreeRoam(true);
            }}
            className="mc-menu-btn flex w-full items-center justify-center gap-2.5 py-3 font-pixel text-[10px] sm:text-[11px]"
          >
            <Compass className="h-4 w-4 text-[#4aedd9]" />
            <span>EXPLORE 3D WORLD (WASD + MINE)</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              data-mc-material="oak_planks"
              data-mc-label="Biome World Map"
              onClick={() => {
                mcAudio.playClick();
                setWorldMapOpen((v) => !v);
              }}
              className="mc-menu-btn flex items-center justify-center gap-2 py-2.5 font-pixel text-[9px] sm:text-[10px]"
            >
              <Map className="h-3.5 w-3.5 text-[#f5d24c]" />
              <span>WORLD MAP</span>
            </button>

            <button
              type="button"
              data-mc-material="obsidian"
              data-mc-label="Shipped Projects"
              onClick={() => jumpToBiome('nether')}
              className="mc-menu-btn flex items-center justify-center gap-2 py-2.5 font-pixel text-[9px] sm:text-[10px]"
            >
              <Flame className="h-3.5 w-3.5 text-[#ff7a45]" />
              <span>PROJECTS</span>
            </button>
          </div>
        </div>

        {/* Expandable Quick Biome Teleport Map */}
        {worldMapOpen && (
          <div className="mt-3 w-full max-w-md border-4 border-[#1b1b20] bg-[#161a24]/95 p-3 shadow-[0_10px_0_rgba(0,0,0,0.75)]">
            <div className="mb-2 flex items-center justify-between font-pixel text-[8px] text-[#f5d24c]">
              <span>SELECT BIOME WAYPOINT</span>
              <span className="text-white/50">KEYS 1–6</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {BIOMES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setWorldMapOpen(false);
                    jumpToBiome(b.id);
                  }}
                  className="flex items-center gap-2 border-2 border-white/15 bg-[#232938] px-2 py-1.5 text-left transition-colors hover:border-[#5ee84b] hover:bg-[#2c3832]"
                >
                  <BiomeSlotIcon biomeId={b.id} size={18} />
                  <div className="min-w-0">
                    <div className="truncate font-pixel text-[8px] text-white">
                      {b.sectionTitle}
                    </div>
                    <div className="truncate font-mc text-xs text-white/60">{b.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Clean Server-MOTD Player Telemetry Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-2 border-black/80 bg-[#0d1219]/82 px-4 py-2 font-mc text-sm text-white/85 shadow-[0_4px_0_rgba(0,0,0,0.55)] backdrop-blur-xs">
          {PROFILE.about.metrics.map((m, i) => (
            <React.Fragment key={m.label}>
              {i > 0 && <span className="text-white/25">·</span>}
              <span>
                <strong className="font-pixel text-[10px] text-[#7dff6b]">{m.value}</strong>{' '}
                <span className="text-white/80">{m.label}</span>
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* BOTTOM STRIP: 3 Compact Mineable Relic Blocks (Instant Tool Showcase + Open 3D World Tip) */}
      <div className="pointer-events-auto mx-auto mt-8 w-full max-w-5xl">
        <div className="mb-2 flex items-center justify-center gap-2 text-center font-mc text-sm text-white drop-shadow-[1px_1px_0_#000]">
          <Sparkles className="h-3.5 w-3.5 text-[#ffe875]" />
          <span>
            Click any 3D block in the background world OR mine these 3 Relic Blocks to test dynamic Pickaxe / Shovel / Hoe switching:
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          <MineableRelicBlock
            id="relic-spawn-ore"
            material="diamond_ore"
            label="Spawn Diamond Ore"
            rewardTitle="Full-Stack Core"
            rewardDetail="Angular, Node.js, .NET, Rails, React Native & DevOps."
          />
          <MineableRelicBlock
            id="relic-spawn-grass"
            material="grass"
            label="Overworld Turf"
            rewardTitle="Base Coordinates"
            rewardDetail="Faridabad, Haryana, India · Appricus IT Solutions."
          />
          <MineableRelicBlock
            id="relic-spawn-wheat"
            material="wheat"
            label="Golden Harvest"
            rewardTitle="Module Ownership"
            rewardDetail="Leading KPIFire web & mobile modules end-to-end."
          />
        </div>
      </div>
    </section>
  );
};
