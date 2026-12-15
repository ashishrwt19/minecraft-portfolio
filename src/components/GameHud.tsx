import React, { useEffect, useState } from 'react';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Sun,
  Sunset,
  Moon,
  Compass,
  X,
  Eye,
  CloudRain,
  Snowflake,
  CloudSun,
  Music,
  Terminal,
  BookOpen,
  Trophy,
  Menu,
  Sparkles,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Pickaxe,
  Box,
} from 'lucide-react';
import { ADVANCEMENT_CATALOG, useMinecraftGame } from '../context/MinecraftGameContext';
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

function dispatchDpad(code: string, pressed: boolean) {
  window.dispatchEvent(new CustomEvent('mc-dpad', { detail: { code, pressed } }));
}

export const GameHud: React.FC = () => {
  const {
    activeBiome,
    biomeBanner,
    effectiveTool,
    manualTool,
    setManualTool,
    hoveredLabel,
    isSwinging,
    soundEnabled,
    toggleSound,
    musicEnabled,
    toggleMusic,
    freeRoam,
    setFreeRoam,
    dayTime,
    cycleDayTime,
    weather,
    cycleWeather,
    shaderPreset,
    cycleShaderPreset,
    gameMode,
    touchActionMode,
    setTouchActionMode,
    chatOpen,
    setChatOpen,
    setResumeOpen,
    setAdvancementsOpen,
    currentlyBrokenCount,
    brokenIds,
    respawnAll,
    xpLevel,
    xpProgress,
    inventory,
    inventoryOpen,
    setInventoryOpen,
    currentAdvancement,
    unlockedAdvancementIds,
    launchFireworks,
    jumpToBiome,
  } = useMinecraftGame();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const biome = BIOMES.find((b) => b.id === activeBiome) ?? BIOMES[0];
  const unlockedCount = ADVANCEMENT_CATALOG.filter((a) => unlockedAdvancementIds.has(a.id)).length;
  const totalItems = inventory.reduce((acc, item) => acc + item.count, 0);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        if (e.key === 'Escape') setChatOpen(false);
        return;
      }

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
      } else if (e.key === '/' || e.key.toLowerCase() === 't') {
        e.preventDefault();
        mcAudio.playClick();
        setChatOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'e') {
        mcAudio.playClick();
        setInventoryOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'l') {
        mcAudio.playClick();
        setAdvancementsOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'm') {
        toggleMusic();
      } else if (e.key.toLowerCase() === 'r') {
        respawnAll();
      } else if (e.key.toLowerCase() === 'f') {
        mcAudio.playClick();
        setFreeRoam((prev) => !prev);
      } else if (e.key === 'Escape') {
        setInventoryOpen(false);
        setChatOpen(false);
        setResumeOpen(false);
        setAdvancementsOpen(false);
        setMobileMenuOpen(false);
        setFreeRoam(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    jumpToBiome,
    respawnAll,
    setAdvancementsOpen,
    setChatOpen,
    setFreeRoam,
    setInventoryOpen,
    setManualTool,
    setResumeOpen,
    toggleMusic,
  ]);

  const toggleToolSlot = (tool: ToolType) => {
    mcAudio.playClick();
    setManualTool(manualTool === tool ? null : tool);
  };

  const cycleMobileTool = () => {
    mcAudio.playClick();
    const order: Array<ToolType | null> = ['pickaxe', 'shovel', 'hoe', null];
    const nextIdx = (order.indexOf(manualTool) + 1) % order.length;
    setManualTool(order[nextIdx]);
  };

  const dpadHandlers = (code: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dispatchDpad(code, true);
    },
    onPointerUp: (e: React.PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dispatchDpad(code, false);
    },
    onPointerLeave: () => dispatchDpad(code, false),
    onPointerCancel: () => dispatchDpad(code, false),
  });

  return (
    <>
      {/* TOP BAR HUD */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between gap-1.5 p-2 sm:gap-2 sm:p-3.5">
        {/* Top-Left: Biome Telemetry (Ultra-clean single-line on phones, rich telemetry on desktop) */}
        <div
          data-no-break="true"
          className="pointer-events-auto mc-hud-panel flex min-w-0 max-w-[138px] flex-col gap-0.5 px-2 py-1.5 sm:max-w-none sm:px-3"
        >
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 border border-black"
              style={{ backgroundColor: biome.accent }}
            />
            <span className="truncate font-pixel text-[8px] tracking-wider text-white uppercase sm:text-[10px]">
              {biome.name}
            </span>
            <span className="hidden border border-white/15 bg-black/50 px-1.5 py-0.5 font-mc text-xs text-[#9ef590] md:inline">
              XYZ {biome.coords.x} / {biome.coords.y} / {biome.coords.z}
            </span>
            {gameMode === 'creative' && (
              <span className="hidden border border-[#f5d24c] bg-[#3d2e0b] px-1.5 py-0.5 font-pixel text-[7px] text-[#ffe875] sm:inline">
                CREATIVE
              </span>
            )}
          </div>
          <div className="hidden flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mc text-xs text-white/75 sm:flex">
            <span>
              Tool:{' '}
              <strong className="text-[#4aedd9] uppercase">
                {manualTool ? `${effectiveTool} ★` : `${effectiveTool}`}
              </strong>
            </span>
            <span className="hidden text-white/35 lg:inline">|</span>
            <span className="hidden text-white/80 lg:inline">Target: {hoveredLabel}</span>
          </div>
        </div>

        {/* MOBILE / TABLET COMPACT TOP-RIGHT BAR (< lg) — Bedrock Pocket Edition style */}
        <div
          data-no-break="true"
          className="pointer-events-auto flex shrink-0 items-center gap-1 lg:hidden"
        >
          {freeRoam ? (
            <button
              type="button"
              onClick={() => {
                mcAudio.playClick();
                setFreeRoam(false);
              }}
              className="mc-btn mc-btn-emerald flex items-center gap-1 whitespace-nowrap px-2 py-1.5 font-pixel text-[8px]"
            >
              <Eye className="h-3.5 w-3.5 shrink-0" />
              <span>EXIT 3D</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                mcAudio.playClick();
                setResumeOpen(true);
              }}
              className="mc-btn mc-btn-emerald flex items-center gap-1 whitespace-nowrap px-2 py-1.5 font-pixel text-[8px]"
              title="Open Full Resume"
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span>RESUME</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              mcAudio.playClick();
              setChatOpen((v) => !v);
            }}
            className={`mc-btn flex shrink-0 items-center justify-center p-1.5 ${
              chatOpen ? 'mc-btn-emerald' : ''
            }`}
            aria-label="Open Slash Commands Chat"
          >
            <Terminal className="h-3.5 w-3.5 text-[#7dff6b]" />
          </button>

          <button
            type="button"
            onClick={() => {
              mcAudio.playClick();
              setMobileMenuOpen(true);
            }}
            className="mc-btn flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-1.5 font-pixel text-[8px]"
            aria-label="Open Game Menu"
          >
            <Menu className="h-3.5 w-3.5 shrink-0" />
            <span>MENU</span>
          </button>
        </div>

        {/* DESKTOP FULL TOP-RIGHT TOOLBAR (lg+) */}
        <div
          data-no-break="true"
          className="pointer-events-auto hidden flex-wrap items-center gap-1.5 lg:flex"
        >
          <button
            type="button"
            onClick={() => {
              mcAudio.playClick();
              setResumeOpen(true);
            }}
            className="mc-btn mc-btn-emerald flex items-center gap-1.5 px-2.5 py-1.5 font-pixel text-[9px]"
            title="Open Full Printable Written-Book Resume"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>RESUME</span>
          </button>

          <button
            type="button"
            onClick={() => {
              mcAudio.playClick();
              setFreeRoam((v) => !v);
            }}
            className={`mc-btn flex items-center gap-1.5 px-2.5 py-1.5 font-pixel text-[9px] ${
              freeRoam ? 'mc-btn-emerald' : ''
            }`}
            title="Toggle 3D Free Roam Explorer (F)"
          >
            {freeRoam ? <Eye className="h-3.5 w-3.5" /> : <Compass className="h-3.5 w-3.5" />}
            <span>{freeRoam ? 'EXIT ROAM' : '3D ROAM'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              mcAudio.playClick();
              setChatOpen((v) => !v);
            }}
            className={`mc-btn flex items-center gap-1 px-2 py-1.5 font-pixel text-[9px] ${
              chatOpen ? 'mc-btn-emerald' : ''
            }`}
            title="Open Minecraft Slash Commands & Chat (/)"
          >
            <Terminal className="h-3.5 w-3.5 text-[#7dff6b]" />
            <span>/CMD</span>
          </button>

          <button
            type="button"
            onClick={() => {
              mcAudio.playClick();
              setAdvancementsOpen(true);
            }}
            className="mc-btn flex items-center gap-1 px-2 py-1.5 font-pixel text-[9px]"
            title="View World Advancements & Trophies (L)"
          >
            <Trophy className="h-3.5 w-3.5 text-[#f5d24c]" />
            <span>
              {unlockedCount}/{ADVANCEMENT_CATALOG.length}
            </span>
          </button>

          <button
            type="button"
            onClick={cycleShaderPreset}
            className="mc-btn flex items-center gap-1 px-2 py-1.5 font-pixel text-[8px]"
            title={`Shader Pack: ${shaderPreset.toUpperCase()} (Click to cycle BSL / Vibrant / Classic)`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#ffe875]" />
            <span className="uppercase">{shaderPreset}</span>
          </button>

          <button
            type="button"
            onClick={cycleDayTime}
            className="mc-btn flex items-center justify-center p-1.5"
            title={`Sky Time: ${dayTime.toUpperCase()} (Click to cycle)`}
            aria-label="Cycle Sky Time"
          >
            {dayTime === 'day' && <Sun className="h-3.5 w-3.5 text-[#ffe156]" />}
            {dayTime === 'sunset' && <Sunset className="h-3.5 w-3.5 text-[#ff8a4c]" />}
            {dayTime === 'night' && <Moon className="h-3.5 w-3.5 text-[#9ebcff]" />}
          </button>

          <button
            type="button"
            onClick={cycleWeather}
            className="mc-btn flex items-center justify-center p-1.5"
            title={`Weather: ${weather.toUpperCase()} (Click to cycle Clear/Rain/Snow)`}
            aria-label="Cycle Weather"
          >
            {weather === 'clear' && <CloudSun className="h-3.5 w-3.5 text-white/80" />}
            {weather === 'rain' && <CloudRain className="h-3.5 w-3.5 text-[#6ec8ff]" />}
            {weather === 'snow' && <Snowflake className="h-3.5 w-3.5 text-[#e0f4ff]" />}
          </button>

          <button
            type="button"
            onClick={toggleMusic}
            className={`mc-btn flex items-center justify-center p-1.5 ${
              musicEnabled ? 'mc-btn-emerald' : ''
            }`}
            title={musicEnabled ? 'Stop Ambient Minecraft Piano (M)' : 'Play Ambient Minecraft Piano (M)'}
            aria-label="Toggle Ambient Music"
          >
            <Music className={`h-3.5 w-3.5 ${musicEnabled ? 'text-white' : 'text-white/60'}`} />
          </button>

          <button
            type="button"
            onClick={() => {
              mcAudio.playClick();
              setInventoryOpen((v) => !v);
            }}
            className="mc-btn flex items-center gap-1 px-2 py-1.5 font-pixel text-[9px]"
            title="Open Loot Inventory Chest (E)"
          >
            <ChestPixelIcon size={15} />
            <span className="bg-black/60 px-1 text-[#7dff6b]">{totalItems}</span>
          </button>

          <button
            type="button"
            onClick={respawnAll}
            className={`mc-btn flex items-center gap-1 px-2 py-1.5 font-pixel text-[9px] ${
              currentlyBrokenCount > 0 ? 'mc-btn-gold' : ''
            }`}
            title="Rebuild all broken blocks & reset world (R)"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {currentlyBrokenCount > 0 && <span>{currentlyBrokenCount}</span>}
          </button>

          <button
            type="button"
            onClick={toggleSound}
            className="mc-btn flex items-center justify-center p-1.5"
            title={soundEnabled ? 'Mute Minecraft SFX' : 'Unmute Minecraft SFX'}
            aria-label="Toggle Sound Effects"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#7dff6b]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-white/50" />
            )}
          </button>
        </div>
      </header>

      {/* THE END BOSS BAR (Responsive on both Mobile & Desktop!) */}
      {activeBiome === 'end' && !freeRoam && (
        <div
          className="pointer-events-none fixed left-1/2 top-14 z-40 flex w-[calc(100vw-24px)] max-w-[360px] -translate-x-1/2 flex-col items-center border-2 border-[#a838e8]/65 bg-[#11081c]/90 px-3 py-1.5 shadow-[0_6px_0_rgba(0,0,0,0.75)] backdrop-blur-xs sm:top-16 sm:px-3.5"
          aria-hidden="true"
        >
          <span className="truncate font-pixel text-[8px] tracking-widest text-[#f2c4ff] drop-shadow-[2px_2px_0_#000] sm:text-[9px]">
            ENDER DRAGON · THE END CITADEL
          </span>
          <div className="mt-1 h-2 w-full border-2 border-black bg-[#261133] p-[1px] sm:h-2.5">
            <div className="h-full w-full bg-gradient-to-r from-[#a838e8] via-[#d966ff] to-[#a838e8]" />
          </div>
        </div>
      )}

      {/* CINEMATIC MINECRAFT /TITLE BIOME ENTRY BANNER (Desktop/Tablet only so mobile headers stay spotless) */}
      {biomeBanner && !freeRoam && (
        <div
          className="pointer-events-none fixed left-1/2 top-24 z-[75] hidden w-[92vw] max-w-md -translate-x-1/2 text-center sm:top-28 sm:block"
          aria-hidden="true"
        >
          <div className="mc-biome-title-fade px-4 py-2">
            <div
              className="font-pixel text-sm tracking-widest uppercase drop-shadow-[3px_3px_0_#000] sm:text-xl"
              style={{ color: biomeBanner.accent }}
            >
              {biomeBanner.title}
            </div>
            <div className="mt-1 font-mc text-base text-white drop-shadow-[2px_2px_0_#000] sm:text-lg">
              {biomeBanner.subtitle}
            </div>
          </div>
        </div>
      )}

      {/* FREE ROAM BANNER + MINECRAFT POCKET EDITION TOUCH CONTROLS */}
      {freeRoam && (
        <>
          <div className="pointer-events-none fixed left-1/2 top-16 z-50 w-[92vw] max-w-xl -translate-x-1/2 sm:top-20">
            <div className="mc-hud-panel border-[#5ee84b]/70 px-3.5 py-2 text-center">
              <p className="font-pixel text-[9px] text-[#7dff6b] sm:text-[10px]">
                3D SANDBOX FREE-ROAM ACTIVE
              </p>
              <p className="mt-0.5 hidden font-mc text-sm text-white/90 lg:block">
                WASD fly · Space/Shift up &amp; down · Drag look · Left-Click Mine · Right-Click Place Block · Esc to exit
              </p>
              <p className="mt-0.5 font-mc text-sm text-white/90 lg:hidden">
                Use D-Pad to move · Drag sky to look · Tap 3D blocks to {touchActionMode.toUpperCase()}!
              </p>
            </div>
          </div>

          {/* Pocket Edition Virtual D-Pad (Bottom-Left on Mobile/Tablet) */}
          <div
            data-no-break="true"
            className="fixed bottom-24 left-3 z-[60] flex items-end gap-2 select-none lg:hidden"
          >
            <div className="grid grid-cols-3 gap-1">
              <div />
              <button
                type="button"
                aria-label="Move Forward"
                {...dpadHandlers('KeyW')}
                className="flex h-11 w-11 items-center justify-center border-2 border-white/35 bg-black/55 text-white active:bg-[#5ee84b]/60"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
              <div />
              <button
                type="button"
                aria-label="Strafe Left"
                {...dpadHandlers('KeyA')}
                className="flex h-11 w-11 items-center justify-center border-2 border-white/35 bg-black/55 text-white active:bg-[#5ee84b]/60"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Move Backward"
                {...dpadHandlers('KeyS')}
                className="flex h-11 w-11 items-center justify-center border-2 border-white/35 bg-black/55 text-white active:bg-[#5ee84b]/60"
              >
                <ArrowDown className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Strafe Right"
                {...dpadHandlers('KeyD')}
                className="flex h-11 w-11 items-center justify-center border-2 border-white/35 bg-black/55 text-white active:bg-[#5ee84b]/60"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>

            {/* Fly Up / Down Stack */}
            <div className="flex flex-col gap-1">
              <button
                type="button"
                aria-label="Fly Up"
                {...dpadHandlers('Space')}
                className="flex h-11 w-11 items-center justify-center border-2 border-white/35 bg-black/55 font-pixel text-[8px] text-[#7dff6b] active:bg-[#5ee84b]/60"
              >
                UP
              </button>
              <button
                type="button"
                aria-label="Fly Down"
                {...dpadHandlers('ShiftLeft')}
                className="flex h-11 w-11 items-center justify-center border-2 border-white/35 bg-black/55 font-pixel text-[8px] text-white/85 active:bg-[#5ee84b]/60"
              >
                DN
              </button>
            </div>
          </div>

          {/* Pocket Edition Mine / Build Mode Toggle (Bottom-Right on Mobile/Tablet) */}
          <div
            data-no-break="true"
            className="fixed bottom-24 right-3 z-[60] flex flex-col gap-1.5 select-none lg:hidden"
          >
            <button
              type="button"
              onClick={() => {
                mcAudio.playClick();
                setTouchActionMode('mine');
              }}
              className={`mc-btn flex items-center gap-1.5 px-3 py-2.5 font-pixel text-[8px] ${
                touchActionMode === 'mine' ? 'mc-btn-nether' : ''
              }`}
            >
              <Pickaxe className="h-3.5 w-3.5" />
              <span>MINE</span>
            </button>
            <button
              type="button"
              onClick={() => {
                mcAudio.playClick();
                setTouchActionMode('build');
              }}
              className={`mc-btn flex items-center gap-1.5 px-3 py-2.5 font-pixel text-[8px] ${
                touchActionMode === 'build' ? 'mc-btn-emerald' : ''
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>BUILD</span>
            </button>
          </div>
        </>
      )}

      {/* MINECRAFT ADVANCEMENT TOAST */}
      {currentAdvancement && (
        <div
          className="pointer-events-none fixed right-3 top-16 z-[80] w-[calc(100vw-24px)] max-w-[330px] sm:right-4 sm:top-20"
          role="status"
          aria-live="polite"
        >
          <div className="mc-advancement-pop flex items-center gap-3 border-2 border-[#555555] bg-[#212121]/95 px-3 py-2 shadow-[0_6px_0_rgba(0,0,0,0.75)] sm:px-3.5 sm:py-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-[#f5d24c] bg-[#141414] sm:h-10 sm:w-10">
              <BiomeSlotIcon biomeId={activeBiome} size={24} />
            </div>
            <div className="min-w-0">
              <div
                className="font-pixel text-[8px] uppercase tracking-wider sm:text-[9px]"
                style={{ color: currentAdvancement.accent || '#f5d24c' }}
              >
                Advancement Made!
              </div>
              <div className="truncate font-pixel text-[9px] text-white sm:text-[10px]">
                {currentAdvancement.title}
              </div>
              <div className="line-clamp-2 font-mc text-xs leading-tight text-white/75">
                {currentAdvancement.description}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FIRST-PERSON HELD TOOL VIEWMODEL (Desktop bottom-right; flashes on mobile when swinging!) */}
      <div
        className={`pointer-events-none fixed bottom-20 right-3 z-40 select-none transition-opacity duration-150 lg:right-4 lg:opacity-100 ${
          isSwinging ? 'opacity-100' : 'opacity-0 lg:opacity-100'
        }`}
        aria-hidden="true"
      >
        <div
          className={`origin-bottom-right drop-shadow-[4px_6px_0_rgba(0,0,0,0.7)] transition-transform duration-150 ${
            isSwinging ? 'mc-viewmodel-swing' : 'mc-viewmodel-bob'
          }`}
        >
          <ToolIcon tool={effectiveTool} size={76} />
        </div>
      </div>

      {/* BOTTOM MINECRAFT STATUS BARS + RESPONSIVE HOTBAR */}
      <nav
        aria-label="Minecraft Biome Hotbar"
        data-no-break="true"
        className="pointer-events-none fixed inset-x-0 bottom-2 z-50 flex flex-col items-center px-2 pb-[env(safe-area-inset-bottom)] sm:bottom-3"
      >
        {/* Hearts, XP Level & Hunger Row */}
        <div className="mb-1 flex w-full max-w-[332px] flex-col gap-1 px-1 sm:max-w-[492px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-0.5" title="Engineer Vitality">
              {Array.from({ length: 10 }).map((_, idx) => (
                <span key={idx} className={idx >= 5 ? 'hidden sm:inline-block' : 'inline-block'}>
                  <HeartIcon filled={true} size={13} />
                </span>
              ))}
            </div>
            <span className="font-pixel text-[10px] text-[#7dff4d] drop-shadow-[1px_2px_0_#000] sm:text-[11px]">
              LVL {xpLevel}
            </span>
            <div className="flex items-center gap-0.5" title="Creative Energy">
              {Array.from({ length: 10 }).map((_, idx) => (
                <span key={idx} className={idx >= 5 ? 'hidden sm:inline-block' : 'inline-block'}>
                  <HungerIcon size={13} />
                </span>
              ))}
            </div>
          </div>

          {/* Classic Green Minecraft XP Bar */}
          <div className="h-[6px] w-full overflow-hidden border border-black bg-[#171c15] shadow-[0_2px_0_rgba(0,0,0,0.7)] sm:h-[7px]">
            <div
              className="h-full bg-gradient-to-r from-[#45c924] via-[#7dff4d] to-[#a8ff75] transition-all duration-300"
              style={{ width: `${Math.max(6, Math.round(xpProgress * 100))}%` }}
            />
          </div>
        </div>

        {/* Hotbar: 6 Biomes + 1 Cycle Tool on Phones (< sm), Full 9-Slot Hotbar on sm+ */}
        <div className="pointer-events-auto flex items-center gap-0.5 border-[3px] border-[#1f1f24] bg-[#2a2a30]/92 p-1 shadow-[0_6px_0_rgba(0,0,0,0.85)] backdrop-blur-sm">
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
                <span className="absolute left-0.5 top-0.5 font-pixel text-[6px] text-white/65 sm:left-1 sm:text-[7px]">
                  {b.slot}
                </span>
                <BiomeSlotIcon biomeId={b.id} size={22} />
                <span className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap border-2 border-[#2a174a] bg-[#12091f]/95 px-2 py-0.5 font-pixel text-[9px] text-white shadow-md sm:group-hover:block">
                  {b.sectionTitle}
                </span>
              </button>
            );
          })}

          <div className="mx-0.5 h-7 w-[2px] bg-white/15 sm:h-8" />

          {/* Mobile Single Dynamic Tool Cycle Slot (< sm) */}
          <button
            type="button"
            onClick={cycleMobileTool}
            title="Tap to cycle active tool (Auto / Pickaxe / Shovel / Hoe)"
            className={`relative flex h-10 w-10 items-center justify-center border-2 sm:hidden ${
              manualTool
                ? 'border-[#f5d24c] bg-[#594b21]'
                : 'border-[#4aedd9] bg-[#2a4a4e]'
            }`}
          >
            <ToolIcon tool={effectiveTool} size={22} />
            {manualTool && (
              <span className="absolute bottom-0.5 right-0.5 font-pixel text-[6px] text-[#f5d24c]">
                L
              </span>
            )}
          </button>

          {/* Desktop 3 Dedicated Tool Slots (sm+) */}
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
                className={`group relative hidden h-12 w-12 items-center justify-center border-2 transition-transform sm:flex ${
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

      {/* MINECRAFT BEDROCK MOBILE GAME MENU DRAWER */}
      {mobileMenuOpen && (
        <div
          data-no-break="true"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/78 p-4 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full max-w-sm border-4 border-[#1b1b20] bg-[#c6c6c6] p-4 text-[#262626] shadow-[inset_3px_3px_0_#ffffff,inset_-3px_-3px_0_#555555,0_14px_0_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b-2 border-[#7a7a7a] pb-2">
              <span className="font-pixel text-[10px] uppercase text-[#212121]">
                GAME MENU · BEDROCK PE
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-7 w-7 items-center justify-center border-2 border-[#3a3a3a] bg-[#8b8b8b] text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  mcAudio.playClick();
                  setMobileMenuOpen(false);
                  setFreeRoam((v) => !v);
                }}
                className="mc-btn mc-btn-emerald flex items-center justify-center gap-2 py-2.5 font-pixel text-[9px]"
              >
                <Compass className="h-4 w-4" />
                <span>{freeRoam ? 'EXIT 3D FREE ROAM' : '3D TOUCH SANDBOX (D-PAD)'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  mcAudio.playClick();
                  setMobileMenuOpen(false);
                  setResumeOpen(true);
                }}
                className="mc-btn flex items-center justify-center gap-2 py-2.5 font-pixel text-[9px]"
              >
                <BookOpen className="h-4 w-4 text-[#ffe875]" />
                <span>FULL WRITTEN-BOOK RESUME</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={cycleDayTime}
                  className="mc-btn flex items-center justify-center gap-1.5 py-2.5 font-pixel text-[8px]"
                >
                  {dayTime === 'day' && <Sun className="h-3.5 w-3.5 text-[#ffe156]" />}
                  {dayTime === 'sunset' && <Sunset className="h-3.5 w-3.5 text-[#ff8a4c]" />}
                  {dayTime === 'night' && <Moon className="h-3.5 w-3.5 text-[#9ebcff]" />}
                  <span>SKY: {dayTime.toUpperCase()}</span>
                </button>

                <button
                  type="button"
                  onClick={cycleWeather}
                  className="mc-btn flex items-center justify-center gap-1.5 py-2.5 font-pixel text-[8px]"
                >
                  {weather === 'clear' && <CloudSun className="h-3.5 w-3.5" />}
                  {weather === 'rain' && <CloudRain className="h-3.5 w-3.5 text-[#6ec8ff]" />}
                  {weather === 'snow' && <Snowflake className="h-3.5 w-3.5 text-[#e0f4ff]" />}
                  <span>{weather.toUpperCase()}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleMusic}
                  className={`mc-btn flex items-center justify-center gap-1.5 py-2.5 font-pixel text-[8px] ${
                    musicEnabled ? 'mc-btn-emerald' : ''
                  }`}
                >
                  <Music className="h-3.5 w-3.5" />
                  <span>MUSIC: {musicEnabled ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={cycleShaderPreset}
                  className="mc-btn flex items-center justify-center gap-1.5 py-2.5 font-pixel text-[8px]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#ffe875]" />
                  <span>SHADER: {shaderPreset.toUpperCase()}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleSound}
                  className="mc-btn flex items-center justify-center gap-1.5 py-2.5 font-pixel text-[8px]"
                >
                  {soundEnabled ? (
                    <Volume2 className="h-3.5 w-3.5 text-[#7dff6b]" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5 text-white/60" />
                  )}
                  <span>SFX: {soundEnabled ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    mcAudio.playClick();
                    setMobileMenuOpen(false);
                    setAdvancementsOpen(true);
                  }}
                  className="mc-btn flex items-center justify-center gap-1.5 py-2.5 font-pixel text-[8px]"
                >
                  <Trophy className="h-3.5 w-3.5 text-[#f5d24c]" />
                  <span>
                    TROPHIES ({unlockedCount}/{ADVANCEMENT_CATALOG.length})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    mcAudio.playClick();
                    setMobileMenuOpen(false);
                    setInventoryOpen(true);
                  }}
                  className="mc-btn flex items-center justify-center gap-1.5 py-2.5 font-pixel text-[8px]"
                >
                  <ChestPixelIcon size={14} />
                  <span>LOOT ({totalItems})</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    launchFireworks(6);
                  }}
                  className="mc-btn mc-btn-nether flex items-center justify-center gap-1.5 py-2.5 font-pixel text-[8px]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>FIREWORKS</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    respawnAll();
                    setMobileMenuOpen(false);
                  }}
                  className="mc-btn mc-btn-gold flex items-center justify-center gap-1.5 py-2.5 font-pixel text-[8px]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>REBUILD ({currentlyBrokenCount})</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
                <h2 className="font-pixel text-[10px] uppercase text-[#262626] sm:text-xs">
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
                  Mine any Relic Block or 3D terrain cube in the background world to collect drops here!
                </p>
              </div>
            ) : (
              <div className="grid max-h-[50dvh] grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4">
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
                XP Level: <strong>{xpLevel}</strong> · Broken Relics:{' '}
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
