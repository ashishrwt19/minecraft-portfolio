import React, { useState } from 'react';
import { Award, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MiniVoxelCube } from '../MiniVoxelCube';
import { MineableRelicBlock } from '../MineableRelicBlock';
import { mcAudio } from '../../utils/mcAudio';

const ENCHANTMENTS = [
  {
    name: 'UI Precision III',
    runes: 'ᔑ∷ℸ ╎ᓭℸ',
    xp: 'Lv. 12',
    desc: 'Obsessing over clean UX hierarchy, responsive layouts, and maintainable frontend architecture across every screen.',
  },
  {
    name: 'Full-Stack Mastery V',
    runes: 'ᓵ𝙹↸ᒷ ᒲᔑᓭℸ ᒷ∷',
    xp: 'Lv. 24',
    desc: 'Shipping production code across Angular, Node.js, .NET, Ruby on Rails, Vue/Nuxt, and React Native / Expo.',
  },
  {
    name: 'Product Vision IV',
    runes: 'ʖ⚍╎ꖎ↸ ᔑ╎',
    xp: 'Lv. 30',
    desc: 'Hybrid Associate Lead Engineer & Module Product Owner — owning roadmap scoping through deployed code.',
  },
];

export const ForestBiome: React.FC = () => {
  const [activeEnchant, setActiveEnchant] = useState(0);

  return (
    <section
      id="biome-forest"
      data-biome="forest"
      data-mc-material="dirt"
      data-mc-label="Oak Library Village"
      className="pointer-events-none relative px-3 py-20 sm:px-8 sm:py-24"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-6xl min-w-0">
        {/* Biome Banner */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8 sm:gap-4">
          <div
            data-mc-material="bookshelf"
            data-mc-label="Oak Library Banner"
            className="mc-hud-panel flex min-w-0 items-center gap-3 border-[#6e4c2a] px-3.5 py-2.5 sm:gap-4 sm:px-5 sm:py-3"
          >
            <div className="shrink-0">
              <MiniVoxelCube topKey="oak_planks" sideKey="bookshelf" size={34} />
            </div>
            <div className="min-w-0">
              <p className="font-pixel text-[8px] leading-relaxed tracking-wider text-[#f5d24c] sm:text-[9px]">
                BIOME 02 · OAK LIBRARY VILLAGE
              </p>
              <h2 className="mt-1 break-words font-pixel text-sm leading-snug text-white sm:text-2xl">
                BOOK OF ORIGIN &amp; EDUCATION
              </h2>
            </div>
          </div>

          <div
            data-mc-material="wheat"
            data-mc-label="Library Lore Tag"
            className="mc-hud-panel flex items-center gap-2 border-[#b58d22] px-3.5 py-2 font-mc text-sm text-[#ffe88a]"
          >
            <BookOpen className="h-4 w-4 text-[#f5d24c]" />
            <span>Open Book &amp; Quill · Village Enchanting Pavilion</span>
          </div>
        </div>

        {/* Authentic Two-Page Minecraft Open Book & Quill Spread */}
        <div
          data-mc-material="oak_planks"
          data-mc-label="Book & Quill Chronicle"
          className="grid grid-cols-1 overflow-hidden border-[5px] border-[#3d2612] bg-[#f4e8c6] text-[#2b1e12] shadow-[inset_0_0_0_4px_#d8c28f,0_14px_0_rgba(0,0,0,0.7)] lg:grid-cols-12"
        >
          {/* Left Page: Origin Story */}
          <div className="min-w-0 border-b-4 border-[#c9b17b] p-4 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#c7ae77] pb-2">
              <span className="font-pixel text-[9px] text-[#7a3c12]">PAGE 1 OF 2 · ORIGIN</span>
              <span className="font-mc text-sm text-[#6b4f2d]">Signed by {PROFILE.name}</span>
            </div>

            <h3 className="mt-4 font-pixel text-sm leading-relaxed text-[#1f140a] sm:text-base">
              {PROFILE.about.heading}
            </h3>

            <div className="mt-4 space-y-4 font-body text-sm leading-relaxed text-[#2d2013] sm:text-[15px]">
              {PROFILE.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Interactive Enchanting Table Buff Selector inside the tome */}
            <div className="mt-6 border-2 border-[#5b3d7a] bg-[#1b1226] p-4 text-white shadow-[inset_0_0_18px_rgba(168,85,247,0.28)]">
              <div className="mb-2.5 flex items-center gap-2 font-pixel text-[9px] text-[#d6a8ff]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>ENCHANTING TABLE · CORE TRAITS</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {ENCHANTMENTS.map((ench, idx) => (
                  <button
                    key={ench.name}
                    type="button"
                    data-mc-material="obsidian"
                    data-mc-label={ench.name}
                    onClick={() => {
                      mcAudio.playXp();
                      setActiveEnchant(idx);
                    }}
                    className={`border-2 px-2.5 py-2 text-left transition-colors ${
                      activeEnchant === idx
                        ? 'border-[#d08cff] bg-[#3b1f61] text-white'
                        : 'border-[#3d2957] bg-[#241736] text-white/75 hover:border-[#a86eff]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="shrink-0 font-pixel text-[8px] text-[#7dff6b]">{ench.xp}</span>
                      <span className="truncate font-mc text-[11px] text-[#b88cff]/85">{ench.runes}</span>
                    </div>
                    <div className="mt-1 font-pixel text-[8px] leading-tight text-[#ffe875]">
                      {ench.name}
                    </div>
                  </button>
                ))}
              </div>
              <p className="mt-3 font-body text-xs leading-relaxed text-white/90 sm:text-sm">
                {ENCHANTMENTS[activeEnchant].desc}
              </p>
            </div>
          </div>

          {/* Right Page: Academic Archives */}
          <div className="flex min-w-0 flex-col justify-between bg-[#efe0b8] p-4 sm:p-8 lg:col-span-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#c7ae77] pb-2">
                <span className="font-pixel text-[9px] text-[#7a3c12]">
                  PAGE 2 OF 2 · EDUCATION
                </span>
                <span className="font-mc text-sm text-[#6b4f2d]">Library Archives</span>
              </div>

              <div className="mt-5 space-y-4">
                {PROFILE.education.map((edu, idx) => (
                  <div
                    key={edu.degree}
                    data-mc-material="bookshelf"
                    data-mc-label={edu.degree}
                    className="border-2 border-[#9e8352] bg-[#f8eed2] p-4 shadow-[0_3px_0_rgba(74,50,20,0.25)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 border border-[#5b3d7a] bg-[#2a1742] px-2 py-0.5 font-pixel text-[8px] text-[#e0bdff]">
                        {idx === 0 ? (
                          <GraduationCap className="h-3 w-3" />
                        ) : (
                          <Award className="h-3 w-3" />
                        )}
                        <span>{edu.period}</span>
                      </span>
                      <span className="font-mc text-sm text-[#7a4b16]">Archive #{idx + 1}</span>
                    </div>

                    <h4 className="mt-2.5 font-pixel text-[11px] leading-relaxed text-[#1f140a]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 font-mc text-base text-[#226e2c]">{edu.institution}</p>
                    <p className="mt-1.5 font-body text-xs leading-relaxed text-[#3d2d1d]">
                      {edu.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Purposeful Mineable Village Relics */}
            <div className="mt-6 grid gap-2.5">
              <MineableRelicBlock
                id="relic-forest-bookshelf"
                material="bookshelf"
                label="Secret Library Shelf"
                rewardTitle="Placement Cell Web Team"
                rewardDetail="Core web developer for GJUST Training & Placement Cell."
              />
              <MineableRelicBlock
                id="relic-forest-leaves"
                material="leaves"
                label="Village Canopy"
                rewardTitle="Cyber Olympiad A-Grade"
                rewardDetail="Awarded A-Grade in web creation — building for the web since school."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
