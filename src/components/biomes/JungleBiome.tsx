import React, { useState } from 'react';
import { Hammer, Sparkles } from 'lucide-react';
import { CRAFTING_RECIPES, PROFILE } from '../../data/profile';
import { BreakableBlock } from '../BreakableBlock';
import { MiniVoxelCube } from '../MiniVoxelCube';
import { useMinecraftGame } from '../../context/MinecraftGameContext';
import { EmeraldPixelIcon } from '../../utils/mcIcons';
import { mcAudio } from '../../utils/mcAudio';

export const JungleBiome: React.FC = () => {
  const { unlockAdvancement, spawnParticles } = useMinecraftGame();
  const [selectedRecipeIdx, setSelectedRecipeIdx] = useState(0);

  const recipe = CRAFTING_RECIPES[selectedRecipeIdx];

  const handleSelectRecipe = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    mcAudio.playClick();
    setSelectedRecipeIdx(idx);
    const rect = e.currentTarget.getBoundingClientRect();
    spawnParticles({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      colors: ['#5ee84b', '#4aedd9', '#f5d24c', '#ffffff'],
      xpText: 'CRAFTED!',
    });
    unlockAdvancement(
      'master-crafter',
      'Master Crafter!',
      `Synthesized ${CRAFTING_RECIPES[idx].output} on the 3×3 Workbench.`,
      '#5ee84b'
    );
  };

  return (
    <section
      id="biome-jungle"
      data-biome="jungle"
      data-mc-material="moss"
      data-mc-label="Lush Stronghold Moss"
      className="relative px-4 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Biome Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <BreakableBlock
            id="jungle-biome-header"
            material="crafting_table"
            label="Stronghold Crafting Bench"
            texturedBorder
            className="p-1.5 shadow-[0_8px_0_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center gap-4 border-2 border-[#3b2917] bg-[#161f16]/92 px-5 py-3">
              <MiniVoxelCube topKey="crafting_table_top" sideKey="crafting_table_side" size={38} />
              <div>
                <p className="font-pixel text-[9px] tracking-widest text-[#6ee854]">
                  BIOME 04 · LUSH CRAFTING STRONGHOLD
                </p>
                <h2 className="mt-1 font-pixel text-lg text-white sm:text-2xl">
                  SKILLS &amp; CRAFTING ARSENAL
                </h2>
              </div>
            </div>
          </BreakableBlock>

          <BreakableBlock
            id="jungle-moss-tip"
            material="moss"
            label="Lush Moss Block"
            compactGhost
          >
            <div className="mc-stone-badge flex items-center gap-2 border-[#5b8a2f] bg-[#122414]/90 px-3.5 py-2 font-mc text-sm text-[#a6ff96]">
              <Hammer className="h-4 w-4" />
              <span>Every skill slot below is individually mineable!</span>
            </div>
          </BreakableBlock>
        </div>

        {/* Interactive 3x3 Minecraft Crafting Workbench */}
        <BreakableBlock
          id="jungle-crafting-workbench"
          material="crafting_table"
          label="3x3 Crafting Workbench"
          texturedBorder
          className="mb-8 p-2 shadow-[0_10px_0_rgba(0,0,0,0.65)]"
        >
          <div className="border-4 border-[#3a2a1a] bg-[#c6c6c6] p-4 text-[#262626] shadow-[inset_3px_3px_0_#ffffff,inset_-3px_-3px_0_#555555] sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#7c7c7c] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#5e2ec9]" />
                <h3 className="font-pixel text-[11px] uppercase text-[#212121]">
                  Interactive 3×3 Engineering Workbench
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {CRAFTING_RECIPES.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={(e) => handleSelectRecipe(i, e)}
                    className={`mc-btn px-2.5 py-1.5 font-pixel text-[8px] sm:text-[9px] ${
                      selectedRecipeIdx === i ? 'mc-btn-emerald' : ''
                    }`}
                  >
                    {i + 1}. {r.output.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid items-center gap-6 md:grid-cols-12">
              {/* 3x3 Minecraft Inventory Slot Grid */}
              <div className="md:col-span-5">
                <div className="mx-auto grid max-w-[300px] grid-cols-3 gap-1.5">
                  {recipe.grid.map((ingredient, i) => (
                    <BreakableBlock
                      key={`${recipe.id}-${i}`}
                      id={`crafting-slot-${i}`}
                      material={i % 3 === 0 ? 'moss' : i % 3 === 1 ? 'emerald_ore' : 'oak_planks'}
                      label={`Ingredient: ${ingredient}`}
                      compactGhost
                    >
                      <div className="flex h-[74px] items-center justify-center border-2 border-t-[#373737] border-l-[#373737] border-r-white border-b-white bg-[#8b8b8b] p-1.5 text-center transition-colors hover:bg-[#9c9c9c]">
                        <span className="font-pixel text-[8px] leading-tight text-white drop-shadow-[1px_1px_0_#000] sm:text-[9px]">
                          {ingredient}
                        </span>
                      </div>
                    </BreakableBlock>
                  ))}
                </div>
              </div>

              {/* Crafting Arrow */}
              <div className="flex justify-center md:col-span-2">
                <div className="font-pixel text-2xl text-[#4a4a4a] md:text-3xl">➜</div>
              </div>

              {/* Enchanted Crafted Output Slot */}
              <div className="md:col-span-5">
                <div className="border-2 border-t-[#373737] border-l-[#373737] border-r-white border-b-white bg-[#231936] p-4 text-white shadow-[inset_0_0_24px_rgba(168,85,247,0.35)]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#a86eff] bg-[#36205c]">
                      <EmeraldPixelIcon size={28} />
                    </div>
                    <div>
                      <span className="font-pixel text-[8px] uppercase text-[#c799ff]">
                        Enchanted Output · {recipe.badge}
                      </span>
                      <h4 className="mt-1 font-pixel text-xs text-[#ffe875]">
                        {recipe.output}
                      </h4>
                    </div>
                  </div>
                  <p className="mt-3 font-body text-xs leading-relaxed text-white/90 sm:text-sm">
                    {recipe.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </BreakableBlock>

        {/* All 4 Skill Domains — Enchanted Chests */}
        <div className="grid gap-6 md:grid-cols-2">
          {PROFILE.skills.map((group, gIdx) => (
            <BreakableBlock
              key={group.domain}
              id={`jungle-skill-group-${gIdx}`}
              material={group.material}
              label={`${group.domain} Chest`}
              texturedBorder
              tilt3d
              className="p-2 shadow-[0_8px_0_rgba(0,0,0,0.6)]"
            >
              <div className="h-full border-4 border-[#1b241d] bg-[#101914]/94 p-5">
                <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <span
                      className="font-pixel text-[9px] tracking-widest uppercase"
                      style={{ color: group.accentColor }}
                    >
                      CHEST {group.index}
                    </span>
                    <h3 className="mt-1 font-pixel text-xs text-white sm:text-sm">
                      {group.domain}
                    </h3>
                    <p className="mt-1 font-body text-xs text-white/70">{group.tagline}</p>
                  </div>
                </div>

                {/* Individually Breakable Enchanted Skill Slots */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill, sIdx) => (
                    <BreakableBlock
                      key={`${group.index}-${skill}`}
                      id={`skill-slot-${gIdx}-${sIdx}`}
                      material={group.material}
                      label={`Skill: ${skill}`}
                      compactGhost
                    >
                      <div className="mc-enchant-slot flex items-center gap-1.5 border-2 border-[#4d4d57] bg-[#20262b] px-3 py-1.5 transition-colors hover:border-[#6ee854] hover:bg-[#27362c]">
                        <span
                          className="h-2 w-2 shrink-0"
                          style={{ backgroundColor: group.accentColor }}
                        />
                        <span className="font-mc text-sm text-white/95">{skill}</span>
                      </div>
                    </BreakableBlock>
                  ))}
                </div>
              </div>
            </BreakableBlock>
          ))}
        </div>
      </div>
    </section>
  );
};
