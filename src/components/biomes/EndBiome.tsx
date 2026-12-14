import React, { useState } from 'react';
import { ArrowUp, Check, Copy, ExternalLink, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BreakableBlock } from '../BreakableBlock';
import { MiniVoxelCube } from '../MiniVoxelCube';
import { useMinecraftGame } from '../../context/MinecraftGameContext';
import { mcAudio } from '../../utils/mcAudio';

export const EndBiome: React.FC = () => {
  const { blocksBrokenCount, xpLevel, inventory, respawnAll, jumpToBiome, unlockAdvancement } =
    useMinecraftGame();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    mcAudio.playXp();
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    unlockAdvancement(
      'ender-carrier',
      'Ender Signal Sent!',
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
      className="relative px-4 pb-36 pt-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Biome Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <BreakableBlock
            id="end-biome-header"
            material="beacon"
            label="Emerald Beacon Monument"
            texturedBorder
            className="p-1.5 shadow-[0_8px_0_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center gap-4 border-2 border-[#4d2f6e] bg-[#120b1f]/94 px-5 py-3">
              <MiniVoxelCube topKey="beacon" sideKey="beacon" size={38} />
              <div>
                <p className="font-pixel text-[9px] tracking-widest text-[#d48cff]">
                  BIOME 06 · THE END CITADEL &amp; BEACON
                </p>
                <h2 className="mt-1 font-pixel text-lg text-white sm:text-2xl">
                  SUMMON &amp; CONNECT
                </h2>
              </div>
            </div>
          </BreakableBlock>

          <BreakableBlock
            id="end-chorus-badge"
            material="chorus"
            label="Chorus Fruit Spire"
            compactGhost
          >
            <div className="mc-stone-badge border-[#9f6bb8] bg-[#1c102b]/90 px-3.5 py-2 font-mc text-sm text-[#e0b8ff]">
              Hover here for Diamond Hoe · Beacon Beam Active
            </div>
          </BreakableBlock>
        </div>

        {/* Contact Beacon Citadel */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BreakableBlock
              id="end-contact-citadel"
              material="purpur"
              label="End Contact Citadel"
              texturedBorder
              tilt3d
              className="p-2 shadow-[0_12px_0_rgba(0,0,0,0.75)]"
            >
              <div className="relative overflow-hidden border-4 border-[#3a2254] bg-[#110b1c]/95 p-6 sm:p-8">
                {/* Vertical Beacon Glow Accent */}
                <div
                  className="pointer-events-none absolute -top-10 right-10 h-64 w-20 bg-gradient-to-b from-[#5efce8]/30 via-[#5efce8]/10 to-transparent blur-xl"
                  aria-hidden="true"
                />

                <p className="font-pixel text-[10px] tracking-widest text-[#5efce8]">
                  TIER-4 EMERALD BEACON · OPEN FOR COLLABORATION
                </p>
                <h3 className="mt-3 font-pixel text-xl leading-relaxed text-white sm:text-2xl">
                  LET’S CRAFT SOMETHING UNFORGETTABLE.
                </h3>
                <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-white/80 sm:text-base">
                  Whether you are building an ambitious enterprise platform, scaling full-stack web &amp; mobile engineering, or shaping AI-era product modules — activate the beacon below to reach{' '}
                  <strong className="text-[#5efce8]">{PROFILE.name}</strong>.
                </p>

                {/* Direct Contact Blocks */}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <BreakableBlock
                    id="end-email-block"
                    material="end_stone"
                    label="Email Stone"
                    compactGhost
                  >
                    <div className="flex items-center justify-between gap-2 border-2 border-[#5efce8]/45 bg-[#191229] p-3.5">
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
                        className="mc-btn flex shrink-0 items-center gap-1 px-2 py-1 font-pixel text-[8px]"
                        title="Copy email address"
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
                  </BreakableBlock>

                  <BreakableBlock
                    id="end-phone-block"
                    material="obsidian"
                    label="Phone Obsidian"
                    compactGhost
                  >
                    <a
                      href={PROFILE.phoneHref}
                      onClick={() => mcAudio.playClick()}
                      className="flex items-center gap-2.5 border-2 border-[#b67aff]/45 bg-[#191229] p-3.5 text-white hover:border-[#5efce8] hover:text-[#5efce8]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#d48cff]" />
                      <span className="font-mc text-base">{PROFILE.phone}</span>
                    </a>
                  </BreakableBlock>
                </div>

                {/* Social Portals & Location */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {PROFILE.socials.map((soc) => (
                      <a
                        key={soc.label}
                        href={soc.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => mcAudio.playClick()}
                        className="mc-btn mc-btn-emerald inline-flex items-center gap-2 px-4 py-2 font-pixel text-[10px]"
                      >
                        <span>{soc.label.toUpperCase()}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mc text-sm text-white/70">
                    <MapPin className="h-4 w-4 text-[#d48cff]" />
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </BreakableBlock>
          </div>

          {/* World Expedition Stats & Respawn Panel */}
          <div className="lg:col-span-4">
            <BreakableBlock
              id="end-world-stats"
              material="end_stone"
              label="World Expedition Stats"
              texturedBorder
              tilt3d
              className="h-full p-2 shadow-[0_10px_0_rgba(0,0,0,0.7)]"
            >
              <div className="flex h-full flex-col justify-between border-4 border-[#3a3b24] bg-[#14131c]/94 p-5">
                <div>
                  <p className="font-pixel text-[9px] text-[#f5d24c]">EXPEDITION TELEMETRY</p>
                  <h4 className="mt-1 font-pixel text-sm text-white">WORLD STATS</h4>

                  <div className="mt-4 space-y-2.5 font-mc text-base">
                    <div className="flex justify-between border-b border-white/10 pb-1.5">
                      <span className="text-white/70">Current XP Level</span>
                      <span className="text-[#7dff4d]">LVL {xpLevel}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-1.5">
                      <span className="text-white/70">Blocks Mined</span>
                      <span className="text-[#4aedd9]">{blocksBrokenCount}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-1.5">
                      <span className="text-white/70">Chest Loot Drops</span>
                      <span className="text-[#ffe875]">{totalDrops}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Biomes Unlocked</span>
                      <span className="text-[#d48cff]">6 / 6</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={respawnAll}
                    className="mc-btn mc-btn-gold flex w-full items-center justify-center gap-2 px-4 py-2.5 font-pixel text-[10px]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>REBUILD ENTIRE WORLD (R)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => jumpToBiome('spawn')}
                    className="mc-btn flex w-full items-center justify-center gap-2 px-4 py-2.5 font-pixel text-[10px]"
                  >
                    <ArrowUp className="h-3.5 w-3.5 text-[#5efce8]" />
                    <span>TELEPORT TO SPAWN</span>
                  </button>
                </div>
              </div>
            </BreakableBlock>
          </div>
        </div>

        <footer className="mt-12 flex justify-center">
          <div className="mc-hud-panel px-5 py-2.5 text-center font-mc text-sm text-white/85">
            © {new Date().getFullYear()} {PROFILE.name} · Built as an interactive 3D Minecraft Biome World with Three.js, React &amp; Breakable Blocks.
          </div>
        </footer>
      </div>
    </section>
  );
};
