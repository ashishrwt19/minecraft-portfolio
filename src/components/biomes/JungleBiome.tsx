import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Hammer, Sparkles } from 'lucide-react';
import { CRAFTING_RECIPES, PROFILE } from '../../data/profile';
import { MiniVoxelCube } from '../MiniVoxelCube';
import { MineableRelicBlock } from '../MineableRelicBlock';
import { useMinecraftGame } from '../../context/MinecraftGameContext';
import { EmeraldPixelIcon } from '../../utils/mcIcons';
import { mcAudio } from '../../utils/mcAudio';

interface EnchantTier {
  id: string;
  tierRoman: string;
  title: string;
  runes: string;
  cost: number;
  summary: string;
}

const SKILL_ENCHANT_TIERS: EnchantTier[] = [
  {
    id: 'scale',
    tierRoman: 'III',
    title: 'Production Scale III',
    runes: 'ᓭᓵᔑꖎᒷ · ∴ᒷʖ',
    cost: 10,
    summary: 'Battle-tested in production web & mobile applications serving real enterprise teams.',
  },
  {
    id: 'arch',
    tierRoman: 'IV',
    title: 'Clean Architecture IV',
    runes: 'ᔑ∷ᓵ⍑╎ℸ ᒷᓵℸ',
    cost: 20,
    summary: 'Modular, maintainable architecture engineered for high responsiveness and scale.',
  },
  {
    id: 'lead',
    tierRoman: 'V',
    title: 'Lead Mastery V',
    runes: 'ᒲᔑᓭℸ ᒷ∷ · ꖎᒷᔑ↸',
    cost: 30,
    summary: 'Owned end-to-end from technical design & roadmap scoping to CI/CD delivery.',
  },
];

