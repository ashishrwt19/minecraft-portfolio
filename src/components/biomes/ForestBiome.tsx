import React from 'react';
import { Award, BookOpen, GraduationCap, Palette } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BreakableBlock } from '../BreakableBlock';
import { MiniVoxelCube } from '../MiniVoxelCube';

export const ForestBiome: React.FC = () => {
  return (
    <section
      id="biome-forest"
      data-biome="forest"
      data-mc-material="dirt"
      data-mc-label="Oak Library Meadow"
      className="relative px-4 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Biome Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <BreakableBlock
            id="forest-biome-header"
            material="bookshelf"
            label="Oak Library Sign"
            texturedBorder
            className="p-1.5 shadow-[0_8px_0_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center gap-4 border-2 border-[#291b0f] bg-[#1a130c]/92 px-5 py-3">
              <MiniVoxelCube topKey="oak_planks" sideKey="bookshelf" size={38} />
              <div>
                <p className="font-pixel text-[9px] tracking-widest text-[#f5d24c]">
                  BIOME 02 · OAK LIBRARY VILLAGE
                </p>
                <h2 className="mt-1 font-pixel text-lg text-white sm:text-2xl">
                  ORIGIN, LORE &amp; EDUCATION
                </h2>
              </div>
            </div>
          </BreakableBlock>

          <BreakableBlock
            id="forest-wheat-badge"
            material="wheat"
            label="Village Wheat Field"
            compactGhost
          >
            <div className="mc-stone-badge flex items-center gap-2 border-[#c99b26] bg-[#241d0c]/90 px-3.5 py-2 font-mc text-sm text-[#ffe88a]">
              <Palette className="h-4 w-4 text-[#f5d24c]" />
              <span>Awarded “Artist of the Year” · Monochrome Sketchbook Roots</span>
            </div>
          </BreakableBlock>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Lore Chronicle Book */}
          <div className="lg:col-span-7">
            <BreakableBlock
              id="forest-about-book"
              material="oak_planks"
              label="Origin Chronicle Plank"
              texturedBorder
              tilt3d
              className="h-full p-2 shadow-[0_10px_0_rgba(0,0,0,0.6)]"
            >
              <div className="flex h-full flex-col justify-between border-4 border-[#362415] bg-[#17120e]/92 p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-2 font-pixel text-[10px] text-[#f5d24c]">
                    <BookOpen className="h-4 w-4" />
                    <span>CHRONICLE OF THE BUILDER</span>
                  </div>
                  <h3 className="mt-3 font-pixel text-base leading-relaxed text-white sm:text-lg">
                    {PROFILE.about.heading}
                  </h3>

                  <div className="mt-4 space-y-4 font-body text-sm leading-relaxed text-white/85 sm:text-base">
                    {PROFILE.about.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>

                {/* Mineable Craft Pillars (Uses Shovel, Hoe, Pickaxe) */}
                <div className="mt-6 grid grid-cols-3 gap-2.5">
                  <BreakableBlock
                    id="forest-pillar-art"
                    material="hay"
                    label="Visual Composition Hay"
                    compactGhost
                  >
                    <div className="border-2 border-[#b58d22]/70 bg-[#241c0d] p-2.5 text-center">
                      <div className="font-pixel text-[9px] text-[#f5d24c]">FINE ARTS</div>
                      <div className="mt-1 font-mc text-xs text-white/80">Contrast &amp; Eye</div>
                    </div>
                  </BreakableBlock>

                  <BreakableBlock
                    id="forest-pillar-arch"
                    material="stone"
                    label="Architecture Stone"
                    compactGhost
                  >
                    <div className="border-2 border-white/25 bg-[#1b2029] p-2.5 text-center">
                      <div className="font-pixel text-[9px] text-[#4aedd9]">POLYGLOT</div>
                      <div className="mt-1 font-mc text-xs text-white/80">6+ Stacks Shipped</div>
                    </div>
                  </BreakableBlock>

                  <BreakableBlock
                    id="forest-pillar-po"
                    material="grass"
                    label="Product Ownership Grass"
                    compactGhost
                  >
                    <div className="border-2 border-[#5da134]/70 bg-[#132111] p-2.5 text-center">
                      <div className="font-pixel text-[9px] text-[#7dff6b]">LEAD + PO</div>
                      <div className="mt-1 font-mc text-xs text-white/80">AI-Era Modules</div>
                    </div>
                  </BreakableBlock>
                </div>
              </div>
            </BreakableBlock>
          </div>

          {/* Enchanted Education Bookshelves */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {PROFILE.education.map((edu, idx) => (
              <BreakableBlock
                key={edu.degree}
                id={`forest-edu-${idx}`}
                material={edu.material}
                label={edu.degree}
                texturedBorder
                tilt3d
                className="p-2 shadow-[0_8px_0_rgba(0,0,0,0.6)]"
              >
                <div className="border-4 border-[#2b1e14] bg-[#161217]/92 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 border border-[#a86eff]/60 bg-[#291742] px-2.5 py-1 font-pixel text-[9px] text-[#d6b3ff]">
                      {idx === 0 ? (
                        <GraduationCap className="h-3.5 w-3.5" />
                      ) : (
                        <Award className="h-3.5 w-3.5" />
                      )}
                      <span>{edu.period}</span>
                    </span>
                    <span className="font-mc text-xs text-[#f5d24c]">Enchanted Tome</span>
                  </div>

                  <h3 className="mt-3 font-pixel text-xs leading-relaxed text-white sm:text-sm">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 font-mc text-base text-[#7dff6b]">{edu.institution}</p>
                  <p className="mt-2 font-body text-xs leading-relaxed text-white/80 sm:text-sm">
                    {edu.note}
                  </p>
                </div>
              </BreakableBlock>
            ))}

            {/* Breakable Leaf & Dirt Biome Decorative Block */}
            <BreakableBlock
              id="forest-canopy-secret"
              material="leaves"
              label="Forest Canopy Secret"
              texturedBorder
              className="p-1.5"
            >
              <div className="flex items-center justify-between border-2 border-[#2a4f1b] bg-[#101f0d]/90 px-4 py-3">
                <div>
                  <div className="font-pixel text-[9px] text-[#7dff6b]">CANOPY LORE BLOCK</div>
                  <div className="font-mc text-sm text-white/85">
                    Hover here for Diamond Hoe · Mine for +10 XP!
                  </div>
                </div>
                <MiniVoxelCube topKey="oak_leaves" sideKey="oak_leaves" size={28} />
              </div>
            </BreakableBlock>
          </div>
        </div>
      </div>
    </section>
  );
};
