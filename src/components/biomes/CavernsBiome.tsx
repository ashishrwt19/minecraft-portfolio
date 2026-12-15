import React, { useState } from 'react';
import { Briefcase, CheckCircle2, MapPin, Pickaxe } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MiniVoxelCube } from '../MiniVoxelCube';
import { MineableRelicBlock } from '../MineableRelicBlock';
import { getTextureDataUrl } from '../../utils/mcTextures';
import { mcAudio } from '../../utils/mcAudio';

export const CavernsBiome: React.FC = () => {
  // Default to CH. 01 (Current role: Associate Lead Engineer & Module Product Owner)
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeExp = PROFILE.experience[selectedIdx];
  const deepslateBg = getTextureDataUrl('deepslate');

  return (
    <section
      id="biome-caverns"
      data-biome="caverns"
      data-mc-material="deepslate"
      data-mc-label="Deepslate Diamond Caverns"
      className="pointer-events-none relative px-3 py-20 sm:px-8 sm:py-24"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-6xl min-w-0">
        {/* Biome Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8 sm:gap-4">
          <div
            data-mc-material="diamond_ore"
            data-mc-label="Diamond Cavern Sign"
            className="mc-hud-panel flex min-w-0 items-center gap-3 border-[#4aedd9]/50 px-3.5 py-2.5 sm:gap-4 sm:px-5 sm:py-3"
          >
            <div className="shrink-0">
              <MiniVoxelCube topKey="diamond_ore" sideKey="diamond_ore" size={34} />
            </div>
            <div className="min-w-0">
              <p className="font-pixel text-[8px] leading-relaxed tracking-wider text-[#4aedd9] sm:text-[9px]">
                BIOME 03 · DEEPSLATE CAVERNS (Y = -58)
              </p>
              <h2 className="mt-1 break-words font-pixel text-sm leading-snug text-white sm:text-2xl">
                ADVANCEMENTS · CAREER TREE
              </h2>
            </div>
          </div>

          <div
            data-mc-material="gravel"
            data-mc-label="Mine Shaft Status"
            className="mc-hud-panel flex items-center gap-2 border-white/20 px-3.5 py-2 font-mc text-sm text-[#4aedd9]"
          >
            <Pickaxe className="h-4 w-4" />
            <span>Select any Advancement Node to inspect full Quest Log</span>
          </div>
        </div>

        {/* Authentic Minecraft Advancements Window */}
        <div className="border-4 border-[#1b1b22] bg-[#c6c6c6] p-2.5 shadow-[inset_3px_3px_0_#ffffff,inset_-3px_-3px_0_#555555,0_14px_0_rgba(0,0,0,0.75)] sm:p-4">
          {/* Window Title Bar */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="font-pixel text-[10px] text-[#2b2b2b]">
              Advancements — Engineering Journey (2021 → Present)
            </span>
            <span className="font-mc text-sm text-[#404040]">4 / 4 Milestones Unlocked</span>
          </div>

          {/* Dark Textured Deepslate Inner Advancement Canvas */}
          <div
            data-mc-material="deepslate"
            data-mc-label="Advancement Tree Wall"
            className="min-w-0 overflow-hidden border-4 border-[#2b2b33] p-3 sm:p-6"
            style={{
              backgroundImage: `linear-gradient(rgba(10,14,22,0.78), rgba(10,14,22,0.84)), url(${deepslateBg})`,
              backgroundSize: '48px 48px',
              imageRendering: 'pixelated',
            }}
          >
            {/* Interactive Horizontal Advancement Progression Tree (Chronological Left → Right) */}
            <div className="relative mb-5 grid grid-cols-1 gap-2.5 sm:mb-6 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
              {/* Connecting Golden Advancement Line */}
              <div
                className="pointer-events-none absolute left-10 right-10 top-1/2 hidden h-1 -translate-y-1/2 bg-gradient-to-r from-[#9c9c9c] via-[#fcee4b] to-[#4aedd9] opacity-65 lg:block"
                aria-hidden="true"
              />

              {[...PROFILE.experience].reverse().map((exp) => {
                const origIdx = PROFILE.experience.indexOf(exp);
                const isSelected = selectedIdx === origIdx;
                const tex = getTextureDataUrl(exp.material);

                return (
                  <button
                    key={exp.chapter}
                    type="button"
                    data-mc-material={exp.material}
                    data-mc-label={`${exp.role} (${exp.period})`}
                    onClick={() => {
                      mcAudio.playClick();
                      setSelectedIdx(origIdx);
                    }}
                    className={`relative z-10 flex min-w-0 flex-col items-start border-[3px] p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[#ffe866] bg-[#182633] shadow-[0_0_20px_rgba(74,237,217,0.35)] sm:scale-[1.03]'
                        : 'border-[#5a5f70] bg-[#141924]/92 hover:border-white/80 hover:bg-[#1b2230]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <div
                        className="h-9 w-9 shrink-0 border-2 border-black shadow-[inset_1px_1px_0_rgba(255,255,255,0.3)]"
                        style={{
                          backgroundImage: `url(${tex})`,
                          backgroundSize: 'cover',
                          imageRendering: 'pixelated',
                        }}
                      />
                      <span
                        className="font-pixel text-[8px] uppercase"
                        style={{ color: exp.oreColor }}
                      >
                        {exp.depthY}
                      </span>
                    </div>

                    <div className="mt-2.5 font-pixel text-[9px] text-[#f5d24c]">{exp.period}</div>
                    <div className="mt-1 line-clamp-2 font-pixel text-[9px] leading-snug text-white">
                      {exp.role}
                    </div>
                    <div className="mt-1 truncate font-mc text-sm text-white/70">{exp.company}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Advancement Detailed Quest Scroll */}
            <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
              <div className="min-w-0 overflow-hidden border-2 border-white/15 bg-[#0d121c]/94 p-4 sm:p-6 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="border border-black px-2 py-0.5 font-pixel text-[9px] text-black"
                      style={{ backgroundColor: activeExp.oreColor }}
                    >
                      {activeExp.chapter} · {activeExp.biomeStratum}
                    </span>
                    {activeExp.isCurrent && (
                      <span className="border border-[#5ee84b] bg-[#133310] px-2 py-0.5 font-pixel text-[8px] text-[#7dff6b]">
                        CURRENT QUEST
                      </span>
                    )}
                  </div>
                  <span className="font-pixel text-[10px] text-[#ffe866]">{activeExp.period}</span>
                </div>

                <h3 className="mt-4 font-pixel text-sm leading-snug text-white sm:text-base">
                  {activeExp.role}
                </h3>
                <div className="mt-1.5 flex flex-wrap items-center gap-4 font-mc text-base text-[#4aedd9]">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5" />
                    {activeExp.company}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-white/65">
                    <MapPin className="h-3.5 w-3.5" />
                    {activeExp.location}
                  </span>
                </div>

                <p className="mt-3 font-body text-sm leading-relaxed text-white/85">
                  {activeExp.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {activeExp.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 font-body text-xs leading-relaxed text-white/85 sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: activeExp.oreColor }}
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeExp.stack.map((tech) => (
                    <span
                      key={tech}
                      data-mc-material={activeExp.material}
                      data-mc-label={`${tech} Skill`}
                      className="border border-white/20 bg-[#1a2232] px-2.5 py-1 font-mc text-sm text-white/95"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Mineable Cavern Ore Vein */}
              <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-4">
                <div className="border-2 border-[#4aedd9]/35 bg-[#0e1924]/92 p-4">
                  <p className="font-pixel text-[9px] text-[#4aedd9]">CAVERN ORE VEIN</p>
                  <p className="mt-1.5 font-body text-xs leading-relaxed text-white/80">
                    Mine the ore and gravel veins below with your auto-switching Pickaxe &amp; Shovel to uncover career milestones and earn XP.
                  </p>
                </div>

                <MineableRelicBlock
                  id="relic-cavern-diamond"
                  material="diamond_ore"
                  label="Y=-58 Diamond Vein"
                  rewardTitle="Lead + Product Owner"
                  rewardDetail="Promoted in 2025 to lead KPIFire modules & AI workflows."
                />

                <MineableRelicBlock
                  id="relic-cavern-gravel"
                  material="gravel"
                  label="Shaft Gravel Bed"
                  rewardTitle="Sole Frontend Mentor"
                  rewardDetail="Delivered 3 GrowSkills Nuxt apps & mentored trainees at Vamani."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
