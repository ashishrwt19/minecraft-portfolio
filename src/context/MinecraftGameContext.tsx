import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { getMaterialSpec, type McMaterial, type ToolType } from '../utils/mcMaterials';
import { mcAudio } from '../utils/mcAudio';
import { BIOMES } from '../data/profile';

export interface InventoryItem {
  key: string;
  name: string;
  material: McMaterial;
  count: number;
}

export interface AdvancementNotification {
  id: string;
  title: string;
  description: string;
  accent?: string;
}

export interface AdvancementCatalogItem {
  id: string;
  title: string;
  description: string;
  accent: string;
}

export const ADVANCEMENT_CATALOG: AdvancementCatalogItem[] = [
  { id: 'biome-forest', title: 'Getting Wood & Wisdom', description: 'Explore the Oak Library Village & Education Archives.', accent: '#f5d24c' },
  { id: 'biome-caverns', title: 'Diamonds!', description: 'Descend to Y = -58 in the Deepslate Career Caverns.', accent: '#4aedd9' },
  { id: 'biome-jungle', title: 'Benchmarking', description: 'Enter the Lush Crafting Stronghold & Skill Altar.', accent: '#37eb7a' },
  { id: 'biome-nether', title: 'We Need to Go Deeper', description: 'Visit The Nether Fortress of Shipped Realms.', accent: '#ff6f3c' },
  { id: 'biome-end', title: 'Free The End', description: 'Reach The End Citadel & Tier-4 Emerald Beacon.', accent: '#d07dff' },
  { id: 'first-break', title: 'First Block Mined!', description: 'Mine your first 3D voxel or Relic Block.', accent: '#4aedd9' },
  { id: 'stone-age', title: 'Stone Age Excavator', description: 'Mine 5 blocks across the portfolio world.', accent: '#f5d24c' },
  { id: 'master-crafter', title: 'Master Crafter!', description: 'Synthesize an engineering recipe on the 3×3 Workbench.', accent: '#5ee84b' },
  { id: 'skill-enchanter', title: 'Enchanter!', description: 'Enchant a skill at the Biome 04 Enchanting Table.', accent: '#c084fc' },
  { id: 'command-hacker', title: 'Command Block Wizard', description: 'Run a slash command in the Minecraft Chat Console.', accent: '#5efce8' },
  { id: 'fireworks-show', title: 'Sky Fireworks!', description: 'Launch celebratory Minecraft fireworks rockets.', accent: '#ff7a45' },
  { id: 'architect-place', title: '3D Voxel Architect', description: 'Place a new 3D block in Free-Roam Sandbox mode.', accent: '#7dff6b' },
];

export interface ParticleBurstDetail {
  x: number;
  y: number;
  colors: string[];
  xpText?: string;
  dropText?: string;
}

export interface BiomeBannerState {
  title: string;
  subtitle: string;
  accent: string;
}

export type WeatherMode = 'clear' | 'rain' | 'snow';
export type GameMode = 'survival' | 'creative';
export type TouchActionMode = 'mine' | 'build';
export type ShaderPreset = 'bsl' | 'vibrant' | 'classic';

interface MinecraftGameContextValue {
  activeBiome: string;
  setActiveBiome: (biomeId: string) => void;
  biomeBanner: BiomeBannerState | null;
  hoveredMaterial: McMaterial;
  hoveredLabel: string;
  setHoverInfo: (material: McMaterial, label?: string) => void;
  effectiveTool: ToolType;
  manualTool: ToolType | null;
  setManualTool: React.Dispatch<React.SetStateAction<ToolType | null>>;
  isSwinging: boolean;
  triggerSwing: (continuous?: boolean) => void;
  stopSwing: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  musicEnabled: boolean;
  toggleMusic: () => void;
  freeRoam: boolean;
  setFreeRoam: React.Dispatch<React.SetStateAction<boolean>>;
  dayTime: 'day' | 'sunset' | 'night';
  setDayTime: React.Dispatch<React.SetStateAction<'day' | 'sunset' | 'night'>>;
  cycleDayTime: () => void;
  weather: WeatherMode;
  setWeather: React.Dispatch<React.SetStateAction<WeatherMode>>;
  cycleWeather: () => void;
  gameMode: GameMode;
  setGameMode: React.Dispatch<React.SetStateAction<GameMode>>;
  touchActionMode: TouchActionMode;
  setTouchActionMode: React.Dispatch<React.SetStateAction<TouchActionMode>>;
  shaderPreset: ShaderPreset;
  setShaderPreset: React.Dispatch<React.SetStateAction<ShaderPreset>>;
  cycleShaderPreset: () => void;
  chatOpen: boolean;
  setChatOpen: React.Dispatch<React.SetStateAction<boolean>>;
  resumeOpen: boolean;
  setResumeOpen: React.Dispatch<React.SetStateAction<boolean>>;
  advancementsOpen: boolean;
  setAdvancementsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  brokenIds: Set<string>;
  currentlyBrokenCount: number;
  blocksBrokenCount: number;
  blocksPlacedCount: number;
  registerBlockPlaced: () => void;
  breakBlock: (opts: {
    id?: string;
    material: McMaterial;
    label?: string;
    clientX: number;
    clientY: number;
  }) => void;
  respawnBlock: (id: string) => void;
  respawnAll: () => void;
  respawnNonce: number;
  enchantAllNonce: number;
  triggerEnchantAll: () => void;
  xp: number;
  xpLevel: number;
  xpProgress: number;
  inventory: InventoryItem[];
  inventoryOpen: boolean;
  setInventoryOpen: React.Dispatch<React.SetStateAction<boolean>>;
  currentAdvancement: AdvancementNotification | null;
  unlockedAdvancementIds: Set<string>;
  unlockAdvancement: (id: string, title: string, description: string, accent?: string) => void;
  spawnParticles: (detail: ParticleBurstDetail) => void;
  launchFireworks: (count?: number) => void;
  jumpToBiome: (biomeId: string) => void;
}