export const JungleBiome: React.FC = () => {
  const { unlockAdvancement, spawnParticles, enchantAllNonce } = useMinecraftGame();
  const [selectedRecipeIdx, setSelectedRecipeIdx] = useState(0);
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);
  const [slottedSkill, setSlottedSkill] = useState<string>(PROFILE.skills[0].skills[0]);
  const altarRef = useRef<HTMLDivElement | null>(null);
  const [enchantedMap, setEnchantedMap] = useState<Record<string, EnchantTier>>({
    Angular: SKILL_ENCHANT_TIERS[2],
    'Node.js': SKILL_ENCHANT_TIERS[2],
    'React Native': SKILL_ENCHANT_TIERS[1],
    'Product Ownership': SKILL_ENCHANT_TIERS[2],
  });

  // React to /enchant all slash command from Minecraft Chat!
  useEffect(() => {
    if (enchantAllNonce === 0) return;
    const all: Record<string, EnchantTier> = {};
    PROFILE.skills.forEach((g) => {
      g.skills.forEach((s) => {
        all[s] = SKILL_ENCHANT_TIERS[2];
      });
    });
    setEnchantedMap(all);
  }, [enchantAllNonce]);

  const recipe = CRAFTING_RECIPES[selectedRecipeIdx];
  const activeGroup = PROFILE.skills[activeDomainIdx];
  const totalSkills = PROFILE.skills.reduce((a, g) => a + g.skills.length, 0);
  const enchantedCount = Object.keys(enchantedMap).length;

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

  const handleApplyEnchant = (tier: EnchantTier, e: React.MouseEvent<HTMLButtonElement>) => {
    mcAudio.playXp();
    setEnchantedMap((prev) => ({ ...prev, [slottedSkill]: tier }));
    const rect = e.currentTarget.getBoundingClientRect();
    spawnParticles({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      colors: ['#c084fc', '#a855f7', '#5efce8', '#ffe875', '#ffffff'],
      xpText: `✦ ${tier.title}`,
    });
    unlockAdvancement(
      'skill-enchanter',
      'Enchanter!',
      `Enchanted ${slottedSkill} with ${tier.title} at the Skill Enchanting Table.`,
      '#c084fc'
    );
  };

  const slottedEnchant = enchantedMap[slottedSkill];

  return (
    <section
      id="biome-jungle"
      data-biome="jungle"
      data-mc-material="moss"
      data-mc-label="Lush Crafting Stronghold"
      className="pointer-events-none relative px-3 py-20 sm:px-8 sm:py-24"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-6xl min-w-0">
        {/* Biome Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            data-mc-material="crafting_table"
            data-mc-label="Crafting Stronghold Banner"
            className="mc-hud-panel flex items-center gap-3 border-[#5ee84b]/50 px-3.5 py-2.5 sm:gap-4 sm:px-5 sm:py-3"
          >
            <div className="shrink-0">
              <MiniVoxelCube topKey="enchanting_table_top" sideKey="enchanting_table_side" size={34} />
            </div>
            <div className="min-w-0">
              <p className="font-pixel text-[8px] leading-relaxed tracking-wider text-[#6ee854] sm:text-[9px]">
                BIOME 04 · LUSH STRONGHOLD
              </p>
              <h2 className="mt-1 font-pixel text-sm leading-snug text-white sm:text-2xl">
                ENCHANTING TABLE &amp; WORKBENCH
              </h2>
            </div>
          </div>

          <div
            data-mc-material="obsidian"
            data-mc-label="Enchanting Stronghold Tip"
            className="mc-hud-panel flex items-center gap-2 border-[#a855f7]/60 px-3.5 py-2 font-mc text-sm text-[#e0b8ff]"
          >
            <Sparkles className="h-4 w-4 text-[#c084fc]" />
            <span>Click any skill below to slot &amp; enchant it at the Table!</span>
          </div>
        </div>

        {/* ================================================================= */}
        {/* PART 1: AUTHENTIC MINECRAFT ENCHANTING TABLE + SKILL INVENTORY    */}
        {/* ================================================================= */}
        <div
          ref={altarRef}
          data-mc-material="obsidian"
          data-mc-label="Skill Enchanting Table"
          className="mb-6 scroll-mt-20 border-4 border-[#1b1b20] bg-[#c6c6c6] p-3 text-[#262626] shadow-[inset_3px_3px_0_#ffffff,inset_-3px_-3px_0_#555555,0_14px_0_rgba(0,0,0,0.75)] sm:p-6"
        >
          {/* Enchanting Table Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#7c7c7c] pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#6d28d9]" />
              <h3 className="font-pixel text-[11px] uppercase text-[#212121]">
                Enchanting Table — Skill Upgrade Altar
              </h3>
            </div>
            <span className="border-2 border-[#5b21b6] bg-[#2a1548] px-2.5 py-1 font-pixel text-[8px] text-[#e9d5ff]">
              ✦ {enchantedCount} / {totalSkills} SKILLS ENCHANTED
            </span>
          </div>

          {/* Authentic Minecraft Enchanting Table Dual-Pane Interface */}
          <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-12">
            {/* Left Pedestal: Floating 3D Enchanting Table + Slotted Skill + Lapis Slot */}
            <div className="flex min-w-0 flex-col items-center justify-between border-2 border-t-[#373737] border-l-[#373737] border-r-white border-b-white bg-[#231833] p-4 text-center text-white shadow-[inset_0_0_28px_rgba(168,85,247,0.3)] sm:p-5 lg:col-span-5">
              <div className="flex flex-col items-center">
                <div className="mb-3">
                  <MiniVoxelCube
                    topKey="enchanting_table_top"
                    sideKey="enchanting_table_side"
                    size={54}
                  />
                </div>
                <span className="font-pixel text-[8px] tracking-widest text-[#d8b4fe]">
                  SLOTTED SKILL TOMES
                </span>
                <div className="mt-2 border-2 border-[#c084fc] bg-[#361e59] px-4 py-2 shadow-[0_0_16px_rgba(192,132,252,0.4)]">
                  <div className="font-pixel text-xs text-[#ffe875]">{slottedSkill}</div>
                  <div className="mt-1 font-mc text-sm text-[#e9d5ff]">
                    {slottedEnchant ? `✦ ${slottedEnchant.title}` : 'Unenchanted · Choose a Rune →'}
                  </div>
                </div>
              </div>

              {/* Classic Item + Lapis Lazuli Dual Slots */}
              <div className="mt-5 flex items-center justify-center gap-3">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center border-2 border-t-[#373737] border-l-[#373737] border-r-white border-b-white bg-[#8b8b8b] shadow-inner">
                    <Sparkles className="h-6 w-6 text-[#e879f9]" />
                  </div>
                  <span className="mt-1 font-pixel text-[7px] text-white/70">SKILL</span>
                </div>
                <span className="font-pixel text-xs text-white/50">+</span>
                <div className="flex flex-col items-center">
                  <div className="relative flex h-12 w-12 items-center justify-center border-2 border-t-[#373737] border-l-[#373737] border-r-white border-b-white bg-[#8b8b8b]">
                    {/* Crisp pixel Lapis Lazuli gem */}
                    <svg width="26" height="26" viewBox="0 0 16 16" shapeRendering="crispEdges">
                      <rect x="4" y="2" width="8" height="12" fill="#1d4ed8" />
                      <rect x="2" y="4" width="12" height="8" fill="#2563eb" />
                      <rect x="4" y="4" width="6" height="6" fill="#60a5fa" />
                      <rect x="5" y="4" width="3" height="2" fill="#bfdbfe" />
                    </svg>
                    <span className="absolute bottom-0.5 right-1 font-pixel text-[8px] text-white drop-shadow-[1px_1px_0_#000]">
                      64
                    </span>
                  </div>
                  <span className="mt-1 font-pixel text-[7px] text-[#93c5fd]">LAPIS</span>
                </div>
              </div>
            </div>

            {/* Right Pane: 3 Classic Minecraft Rune Enchantment Bars */}
            <div className="flex min-w-0 flex-col justify-between gap-2.5 lg:col-span-7">
              {SKILL_ENCHANT_TIERS.map((tier, idx) => {
                const isApplied = slottedEnchant?.id === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    data-mc-material="obsidian"
                    data-mc-label={`Enchant ${slottedSkill} with ${tier.title}`}
                    onClick={(e) => handleApplyEnchant(tier, e)}
                    className={`group flex flex-col justify-between border-[3px] p-3.5 text-left transition-all ${
                      isApplied
                        ? 'border-[#d8b4fe] bg-[#3b1f63] text-white shadow-[0_0_18px_rgba(192,132,252,0.4)]'
                        : 'border-[#4f3d29] bg-[#9c8665] text-[#2b1e10] shadow-[inset_2px_2px_0_rgba(255,255,255,0.28),inset_-2px_-2px_0_rgba(0,0,0,0.35)] hover:border-[#e9d5ff] hover:bg-[#5c3d82] hover:text-white'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-black/50 bg-[#2d1b45] font-pixel text-[9px] text-[#e9d5ff]">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="font-pixel text-[10px] leading-snug">
                            {tier.title}{' '}
                            {isApplied && (
                              <span className="ml-1 text-[8px] text-[#7dff6b]">[ACTIVE]</span>
                            )}
                          </div>
                          <div
                            className={`mt-0.5 font-mc text-sm ${
                              isApplied
                                ? 'text-[#d8b4fe]'
                                : 'text-[#4a3721] group-hover:text-[#e9d5ff]'
                            }`}
                          >
                            {tier.runes}
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <span className="font-pixel text-xs text-[#7dff4d] drop-shadow-[1px_1px_0_#000]">
                          {tier.cost}
                        </span>
                        <div
                          className={`font-pixel text-[7px] ${
                            isApplied ? 'text-white/75' : 'text-[#3b2c1a] group-hover:text-white/75'
                          }`}
                        >
                          XP LVL
                        </div>
                      </div>
                    </div>

                    <p
                      className={`mt-2 font-body text-xs leading-relaxed ${
                        isApplied ? 'text-white/90' : 'text-[#291d10]/90 group-hover:text-white/90'
                      }`}
                    >
                      {tier.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Categorized Skill Inventory Chests (Click any skill to load it into the Enchanting Table!) */}
          <div className="mt-6 border-t-2 border-[#7c7c7c] pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-pixel text-[10px] uppercase text-[#262626]">
                Skill Inventory — Click Any Skill to Enchant ({totalSkills} Skills)
              </span>

              <div className="flex flex-wrap gap-1.5">
                {PROFILE.skills.map((group, idx) => (
                  <button
                    key={group.index}
                    type="button"
                    data-mc-material={group.material}
                    data-mc-label={group.domain}
                    onClick={() => {
                      mcAudio.playClick();
                      setActiveDomainIdx(idx);
                      setSlottedSkill(group.skills[0]);
                    }}
                    className={`mc-btn px-2.5 py-1.5 font-pixel text-[8px] sm:text-[9px] ${
                      activeDomainIdx === idx ? 'mc-btn-emerald' : ''
                    }`}
                  >
                    {group.index} · {group.domain.split(' ')[0].replace(/,$/, '')}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-2 border-t-[#373737] border-l-[#373737] border-r-white border-b-white bg-[#171d1b] p-4 text-white">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2">
                <h4
                  className="font-pixel text-xs sm:text-sm"
                  style={{ color: activeGroup.accentColor }}
                >
                  {activeGroup.domain}
                </h4>
                <span className="font-mc text-sm text-white/75">{activeGroup.tagline}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
                {activeGroup.skills.map((skill) => {
                  const isSlotted = slottedSkill === skill;
                  const applied = enchantedMap[skill];
                  return (
                    <button
                      key={skill}
                      type="button"
                      data-mc-material={activeGroup.material}
                      data-mc-label={`Select ${skill} for Enchanting`}
                      onClick={() => {
                        mcAudio.playClick();
                        setSlottedSkill(skill);
                        if (window.innerWidth < 768) {
                          altarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className={`mc-enchant-slot group relative flex flex-col items-center justify-center border-2 px-2.5 py-3 text-center transition-all ${
                        isSlotted
                          ? 'scale-[1.03] border-[#ffe875] bg-[#361f54] shadow-[0_0_16px_rgba(192,132,252,0.45)]'
                          : applied
                          ? 'border-[#a855f7] bg-[#281a3d] hover:border-[#ffe875]'
                          : 'border-[#4d535c] bg-[#262d33] hover:border-[#c084fc] hover:bg-[#2f2342]'
                      }`}
                    >
                      <span
                        className="mb-1.5 h-2.5 w-2.5 border border-black"
                        style={{
                          backgroundColor: applied ? '#d8b4fe' : activeGroup.accentColor,
                        }}
                      />
                      <span className="font-mc text-sm leading-tight text-white">{skill}</span>
                      <span
                        className={`mt-0.5 font-pixel text-[7px] ${
                          applied ? 'text-[#e879f9]' : 'text-white/45'
                        }`}
                      >
                        {applied ? `✦ TIER ${applied.tierRoman}` : 'CLICK TO ENCHANT'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* PART 2: INTERACTIVE 3x3 ENGINEERING CRAFTING TABLE                */}
        {/* ================================================================= */}
        <div
          data-mc-material="crafting_table"
          data-mc-label="3x3 Crafting Workbench"
          className="border-4 border-[#1b1b20] bg-[#c6c6c6] p-4 text-[#262626] shadow-[inset_3px_3px_0_#ffffff,inset_-3px_-3px_0_#555555,0_12px_0_rgba(0,0,0,0.7)] sm:p-5"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#7c7c7c] pb-3">
            <div className="flex items-center gap-2">
              <Hammer className="h-4 w-4 text-[#3b2917]" />
              <h3 className="font-pixel text-[11px] uppercase text-[#212121]">
                3×3 Engineering Crafting Workbench
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CRAFTING_RECIPES.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  data-mc-material="oak_planks"
                  data-mc-label={`Craft ${r.output}`}
                  onClick={(e) => handleSelectRecipe(i, e)}
                  className={`mc-btn px-3 py-1.5 font-pixel text-[8px] sm:text-[9px] ${
                    selectedRecipeIdx === i ? 'mc-btn-emerald' : ''
                  }`}
                >
                  {i + 1}. {r.output.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <div className="mx-auto grid max-w-[280px] grid-cols-3 gap-1.5 sm:max-w-[300px]">
                {recipe.grid.map((ingredient, i) => (
                  <div
                    key={`${recipe.id}-${i}`}
                    data-mc-material={i % 2 === 0 ? 'emerald_ore' : 'moss'}
                    data-mc-label={`Ingredient: ${ingredient}`}
                    className="flex h-[64px] items-center justify-center border-2 border-t-[#373737] border-l-[#373737] border-r-white border-b-white bg-[#8b8b8b] p-1.5 text-center transition-colors hover:bg-[#9c9c9c]"
                  >
                    <span className="font-pixel text-[8px] leading-tight text-white drop-shadow-[1px_1px_0_#000] sm:text-[9px]">
                      {ingredient}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center md:col-span-2">
              <div className="rotate-90 font-pixel text-xl text-[#4a4a4a] md:rotate-0 md:text-3xl">
                ➜
              </div>
            </div>

            <div className="min-w-0 md:col-span-5">
              <div className="border-2 border-t-[#373737] border-l-[#373737] border-r-white border-b-white bg-[#231936] p-4 text-white shadow-[inset_0_0_24px_rgba(168,85,247,0.35)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#a86eff] bg-[#36205c]">
                    <EmeraldPixelIcon size={28} />
                  </div>
                  <div>
                    <span className="font-pixel text-[8px] uppercase text-[#c799ff]">
                      Crafted Result · {recipe.badge}
                    </span>
                    <h4 className="mt-1 font-pixel text-xs text-[#ffe875]">{recipe.output}</h4>
                  </div>
                </div>
                <p className="mt-3 font-body text-xs leading-relaxed text-white/90 sm:text-sm">
                  {recipe.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2 Mineable Stronghold Bonus Blocks */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <MineableRelicBlock
            id="relic-jungle-moss"
            material="moss"
            label="Stronghold Moss Block"
            rewardTitle="3D & Motion Craft"
            rewardDetail="Fluent in Three.js / WebGL, Tailwind CSS, Angular, React, Vue & Nuxt 3."
          />
          <MineableRelicBlock
            id="relic-jungle-chest"
            material="chest"
            label="Hidden DevOps Chest"
            rewardTitle="Full-Lifecycle Ownership"
            rewardDetail="CI/CD pipelines, GitLab/GitHub, Jira Agile, Twilio & AI-assisted workflows."
          />
        </div>
      </div>
    </section>
  );
};
