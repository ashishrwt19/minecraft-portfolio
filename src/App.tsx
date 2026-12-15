import React, { useEffect } from 'react';
import { MinecraftGameProvider, useMinecraftGame } from './context/MinecraftGameContext';
import { MinecraftWorldCanvas } from './components/MinecraftWorldCanvas';
import { MinecraftCursor } from './components/MinecraftCursor';
import { ParticleCanvas } from './components/ParticleCanvas';
import { GameHud } from './components/GameHud';
import { BiomeAtmosphereOverlay } from './components/BiomeAtmosphereOverlay';
import { MinecraftChat } from './components/MinecraftChat';
import { ResumeBookModal } from './components/ResumeBookModal';
import { AdvancementsModal } from './components/AdvancementsModal';
import { TitleIntro } from './components/TitleIntro';
import { SpawnBiome } from './components/biomes/SpawnBiome';
import { ForestBiome } from './components/biomes/ForestBiome';
import { CavernsBiome } from './components/biomes/CavernsBiome';
import { JungleBiome } from './components/biomes/JungleBiome';
import { NetherBiome } from './components/biomes/NetherBiome';
import { EndBiome } from './components/biomes/EndBiome';
import { BIOMES } from './data/profile';

const WorldJourneyShell: React.FC = () => {
  const { setActiveBiome, unlockAdvancement, freeRoam } = useMinecraftGame();

  // Scroll-spy for the 6 Minecraft Biomes + automatic Advancement Toast on discovery!
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-biome]'));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!best || entry.intersectionRatio > best.intersectionRatio) {
              best = entry;
            }
          }
        }
        if (best) {
          const biomeId = best.target.getAttribute('data-biome');
          if (biomeId) {
            setActiveBiome(biomeId);
            const biome = BIOMES.find((b) => b.id === biomeId);
            if (biome && biomeId !== 'spawn') {
              unlockAdvancement(
                `biome-${biomeId}`,
                biome.advancementTitle,
                biome.advancementDesc,
                biome.accent
              );
            }
          }
        }
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: '-12% 0px -18% 0px' }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [setActiveBiome, unlockAdvancement]);

  return (
    <div className="mc-custom-cursor relative min-h-screen w-full overflow-x-hidden">
      {/* Live Interactive 3D Three.js Multi-Biome Minecraft World */}
      <MinecraftWorldCanvas />

      {/* BSL/Vibrant Shader Vignette + Wide-Desktop 6-Biome Minimap Rail */}
      <BiomeAtmosphereOverlay />

      {/* 60fps Block Shatter Particle & Floating XP Canvas */}
      <ParticleCanvas />

      {/* Dynamic Pickaxe / Shovel / Hoe / Axe Minecraft Cursor */}
      <MinecraftCursor />

      {/* Minecraft Chunk Loading Intro */}
      <TitleIntro />

      {/* Persistent Minecraft Game HUD, Hotbar, Status Bars, Inventory Chest & Advancements */}
      <GameHud />

      {/* Interactive Slash-Command Chat, Written-Book Resume & Trophy Tracker */}
      <MinecraftChat />
      <ResumeBookModal />
      <AdvancementsModal />

      {/* Scrollable 6-Biome Resume World (empty margins let clicks pass right into the 3D voxel world!) */}
      <main
        className={`pointer-events-none relative z-10 transition-opacity duration-300 ${
          freeRoam ? 'invisible opacity-0' : 'visible opacity-100'
        }`}
      >
        <SpawnBiome />
        <ForestBiome />
        <CavernsBiome />
        <JungleBiome />
        <NetherBiome />
        <EndBiome />
      </main>
    </div>
  );
};

export function App() {
  return (
    <MinecraftGameProvider>
      <WorldJourneyShell />
    </MinecraftGameProvider>
  );
}

export default App;
