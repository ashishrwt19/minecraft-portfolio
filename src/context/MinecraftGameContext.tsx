import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { getMaterialSpec, type McMaterial, type ToolType } from '../utils/mcMaterials';
import { mcAudio } from '../utils/mcAudio';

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

export interface ParticleBurstDetail {
  x: number;
  y: number;
  colors: string[];
  xpText?: string;
  dropText?: string;
}

interface MinecraftGameContextValue {
  activeBiome: string;
  setActiveBiome: (biomeId: string) => void;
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
  freeRoam: boolean;
  setFreeRoam: React.Dispatch<React.SetStateAction<boolean>>;
  dayTime: 'day' | 'sunset' | 'night';
  cycleDayTime: () => void;
  brokenIds: Set<string>;
  currentlyBrokenCount: number;
  blocksBrokenCount: number;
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
  xp: number;
  xpLevel: number;
  xpProgress: number;
  inventory: InventoryItem[];
  inventoryOpen: boolean;
  setInventoryOpen: React.Dispatch<React.SetStateAction<boolean>>;
  currentAdvancement: AdvancementNotification | null;
  unlockAdvancement: (id: string, title: string, description: string, accent?: string) => void;
  spawnParticles: (detail: ParticleBurstDetail) => void;
  jumpToBiome: (biomeId: string) => void;
}

const MinecraftGameContext = createContext<MinecraftGameContextValue | null>(null);

export const MinecraftGameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeBiome, setActiveBiomeState] = useState<string>('spawn');
  const [hoveredMaterial, setHoveredMaterial] = useState<McMaterial>('grass');
  const [hoveredLabel, setHoveredLabel] = useState<string>('Grass Block');
  const [manualTool, setManualTool] = useState<ToolType | null>(null);
  const [isSwinging, setIsSwinging] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [freeRoam, setFreeRoam] = useState<boolean>(false);
  const [dayTime, setDayTime] = useState<'day' | 'sunset' | 'night'>('day');

  const [brokenIds, setBrokenIds] = useState<Set<string>>(() => new Set());
  const [broken3DCount, setBroken3DCount] = useState<number>(0);
  const [blocksBrokenCount, setBlocksBrokenCount] = useState<number>(0);
  const [respawnNonce, setRespawnNonce] = useState<number>(0);
  const [xp, setXp] = useState<number>(45);
  const [inventoryMap, setInventoryMap] = useState<Record<string, InventoryItem>>({});
  const [inventoryOpen, setInventoryOpen] = useState<boolean>(false);
  const [currentAdvancement, setCurrentAdvancement] = useState<AdvancementNotification | null>(null);

  const unlockedAdvancementsRef = useRef<Set<string>>(new Set());
  const advancementTimerRef = useRef<number | null>(null);
  const swingTimeoutRef = useRef<number | null>(null);

  const unlockAdvancement = useCallback(
    (id: string, title: string, description: string, accent = '#5ee84b') => {
      if (unlockedAdvancementsRef.current.has(id)) return;
      unlockedAdvancementsRef.current.add(id);
      mcAudio.playAdvancement();
      setCurrentAdvancement({ id, title, description, accent });
      if (advancementTimerRef.current) {
        window.clearTimeout(advancementTimerRef.current);
      }
      advancementTimerRef.current = window.setTimeout(() => {
        setCurrentAdvancement(null);
      }, 4000);
    },
    []
  );

  const setActiveBiome = useCallback((biomeId: string) => {
    setActiveBiomeState(biomeId);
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

  const cycleDayTime = useCallback(() => {
    mcAudio.playClick();
    setDayTime((prev) => (prev === 'day' ? 'sunset' : prev === 'sunset' ? 'night' : 'day'));
  }, []);

  const spawnParticles = useCallback((detail: ParticleBurstDetail) => {
    window.dispatchEvent(new CustomEvent<ParticleBurstDetail>('mc-particles', { detail }));
  }, []);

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
        } else if (nextCount === 12) {
          unlockAdvancement(
            'world-breaker',
            'World Demolisher!',
            '12 blocks broken — press R anytime to respawn the world.',
            '#ff6f3c'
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

  const jumpToBiome = useCallback((biomeId: string) => {
    mcAudio.playClick();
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
      freeRoam,
      setFreeRoam,
      dayTime,
      cycleDayTime,
      brokenIds,
      currentlyBrokenCount,
      blocksBrokenCount,
      breakBlock,
      respawnBlock,
      respawnAll,
      respawnNonce,
      xp,
      xpLevel,
      xpProgress,
      inventory,
      inventoryOpen,
      setInventoryOpen,
      currentAdvancement,
      unlockAdvancement,
      spawnParticles,
      jumpToBiome,
    }),
    [
      activeBiome,
      setActiveBiome,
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
      freeRoam,
      dayTime,
      cycleDayTime,
      brokenIds,
      currentlyBrokenCount,
      blocksBrokenCount,
      breakBlock,
      respawnBlock,
      respawnAll,
      respawnNonce,
      xp,
      xpLevel,
      xpProgress,
      inventory,
      inventoryOpen,
      currentAdvancement,
      unlockAdvancement,
      spawnParticles,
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
