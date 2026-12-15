import React, { useState } from 'react';
import { ArrowUp, Check, Copy, ExternalLink, Mail, MapPin, Phone, RotateCcw, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MiniVoxelCube } from '../MiniVoxelCube';
import { MineableRelicBlock } from '../MineableRelicBlock';
import { useMinecraftGame } from '../../context/MinecraftGameContext';
import { EmeraldPixelIcon } from '../../utils/mcIcons';
import { mcAudio } from '../../utils/mcAudio';

export const EndBiome: React.FC = () => {
  const {
    blocksBrokenCount,
    blocksPlacedCount,
    xpLevel,
    inventory,
    respawnAll,
    jumpToBiome,
    launchFireworks,
    unlockAdvancement,
  } = useMinecraftGame();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    mcAudio.playXp();
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    unlockAdvancement(
      'ender-carrier',
      'Beacon Signal Activated!',
      `Copied ${PROFILE.email} to clipboard.`,
      '#5efce8'
    );
    window.setTimeout(() => setCopied(false), 2400);
  };

  const totalDrops = inventory.reduce((a, b) => a + b.count, 0);

  return (
    <section
      id="biome-end"
      data-biome="end"
      data-mc-material="end_stone"
      data-mc-label="The End Citadel"
      className="pointer-events-none relative px-3 pb-36 pt-20 sm:px-8 sm:pt-24"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-6xl min-w-0">
        {/* Biome Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8 sm:gap-4">
          <div
            data-mc-material="beacon"
            data-mc-label="Emerald Beacon Monument"
            className="mc-hud-panel flex min-w-0 items-center gap-3 border-[#5efce8]/55 px-3.5 py-2.5 sm:gap-4 sm:px-5 sm:py-3"
          >
            <div className="shrink-0">
              <MiniVoxelCube topKey="beacon" sideKey="beacon" size={34} />
            </div>
            <div className="min-w-0">
              <p className="font-pixel text-[8px] leading-relaxed tracking-wider text-[#d48cff] sm:text-[9px]">
                BIOME 06 · THE END CITADEL
              </p>
              <h2 className="mt-1 break-words font-pixel text-sm leading-snug text-white sm:text-2xl">
                ACTIVATE THE BEACON
              </h2>
            </div>
          </div>

          <div
            data-mc-material="chorus"
            data-mc-label="Chorus Fruit Spire"
            className="mc-hud-panel border-[#9f6bb8] px-3.5 py-2 font-mc text-sm text-[#e0b8ff]"
          >
            Tier-4 Emerald Beacon Online · Ready to Collaborate
          </div>
        </div>

        {/* Authentic Minecraft Beacon Interface */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
          <div
            data-mc-material="purpur"
            data-mc-label="End Beacon GUI"
            className="relative min-w-0 overflow-hidden border-4 border-[#4d2f6e] bg-[#120b1f]/94 p-4 shadow-[0_14px_0_rgba(0,0,0,0.8)] sm:p-8 lg:col-span-8"
          >
            <div
              className="pointer-events-none absolute -top-10 right-12 h-64 w-24 bg-gradient-to-b from-[#5efce8]/30 via-[#5efce8]/10 to-transparent blur-xl"
              aria-hidden="true"
            />

            <div className="flex items-center gap-2 font-pixel text-[9px] text-[#5efce8] sm:text-[10px]">
              <EmeraldPixelIcon size={18} />
              <span>BEACON SIGNAL · DIRECT CHANNELS</span>
            </div>

            <h3 className="mt-3 break-words font-pixel text-base leading-relaxed text-white sm:text-2xl">
              LET’S BUILD YOUR NEXT WORLD.
            </h3>
            <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-white/80 sm:text-base">
              Looking for an Associate Lead Engineer &amp; Module Product Owner experienced in enterprise web platforms, cross-platform mobile apps, and AI-era product workflows? Reach{' '}
              <strong className="text-[#5efce8]">{PROFILE.name}</strong> directly via any beacon portal below.
            </p>

            {/* Primary Beacon Slots */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div
                data-mc-material="end_stone"
                data-mc-label="Email Beacon Slot"
                className="flex min-w-0 items-center justify-between gap-2 border-2 border-[#5efce8]/50 bg-[#1a122b] p-3"
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  onClick={() => mcAudio.playClick()}
                  className="flex min-w-0 items-center gap-2.5 text-white hover:text-[#5efce8]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#5efce8]" />
                  <span className="truncate font-mc text-base">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mc-btn flex shrink-0 items-center gap-1 px-2.5 py-1 font-pixel text-[8px]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#7dff6b]" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.phoneHref}
                data-mc-material="obsidian"
                data-mc-label="Phone Beacon Slot"
                onClick={() => mcAudio.playClick()}
                className="flex items-center gap-2.5 border-2 border-[#b67aff]/50 bg-[#1a122b] p-3.5 text-white transition-colors hover:border-[#5efce8] hover:text-[#5efce8]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#d48cff]" />
                <span className="font-mc text-base">{PROFILE.phone}</span>
              </a>
            </div>

            {/* Social Portals & Coordinates */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {PROFILE.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    data-mc-material="beacon"
                    data-mc-label={`${soc.label} Portal`}
                    onClick={() => mcAudio.playClick()}
                    className="mc-btn mc-btn-emerald inline-flex items-center gap-2 px-4 py-2 font-pixel text-[10px]"
                  >
                    <span>{soc.label.toUpperCase()}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>

              <span className="inline-flex items-center gap-1.5 font-mc text-sm text-white/75">
                <MapPin className="h-4 w-4 text-[#d48cff]" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          {/* Right: World Stats & Final Relics */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-4">
            <div
              data-mc-material="end_stone"
              data-mc-label="World Expedition Stats"
              className="border-4 border-[#3a3b24] bg-[#14131c]/95 p-5 shadow-[0_12px_0_rgba(0,0,0,0.75)]"
            >
              <p className="font-pixel text-[9px] text-[#f5d24c]">EXPEDITION TELEMETRY</p>
              <h4 className="mt-1 font-pixel text-sm text-white">WORLD STATS</h4>

              <div className="mt-4 space-y-2 font-mc text-base">
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span className="text-white/70">Current XP Level</span>
                  <span className="text-[#7dff4d]">LVL {xpLevel}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span className="text-white/70">Blocks Mined</span>
                  <span className="text-[#4aedd9]">{blocksBrokenCount}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span className="text-white/70">3D Blocks Placed</span>
                  <span className="text-[#a8ff75]">{blocksPlacedCount}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span className="text-white/70">Chest Loot Drops</span>
                  <span className="text-[#ffe875]">{totalDrops}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Biomes Discovered</span>
                  <span className="text-[#d48cff]">6 / 6</span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => launchFireworks(7)}
                  className="mc-btn mc-btn-emerald flex w-full items-center justify-center gap-2 px-4 py-2 font-pixel text-[9px]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>LAUNCH VICTORY FIREWORKS</span>
                </button>
                <button
                  type="button"
                  onClick={respawnAll}
                  className="mc-btn mc-btn-gold flex w-full items-center justify-center gap-2 px-4 py-2 font-pixel text-[9px]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>REBUILD WORLD (R)</span>
                </button>
                <button
                  type="button"
                  onClick={() => jumpToBiome('spawn')}
                  className="mc-btn flex w-full items-center justify-center gap-2 px-4 py-2 font-pixel text-[9px]"
                >
                  <ArrowUp className="h-3.5 w-3.5 text-[#5efce8]" />
                  <span>RETURN TO SPAWN</span>
                </button>
              </div>
            </div>

            <MineableRelicBlock
              id="relic-end-chorus"
              material="chorus"
              label="End Chorus Crystal"
              rewardTitle="Free The End!"
              rewardDetail="Thanks for exploring Ashish Rawat’s 3D Minecraft Biome World."
            />
          </div>
        </div>

        <footer className="mt-12 flex justify-center">
          <div className="mc-hud-panel px-5 py-2.5 text-center font-mc text-sm text-white/90">
            © {new Date().getFullYear()} {PROFILE.name} · Interactive 3D Minecraft Biome World · Built with Three.js &amp; React.
          </div>
        </footer>
      </div>
    </section>
  );
};
