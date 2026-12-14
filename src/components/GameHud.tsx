import React, { useEffect } from 'react';
import { Volume2, VolumeX, RotateCcw, Sun, Sunset, Moon, Compass, X, Eye } from 'lucide-react';
import { useMinecraftGame } from '../context/MinecraftGameContext';
import { BIOMES } from '../data/profile';
import {
  BiomeSlotIcon,
  ChestPixelIcon,
  DiamondHoeIcon,
  DiamondPickaxeIcon,
  DiamondShovelIcon,
  HeartIcon,
  HungerIcon,
  ToolIcon,
} from '../utils/mcIcons';
import { getMaterialSpec, type ToolType } from '../utils/mcMaterials';
import { getTextureDataUrl } from '../utils/mcTextures';
import { mcAudio } from '../utils/mcAudio';

export const GameHud: React.FC = () => {
  const {
    activeBiome,
    effectiveTool,
    manualTool,
    setManualTool,
    hoveredLabel,
    isSwinging,
    soundEnabled,
    toggleSound,
    freeRoam,
    setFreeRoam,
    dayTime,
    cycleDayTime,
    currentlyBrokenCount,
    brokenIds,
    respawnAll,
    xpLevel,
    xpProgress,
    inventory,
    inventoryOpen,
    setInventoryOpen,
    currentAdvancement,
    jumpToBiome,
  } = useMinecraftGame();

  const biome = BIOMES.find((b) => b.id === activeBiome) ?? BIOMES[0];

  // Keyboard shortcuts: 1-6 jump biomes, 7-9 tools, E inventory, R respawn, F free roam, Esc close modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key >= '1' && e.key <= '6') {
        const idx = Number(e.key) - 1;
        if (BIOMES[idx]) jumpToBiome(BIOMES[idx].id);
      } else if (e.key === '7') {
        mcAudio.playClick();
        setManualTool((prev) => (prev === 'pickaxe' ? null : 'pickaxe'));
      } else if (e.key === '8') {
        mcAudio.playClick();
        setManualTool((prev) => (prev === 'shovel' ? null : 'shovel'));
      } else if (e.key === '9') {
        mcAudio.playClick();
        setManualTool((prev) => (prev === 'hoe' ? null : 'hoe'));
      } else if (e.key.toLowerCase() === 'e') {
        mcAudio.playClick();
        setInventoryOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'r') {
        respawnAll();
      } else if (e.key.toLowerCase() === 'f') {
        mcAudio.playClick();
        setFreeRoam((prev) => !prev);
      } else if (e.key === 'Escape') {
        setInventoryOpen(false);
        setFreeRoam(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [jumpToBiome, respawnAll, setFreeRoam, setInventoryOpen, setManualTool]);

  const toggleToolSlot = (tool: ToolType) => {
    mcAudio.playClick();
    setManualTool(manualTool === tool ? null : tool);
  };

  const totalItems = inventory.reduce((acc, item) => acc + item.count, 0);

  return (
    <>
      {/* TOP BAR HUD */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-wrap items-start justify-between gap-2 p-3 sm:p-4">
        {/* Top-Left: Minecraft Coordinates & Biome Telemetry */}
        <div
          data-no-break="true"
          className="pointer-events-auto mc-hud-panel flex flex-col gap-1 px-3 py-2"
        >
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 border border-black"
              style={{ backgroundColor: biome.accent }}
            />
            <span className="font-pixel text-[10px] tracking-wider text-white uppercase sm:text-[11px]">
              {biome.name}
            </span>
            <span className="hidden border border-white/15 bg-black/50 px-1.5 py-0.5 font-mc text-xs text-[#9ef590] sm:inline">
              XYZ {biome.coords.x} / {biome.coords.y} / {biome.coords.z}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mc text-xs text-white/75">
            <span>
              Tool:{' '}
              <strong className="text-[#4aedd9] uppercase">
                {manualTool ? `${effectiveTool} (Locked)` : `${effectiveTool} (Auto)`}
              </strong>
            </span>
            <span className="hidden text-white/35 md:inline">|</span>
            <span className="hidden text-white/80 md:inline">Target: {hoveredLabel}</span>
          </div>
        </div>

        {/* Top-Right: Game Controls */}
        <div
          data-no-break="true"
          className="pointer-events-auto flex flex-wrap items-center gap-1.5 sm:gap-2"
        >
          <button
            type="button"
            onClick={() => {
              mcAudio.playClick();
              setFreeRoam((v) => !v);
            }}
            className={`mc-btn flex items-center gap-1.5 px-2.5 py-1.5 font-pixel text-[9px] sm:text-[10px] ${
              freeRoam ? 'mc-btn-emerald' : ''
            }`}
            title="Toggle 3D Free Roam World Explorer (F)"
          >
            {freeRoam ? <Eye className="h-3.5 w-3.5" /> : <Compass className="h-3.5 w-3.5" />}
            <span>{freeRoam ? 'RESUME VIEW (F)' : '3D ROAM (F)'}</span>
          </button>

          <button
            type="button"
            onClick={cycleDayTime}
            className="mc-btn flex items-center gap-1.5 px-2.5 py-1.5 font-pixel text-[9px] sm:text-[10px]"
            title="Cycle Overworld Sky Time"
          >
            {dayTime === 'day' && <Sun className="h-3.5 w-3.5 text-[#ffe156]" />}
            {dayTime === 'sunset' && <Sunset className="h-3.5 w-3.5 text-[#ff8a4c]" />}
            {dayTime === 'night' && <Moon className="h-3.5 w-3.5 text-[#9ebcff]" />}
            <span className="hidden uppercase sm:inline">{dayTime}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              mcAudio.playClick();
              setInventoryOpen((v) => !v);
            }}
            className="mc-btn flex items-center gap-1.5 px-2.5 py-1.5 font-pixel text-[9px] sm:text-[10px]"
            title="Open Loot Inventory Chest (E)"
          >
            <ChestPixelIcon size={16} />
            <span className="hidden sm:inline">LOOT</span>
            <span className="bg-black/60 px-1 text-[#7dff6b]">{totalItems}</span>
          </button>

          <button
            type="button"
            onClick={respawnAll}
            className={`mc-btn flex items-center gap-1.5 px-2.5 py-1.5 font-pixel text-[9px] sm:text-[10px] ${
              currentlyBrokenCount > 0 ? 'mc-btn-gold' : ''
            }`}
            title="Rebuild all broken blocks & components (R)"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>
              REBUILD{currentlyBrokenCount > 0 ? ` (${currentlyBrokenCount})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            className="mc-btn flex items-center justify-center p-1.5"
            title={soundEnabled ? 'Mute Minecraft SFX' : 'Unmute Minecraft SFX'}
            aria-label="Toggle Sound Effects"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[#7dff6b]" />
            ) : (
              <VolumeX className="h-4 w-4 text-white/50" />
            )}
          </button>
        </div>
      </header>

      {/* FREE ROAM BANNER */}
      {freeRoam && (
        <div className="pointer-events-none fixed left-1/2 top-20 z-50 -translate-x-1/2">
          <div className="mc-hud-panel border-[#5ee84b]/70 px-4 py-2 text-center">
            <p className="font-pixel text-[10px] text-[#7dff6b]">
              3D FREE-ROAM EXPLORER ACTIVE
            </p>
            <p className="mt-0.5 font-mc text-sm text-white/90">
              WASD to fly · Space / Shift up &amp; down · Drag to look · Click any 3D block to mine · Press F or Esc to return
            </p>
          </div>
        </div>
      )}

      {/* MINECRAFT ADVANCEMENT TOAST */}
      {currentAdvancement && (
        <div
          className="pointer-events-none fixed right-4 top-20 z-[80] w-[300px] sm:w-[340px]"
          role="status"
          aria-live="polite"
        >
          <div className="mc-advancement-pop flex items-center gap-3 border-2 border-[#555555] bg-[#212121]/95 px-3.5 py-2.5 shadow-[0_6px_0_rgba(0,0,0,0.75)]">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#f5d24c] bg-[#141414]">
              <BiomeSlotIcon biomeId={activeBiome} size={26} />
            </div>
            <div className="min-w-0">
              <div
                className="font-pixel text-[9px] uppercase tracking-wider"
                style={{ color: currentAdvancement.accent || '#f5d24c' }}
              >
                Advancement Made!
              </div>
              <div className="truncate font-pixel text-[10px] text-white">
                {currentAdvancement.title}
              </div>
              <div className="line-clamp-2 font-mc text-xs leading-tight text-white/75">
                {currentAdvancement.description}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FIRST-PERSON HELD TOOL VIEWMODEL (Bottom-Right Corner) */}
      <div
        className="pointer-events-none fixed bottom-20 right-4 z-40 hidden select-none lg:block"
        aria-hidden="true"
      >
        <div
          className={`origin-bottom-right drop-shadow-[4px_6px_0_rgba(0,0,0,0.7)] transition-transform duration-150 ${
            isSwinging ? 'mc-viewmodel-swing' : 'mc-viewmodel-bob'
          }`}
        >
          <ToolIcon tool={effectiveTool} size={88} />
        </div>
      </div>

      {/* BOTTOM MINECRAFT STATUS BARS + 9-SLOT HOTBAR */}
      <nav
        aria-label="Minecraft Biome Hotbar"
        data-no-break="true"
        className="pointer-events-none fixed inset-x-0 bottom-2 z-50 flex flex-col items-center px-2 sm:bottom-3"
      >
        {/* Hearts, XP Level & Hunger Row */}
        <div className="mb-1 flex w-full max-w-[492px] flex-col gap-1 px-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-0.5" title="Engineer Vitality">
              {Array.from({ length: 10 }).map((_, idx) => (
                <HeartIcon key={idx} filled={true} size={13} />
              ))}
            </div>
            <span className="font-pixel text-[11px] text-[#7dff4d] drop-shadow-[1px_2px_0_#000]">
              LVL {xpLevel}
            </span>
            <div className="flex items-center gap-0.5" title="Creative Energy">
              {Array.from({ length: 10 }).map((_, idx) => (
                <HungerIcon key={idx} size={13} />
              ))}
            </div>
          </div>

          {/* Classic Green Minecraft XP Bar */}
          <div className="h-[7px] w-full overflow-hidden border border-black bg-[#171c15] shadow-[0_2px_0_rgba(0,0,0,0.7)]">
            <div
              className="h-full bg-gradient-to-r from-[#45c924] via-[#7dff4d] to-[#a8ff75] transition-all duration-300"
              style={{ width: `${Math.max(6, Math.round(xpProgress * 100))}%` }}
            />
          </div>
        </div>

        {/* 9-Slot Minecraft Hotbar */}
        <div className="pointer-events-auto flex items-center gap-0.5 border-[3px] border-[#1f1f24] bg-[#2a2a30]/92 p-1 shadow-[0_6px_0_rgba(0,0,0,0.85)] backdrop-blur-sm">
          {/* Slots 1–6: The 6 Minecraft Biomes */}
          {BIOMES.map((b) => {
            const isActive = activeBiome === b.id && !freeRoam;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => jumpToBiome(b.id)}
                title={`${b.slot}: ${b.name} — ${b.sectionTitle}`}
                className={`group relative flex h-10 w-10 flex-col items-center justify-center border-2 transition-transform sm:h-12 sm:w-12 ${
                  isActive
                    ? 'scale-105 border-white bg-[#5e5e68] shadow-[inset_0_0_0_2px_#141418,0_0_12px_rgba(255,255,255,0.4)]'
                    : 'border-[#4a4a52] bg-[#3a3a42]/90 hover:border-white/70 hover:bg-[#4e4e58]'
                }`}
              >
                <span className="absolute left-1 top-0.5 font-pixel text-[7px] text-white/65">
                  {b.slot}
                </span>
                <BiomeSlotIcon biomeId={b.id} size={24} />
                <span className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap border-2 border-[#2a174a] bg-[#12091f]/95 px-2 py-0.5 font-pixel text-[9px] text-white shadow-md group-hover:block">
                  {b.sectionTitle}
                </span>
              </button>
            );
          })}

          <div className="mx-0.5 h-8 w-[2px] bg-white/15" />

          {/* Slots 7–9: Pickaxe, Shovel, Hoe (Auto-Switch or Click to Lock) */}
          {(
            [
              { slot: 7, tool: 'pickaxe' as ToolType, label: 'Pickaxe (Stone/Ores)', Icon: DiamondPickaxeIcon },
              { slot: 8, tool: 'shovel' as ToolType, label: 'Shovel (Grass/Dirt/Sand)', Icon: DiamondShovelIcon },
              { slot: 9, tool: 'hoe' as ToolType, label: 'Hoe (Leaves/Moss/Crops)', Icon: DiamondHoeIcon },
            ]
          ).map(({ slot, tool, label, Icon }) => {
            const isActiveTool = effectiveTool === tool;
            const isLocked = manualTool === tool;
            return (
              <button
                key={tool}
                type="button"
                onClick={() => toggleToolSlot(tool)}
                title={`${slot}: ${label} — ${isLocked ? 'Click to return to Auto-Switch' : 'Click to Lock Tool'}`}
                className={`group relative flex h-10 w-10 items-center justify-center border-2 transition-transform sm:h-12 sm:w-12 ${
                  isLocked
                    ? 'scale-105 border-[#f5d24c] bg-[#594b21]'
                    : isActiveTool
                    ? 'border-[#4aedd9] bg-[#2a4a4e]'
                    : 'border-[#4a4a52] bg-[#3a3a42]/80 hover:border-white/70'
                }`}
              >
                <span className="absolute left-1 top-0.5 font-pixel text-[7px] text-white/65">
                  {slot}
                </span>
                {isLocked && (
                  <span className="absolute bottom-0.5 right-0.5 font-pixel text-[6px] text-[#f5d24c]">
                    L
                  </span>
                )}
                <Icon size={24} />
                <span className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap border-2 border-[#2a174a] bg-[#12091f]/95 px-2 py-0.5 font-pixel text-[9px] text-[#4aedd9] shadow-md group-hover:block">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* INVENTORY CHEST MODAL */}
      {inventoryOpen && (
        <div
          data-no-break="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setInventoryOpen(false)}
        >
          <div
            className="w-full max-w-xl border-4 border-[#1b1b20] bg-[#c6c6c6] p-4 text-[#262626] shadow-[inset_3px_3px_0_#ffffff,inset_-3px_-3px_0_#555555,0_14px_0_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b-2 border-[#7a7a7a] pb-2">
              <div className="flex items-center gap-2">
                <ChestPixelIcon size={22} />
                <h2 className="font-pixel text-xs uppercase text-[#262626]">
                  Mined Block Inventory ({totalItems} Drops)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInventoryOpen(false)}
                className="flex h-7 w-7 items-center justify-center border-2 border-[#3a3a3a] bg-[#8b8b8b] text-white hover:bg-[#a33d3d]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {inventory.length === 0 ? (
              <div className="border-2 border-[#555555] bg-[#8b8b8b] p-6 text-center text-white">
                <p className="font-pixel text-[10px]">YOUR CHEST IS EMPTY!</p>
                <p className="mt-2 font-mc text-base text-white/90">
                  Click, hold, or Shift+Click any block, card, skill tile, or 3D terrain block to mine and collect drops here.
                </p>
              </div>
            ) : (
              <div className="grid max-h-[50vh] grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4">
                {inventory.map((item) => {
                  const spec = getMaterialSpec(item.material);
                  const tex = getTextureDataUrl(spec.textureKey);
                  return (
                    <div
                      key={item.key}
                      className="relative flex flex-col items-center border-2 border-t-[#373737] border-l-[#373737] border-r-white border-b-white bg-[#8b8b8b] p-2 text-center"
                    >
                      <div
                        className="h-10 w-10 border-2 border-black/50"
                        style={{
                          backgroundImage: `url(${tex})`,
                          backgroundSize: 'cover',
                          imageRendering: 'pixelated',
                        }}
                      />
                      <span className="mt-1.5 line-clamp-2 font-mc text-xs leading-tight text-white drop-shadow-[1px_1px_0_#000]">
                        {item.name}
                      </span>
                      <span className="absolute right-1.5 top-1 font-pixel text-[10px] text-[#fff263] drop-shadow-[1px_1px_0_#000]">
                        {item.count}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#7a7a7a] pt-3">
              <span className="font-mc text-sm text-[#383838]">
                XP Level: <strong>{xpLevel}</strong> · Broken UI Blocks:{' '}
                <strong>{brokenIds.size}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  respawnAll();
                  setInventoryOpen(false);
                }}
                className="mc-btn mc-btn-emerald px-3 py-1.5 font-pixel text-[10px]"
              >
                RESPAWN ALL BLOCKS (R)
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