const MinecraftGameContext = createContext<MinecraftGameContextValue | null>(null);

export const MinecraftGameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeBiome, setActiveBiomeState] = useState<string>('spawn');
  const [biomeBanner, setBiomeBanner] = useState<BiomeBannerState | null>(null);
  const [hoveredMaterial, setHoveredMaterial] = useState<McMaterial>('grass');
  const [hoveredLabel, setHoveredLabel] = useState<string>('Grass Block');
  const [manualTool, setManualTool] = useState<ToolType | null>(null);
  const [isSwinging, setIsSwinging] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(false);
  const [freeRoam, setFreeRoam] = useState<boolean>(false);
  const [dayTime, setDayTime] = useState<'day' | 'sunset' | 'night'>('day');
  const [weather, setWeather] = useState<WeatherMode>('clear');
  const [gameMode, setGameMode] = useState<GameMode>('survival');
  const [touchActionMode, setTouchActionMode] = useState<TouchActionMode>('mine');
  const [shaderPreset, setShaderPreset] = useState<ShaderPreset>('bsl');

  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [advancementsOpen, setAdvancementsOpen] = useState<boolean>(false);

  const [brokenIds, setBrokenIds] = useState<Set<string>>(() => new Set());
  const [broken3DCount, setBroken3DCount] = useState<number>(0);
  const [blocksBrokenCount, setBlocksBrokenCount] = useState<number>(0);
  const [blocksPlacedCount, setBlocksPlacedCount] = useState<number>(0);
  const [respawnNonce, setRespawnNonce] = useState<number>(0);
  const [enchantAllNonce, setEnchantAllNonce] = useState<number>(0);
  const [xp, setXp] = useState<number>(45);
  const [inventoryMap, setInventoryMap] = useState<Record<string, InventoryItem>>({});
  const [inventoryOpen, setInventoryOpen] = useState<boolean>(false);
  const [currentAdvancement, setCurrentAdvancement] = useState<AdvancementNotification | null>(null);
  const [unlockedAdvancementIds, setUnlockedAdvancementIds] = useState<Set<string>>(() => new Set());

  const unlockedAdvancementsRef = useRef<Set<string>>(new Set());
  const advancementTimerRef = useRef<number | null>(null);
  const biomeBannerTimerRef = useRef<number | null>(null);
  const swingTimeoutRef = useRef<number | null>(null);
  const prevBiomeRef = useRef<string>('spawn');

  const unlockAdvancement = useCallback(
    (id: string, title: string, description: string, accent = '#5ee84b') => {
      if (unlockedAdvancementsRef.current.has(id)) return;
      unlockedAdvancementsRef.current.add(id);
      setUnlockedAdvancementIds(new Set(unlockedAdvancementsRef.current));
      mcAudio.playAdvancement();
      setCurrentAdvancement({ id, title, description, accent });
      if (advancementTimerRef.current) {
        window.clearTimeout(advancementTimerRef.current);
      }
      advancementTimerRef.current = window.setTimeout(() => {
        setCurrentAdvancement(null);
      }, 3800);
    },
    []
  );

  const setActiveBiome = useCallback((biomeId: string) => {
    setActiveBiomeState(biomeId);
    if (biomeId !== prevBiomeRef.current) {
      prevBiomeRef.current = biomeId;
      const b = BIOMES.find((item) => item.id === biomeId);
      if (b) {
        setBiomeBanner({
          title: b.name,
          subtitle: b.subtitle,
          accent: b.accent,
        });
        if (biomeBannerTimerRef.current) window.clearTimeout(biomeBannerTimerRef.current);
        biomeBannerTimerRef.current = window.setTimeout(() => {
          setBiomeBanner(null);
        }, 1900);
      }
    }
  }, []);

  const setHoverInfo = useCallback((material: McMaterial, label?: string) => {
    setHoveredMaterial((prev) => (prev === material ? prev : material));
    const resolved = label || getMaterialSpec(material).label;
    setHoveredLabel((prev) => (prev === resolved ? prev : resolved));
  }, []);

  const triggerSwing = useCallback((continuous = false) => {
    setIsSwinging(true);
    if (swingTimeoutRef.current) {
      window.clearTimeout(swingTimeoutRef.current);
      swingTimeoutRef.current = null;
    }
    if (!continuous) {
      swingTimeoutRef.current = window.setTimeout(() => {
        setIsSwinging(false);
      }, 220);
    }
  }, []);

  const stopSwing = useCallback(() => {
    if (swingTimeoutRef.current) {
      window.clearTimeout(swingTimeoutRef.current);
      swingTimeoutRef.current = null;
    }
    setIsSwinging(false);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      mcAudio.enabled = next;
      if (next) mcAudio.playClick();
      return next;
    });
  }, []);

  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const next = !prev;
      if (next) {
        mcAudio.startMusic();
      } else {
        mcAudio.stopMusic();
      }
      return next;
    });
  }, []);

  const cycleDayTime = useCallback(() => {
    mcAudio.playClick();
    setDayTime((prev) => (prev === 'day' ? 'sunset' : prev === 'sunset' ? 'night' : 'day'));
  }, []);

  const cycleWeather = useCallback(() => {
    mcAudio.playClick();
    setWeather((prev) => (prev === 'clear' ? 'rain' : prev === 'rain' ? 'snow' : 'clear'));
  }, []);

  const cycleShaderPreset = useCallback(() => {
    mcAudio.playClick();
    setShaderPreset((prev) => (prev === 'bsl' ? 'vibrant' : prev === 'vibrant' ? 'classic' : 'bsl'));
  }, []);

  const spawnParticles = useCallback((detail: ParticleBurstDetail) => {
    window.dispatchEvent(new CustomEvent<ParticleBurstDetail>('mc-particles', { detail }));
  }, []);

  const launchFireworks = useCallback(
    (count = 5) => {
      window.dispatchEvent(new CustomEvent<{ count: number }>('mc-fireworks', { detail: { count } }));
      unlockAdvancement(
        'fireworks-show',
        'Sky Fireworks!',
        'Launched celebratory Minecraft rockets across the biome sky!',
        '#ff7a45'
      );
    },
    [unlockAdvancement]
  );

  const registerBlockPlaced = useCallback(() => {
    mcAudio.playPlace();
    setBlocksPlacedCount((n) => n + 1);
    setXp((prev) => prev + 12);
    unlockAdvancement(
      'architect-place',
      '3D Voxel Architect',
      'Placed a custom 3D block inside the Minecraft world!',
      '#7dff6b'
    );
  }, [unlockAdvancement]);

  const breakBlock = useCallback(
    ({
      id,
      material,
      label,
      clientX,
      clientY,
    }: {
      id?: string;
      material: McMaterial;
      label?: string;
      clientX: number;
      clientY: number;
    }) => {
      const spec = getMaterialSpec(material);
      mcAudio.playBreak(spec.soundGroup);
      window.setTimeout(() => mcAudio.playXp(), 70);

      if (id) {
        setBrokenIds((prev) => {
          const next = new Set(prev);
          next.add(id);
          return next;
        });
      } else {
        setBroken3DCount((n) => n + 1);
      }

      setXp((prev) => prev + spec.xpReward);
      setBlocksBrokenCount((prev) => {
        const nextCount = prev + 1;
        if (nextCount === 1) {
          unlockAdvancement(
            'first-break',
            'First Block Mined!',
            `Broke ${label || spec.label} with ${spec.toolLabel}.`,
            '#4aedd9'
          );
        } else if (nextCount === 5) {
          unlockAdvancement(
            'stone-age',
            'Stone Age Excavator',
            'Mined 5 blocks across the portfolio world!',
            '#f5d24c'
          );
        }
        return nextCount;
      });

      const dropKey = `${material}:${label || spec.dropName}`;
      setInventoryMap((prev) => {
        const existing = prev[dropKey];
        return {
          ...prev,
          [dropKey]: {
            key: dropKey,
            name: label || spec.dropName,
            material,
            count: existing ? existing.count + 1 : 1,
          },
        };
      });

      spawnParticles({
        x: clientX,
        y: clientY,
        colors: spec.particleColors,
        xpText: `+${spec.xpReward} XP`,
        dropText: label || spec.dropName,
      });
    },
    [spawnParticles, unlockAdvancement]
  );

  const respawnBlock = useCallback((id: string) => {
    mcAudio.playPlace();
    setBrokenIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const respawnAll = useCallback(() => {
    mcAudio.playPlace();
    setBrokenIds(new Set());
    setBroken3DCount(0);
    setRespawnNonce((n) => n + 1);
  }, []);

  const triggerEnchantAll = useCallback(() => {
    mcAudio.playAdvancement();
    setEnchantAllNonce((n) => n + 1);
    unlockAdvancement(
      'skill-enchanter',
      'Enchanter!',
      'Enchanted every single skill to Lead Mastery V!',
      '#c084fc'
    );
  }, [unlockAdvancement]);

  const jumpToBiome = useCallback((biomeId: string) => {
    mcAudio.playTeleport();
    setFreeRoam(false);
    const el = document.getElementById(`biome-${biomeId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const effectiveTool: ToolType = manualTool ?? getMaterialSpec(hoveredMaterial).tool;
  const xpLevel = Math.min(99, Math.floor(xp / 65) + 1);
  const xpProgress = (xp % 65) / 65;

  const inventory = useMemo(
    () => Object.values(inventoryMap).sort((a, b) => b.count - a.count),
    [inventoryMap]
  );

  const currentlyBrokenCount = brokenIds.size + broken3DCount;

  const value = useMemo<MinecraftGameContextValue>(
    () => ({
      activeBiome,
      setActiveBiome,
      biomeBanner,
      hoveredMaterial,
      hoveredLabel,
      setHoverInfo,
      effectiveTool,
      manualTool,
      setManualTool,
      isSwinging,
      triggerSwing,
      stopSwing,
      soundEnabled,
      toggleSound,
      musicEnabled,
      toggleMusic,
      freeRoam,
      setFreeRoam,
      dayTime,
      setDayTime,
      cycleDayTime,
      weather,
      setWeather,
      cycleWeather,
      gameMode,
      setGameMode,
      touchActionMode,
      setTouchActionMode,
      shaderPreset,
      setShaderPreset,
      cycleShaderPreset,
      chatOpen,
      setChatOpen,
      resumeOpen,
      setResumeOpen,
      advancementsOpen,
      setAdvancementsOpen,
      brokenIds,
      currentlyBrokenCount,
      blocksBrokenCount,
      blocksPlacedCount,
      registerBlockPlaced,
      breakBlock,
      respawnBlock,
      respawnAll,
      respawnNonce,
      enchantAllNonce,
      triggerEnchantAll,
      xp,
      xpLevel,
      xpProgress,
      inventory,
      inventoryOpen,
      setInventoryOpen,
      currentAdvancement,
      unlockedAdvancementIds,
      unlockAdvancement,
      spawnParticles,
      launchFireworks,
      jumpToBiome,
    }),
    [
      activeBiome,
      setActiveBiome,
      biomeBanner,
      hoveredMaterial,
      hoveredLabel,
      setHoverInfo,
      effectiveTool,
      manualTool,
      isSwinging,
      triggerSwing,
      stopSwing,
      soundEnabled,
      toggleSound,
      musicEnabled,
      toggleMusic,
      freeRoam,
      dayTime,
      cycleDayTime,
      weather,
      cycleWeather,
      gameMode,
      touchActionMode,
      shaderPreset,
      cycleShaderPreset,
      chatOpen,
      resumeOpen,
      advancementsOpen,
      brokenIds,
      currentlyBrokenCount,
      blocksBrokenCount,
      blocksPlacedCount,
      registerBlockPlaced,
      breakBlock,
      respawnBlock,
      respawnAll,
      respawnNonce,
      enchantAllNonce,
      triggerEnchantAll,
      xp,
      xpLevel,
      xpProgress,
      inventory,
      inventoryOpen,
      currentAdvancement,
      unlockedAdvancementIds,
      unlockAdvancement,
      spawnParticles,
      launchFireworks,
      jumpToBiome,
    ]
  );

  return <MinecraftGameContext.Provider value={value}>{children}</MinecraftGameContext.Provider>;
};

export function useMinecraftGame() {
  const ctx = useContext(MinecraftGameContext);
  if (!ctx) throw new Error('useMinecraftGame must be used inside MinecraftGameProvider');
  return ctx;
}
