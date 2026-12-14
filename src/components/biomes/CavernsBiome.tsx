import React from 'react';
import { Briefcase, MapPin, Pickaxe } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BreakableBlock } from '../BreakableBlock';
import { MiniVoxelCube } from '../MiniVoxelCube';

export const CavernsBiome: React.FC = () => {
  return (
    <section
      id="biome-caverns"
      data-biome="caverns"
      data-mc-material="deepslate"
      data-mc-label="Deepslate Caverns"
      className="relative px-4 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Biome Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <BreakableBlock
            id="caverns-biome-header"
            material="diamond_ore"
            label="Diamond Cavern Plaque"
            texturedBorder
            className="p-1.5 shadow-[0_8px_0_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center gap-4 border-2 border-[#253642] bg-[#0e141f]/92 px-5 py-3">
              <MiniVoxelCube topKey="diamond_ore" sideKey="diamond_ore" size={38} />
              <div>
                <p className="font-pixel text-[9px] tracking-widest text-[#4aedd9]">
                  BIOME 03 · DEEPSLATE DIAMOND CAVERNS (Y = -58)
                </p>
                <h2 className="mt-1 font-pixel text-lg text-white sm:text-2xl">
                  CAREER MINE SHAFT
                </h2>
              </div>
            </div>
          </BreakableBlock>

          <BreakableBlock
            id="caverns-gravel-vein"
            material="gravel"
            label="Cavern Gravel Pocket"
            compactGhost
          >
            <div className="mc-stone-badge flex items-center gap-2 border-white/20 bg-[#181c24]/90 px-3.5 py-2 font-mc text-sm text-[#4aedd9]">
              <Pickaxe className="h-4 w-4" />
              <span>4 Career Strata · 2021 → Present</span>
            </div>
          </BreakableBlock>
        </div>

        {/* Vertical Mine Shaft Experience Strata */}
        <div className="relative space-y-6">
          {/* Glowing Vertical Mine Rail Spine */}
          <div
            className="pointer-events-none absolute bottom-4 left-5 top-4 hidden w-1 bg-gradient-to-b from-[#4aedd9] via-[#fcee4b] to-[#9e9e9e] opacity-60 md:block"
            aria-hidden="true"
          />

          {PROFILE.experience.map((exp, idx) => (
            <div key={exp.chapter} className="relative md:pl-14">
              {/* Glowing Stratum Node */}
              <div
                className="pointer-events-none absolute left-2.5 top-7 hidden h-6 w-6 items-center justify-center border-2 border-black md:flex"
                style={{
                  backgroundColor: exp.oreColor,
                  boxShadow: `0 0 14px ${exp.oreColor}`,
                }}
                aria-hidden="true"
              >
                <div className="h-2 w-2 bg-white/80" />
              </div>

              <BreakableBlock
                id={`caverns-exp-${idx}`}
                material={exp.material}
                label={`${exp.role} @ ${exp.company}`}
                texturedBorder
                tilt3d
                className="p-2 shadow-[0_10px_0_rgba(0,0,0,0.65)]"
              >
                <div className="border-4 border-[#1b202b] bg-[#0e131c]/94 p-5 sm:p-6">
                  {/* Top Row: Chapter, Stratum Depth, Period */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="border border-black px-2 py-0.5 font-pixel text-[9px] text-black"
                        style={{ backgroundColor: exp.oreColor }}
                      >
                        {exp.chapter} · {exp.depthY}
                      </span>
                      <span className="font-mc text-sm text-white/70">{exp.biomeStratum}</span>
                      {exp.isCurrent && (
                        <span className="animate-pulse border border-[#5ee84b] bg-[#163612] px-2 py-0.5 font-pixel text-[8px] text-[#7dff6b]">
                          ACTIVE QUEST
                        </span>
                      )}
                    </div>
                    <span className="font-pixel text-[10px] text-[#f5d24c]">{exp.period}</span>
                  </div>

                  {/* Role & Company */}
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-pixel text-sm leading-snug text-white sm:text-base">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-3 font-mc text-base text-[#4aedd9]">
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.company}
                      </span>
                      <span className="inline-flex items-center gap-1 text-white/65">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 font-body text-sm leading-relaxed text-white/85">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((hl, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2.5 font-body text-xs leading-relaxed text-white/80 sm:text-sm"
                      >
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 border border-black"
                          style={{ backgroundColor: exp.oreColor }}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Individually Breakable Stack Ore Chips */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.stack.map((tech, tIdx) => (
                      <BreakableBlock
                        key={`${exp.chapter}-${tech}`}
                        id={`caverns-exp-${idx}-tech-${tIdx}`}
                        material={exp.material}
                        label={`${tech} Ore`}
                        compactGhost
                      >
                        <span className="inline-block border-2 border-white/20 bg-[#1a2230] px-2.5 py-1 font-mc text-xs text-white/95 hover:border-[#4aedd9]">
                          {tech}
                        </span>
                      </BreakableBlock>
                    ))}
                  </div>
                </div>
              </BreakableBlock>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
