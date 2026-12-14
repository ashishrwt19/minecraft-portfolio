import React, { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Flame, X } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../../data/profile';
import { BreakableBlock } from '../BreakableBlock';
import { MiniVoxelCube } from '../MiniVoxelCube';
import { getMaterialSpec } from '../../utils/mcMaterials';
import { mcAudio } from '../../utils/mcAudio';

const CATEGORIES = [
  'All',
  'Product & Mobile',
  'Enterprise Web',
  'Full-Stack Web',
  'Frontend & Mobile',
] as const;

export const NetherBiome: React.FC = () => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [inspectProject, setInspectProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return PROFILE.projects;
    return PROFILE.projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section
      id="biome-nether"
      data-biome="nether"
      data-mc-material="netherrack"
      data-mc-label="The Nether Fortress"
      className="relative px-4 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Biome Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <BreakableBlock
            id="nether-biome-header"
            material="obsidian"
            label="Nether Portal Plaque"
            texturedBorder
            className="p-1.5 shadow-[0_8px_0_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center gap-4 border-2 border-[#4d1e2b] bg-[#1a0b10]/94 px-5 py-3">
              <MiniVoxelCube topKey="obsidian" sideKey="portal" size={38} />
              <div>
                <p className="font-pixel text-[9px] tracking-widest text-[#ff7a45]">
                  BIOME 05 · THE NETHER FORTRESS
                </p>
                <h2 className="mt-1 font-pixel text-lg text-white sm:text-2xl">
                  SHIPPED PRODUCTION REALMS
                </h2>
              </div>
            </div>
          </BreakableBlock>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  mcAudio.playClick();
                  setFilter(cat);
                }}
                className={`mc-btn px-2.5 py-1.5 font-pixel text-[8px] sm:text-[9px] ${
                  filter === cat ? 'mc-btn-nether' : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleProjects.map((proj) => {
            const matSpec = getMaterialSpec(proj.material);
            return (
              <BreakableBlock
                key={proj.id}
                id={`nether-project-${proj.id}`}
                material={proj.material}
                label={proj.title}
                texturedBorder
                tilt3d
                className="p-2 shadow-[0_10px_0_rgba(0,0,0,0.7)]"
              >
                <div className="flex h-full flex-col justify-between border-4 border-[#2b141a] bg-[#140b0e]/94 p-5 sm:p-6">
                  <div>
                    {/* Top Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="border border-black px-2 py-0.5 font-pixel text-[9px] text-black"
                          style={{ backgroundColor: proj.accentColor }}
                        >
                          #{proj.index} · {proj.category}
                        </span>
                        {proj.featured && (
                          <span className="inline-flex items-center gap-1 font-pixel text-[8px] text-[#ff9f43]">
                            <Flame className="h-3 w-3" />
                            FEATURED
                          </span>
                        )}
                      </div>
                      <span className="font-pixel text-[9px] text-white/65">{proj.year}</span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="mt-3 font-pixel text-sm leading-snug text-white sm:text-base">
                      {proj.title}
                    </h3>
                    <p
                      className="mt-1 font-mc text-base"
                      style={{ color: proj.accentColor }}
                    >
                      {proj.subtitle}
                    </p>
                    <p className="mt-0.5 font-mc text-xs text-white/60">
                      {proj.role} · {proj.company} · Block: {matSpec.label}
                    </p>

                    {/* Summary */}
                    <p className="mt-3 font-body text-xs leading-relaxed text-white/85 sm:text-sm">
                      {proj.summary}
                    </p>

                    {/* Key Highlights Preview */}
                    <ul className="mt-3 space-y-1.5">
                      {proj.highlights.slice(0, 2).map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 font-body text-xs text-white/75"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0"
                            style={{ backgroundColor: proj.accentColor }}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    {/* Individually Breakable Tech Stack Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {proj.stack.map((tech, tIdx) => (
                        <BreakableBlock
                          key={`${proj.id}-${tech}`}
                          id={`nether-proj-${proj.id}-tech-${tIdx}`}
                          material={proj.material}
                          label={`${tech} Block`}
                          compactGhost
                        >
                          <span className="inline-block border border-white/20 bg-[#241319] px-2 py-0.5 font-mc text-xs text-white/90">
                            {tech}
                          </span>
                        </BreakableBlock>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          mcAudio.playClick();
                          setInspectProject(proj);
                        }}
                        className="mc-btn mc-btn-nether flex items-center gap-1.5 px-3 py-1.5 font-pixel text-[9px]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>INSPECT QUEST</span>
                      </button>

                      {proj.url && (
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => mcAudio.playClick()}
                          className="mc-btn flex items-center gap-1.5 px-3 py-1.5 font-pixel text-[9px]"
                        >
                          <span>VISIT LIVE</span>
                          <ExternalLink className="h-3.5 w-3.5 text-[#ffda66]" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </BreakableBlock>
            );
          })}
        </div>
      </div>

      {/* MINECRAFT BOOK & QUILL PROJECT INSPECTOR MODAL */}
      {inspectProject && (
        <div
          data-no-break="true"
          className="fixed inset-0 z-[105] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setInspectProject(null)}
        >
          <div
            className="w-full max-w-2xl border-4 border-[#3a2614] bg-[#f4e7c5] p-6 text-[#2b1e12] shadow-[inset_0_0_0_4px_#d9c391,0_14px_0_rgba(0,0,0,0.8)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b-2 border-[#b59d6d] pb-3">
              <div>
                <p className="font-pixel text-[9px] text-[#8a3c16]">
                  BOOK &amp; QUILL · QUEST #{inspectProject.index} · {inspectProject.year}
                </p>
                <h3 className="mt-1 font-pixel text-sm text-[#1f140a] sm:text-base">
                  {inspectProject.title}
                </h3>
                <p className="mt-1 font-mc text-base text-[#6e4b26]">
                  {inspectProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectProject(null)}
                className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#3a2614] bg-[#8f3822] text-white hover:bg-[#b54528]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap gap-3 font-mc text-sm text-[#4f3820]">
                <span>
                  <strong>Role:</strong> {inspectProject.role}
                </span>
                <span>·</span>
                <span>
                  <strong>Organization:</strong> {inspectProject.company}
                </span>
              </div>

              <p className="font-body text-sm leading-relaxed text-[#2b1e12]">
                {inspectProject.summary}
              </p>

              <div>
                <h4 className="font-pixel text-[10px] uppercase text-[#7a3114]">
                  Key Engineering &amp; Product Milestones
                </h4>
                <ul className="mt-2 space-y-2">
                  {inspectProject.highlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-2 font-body text-sm text-[#2b1e12]">
                      <span className="mt-1.5 h-2 w-2 shrink-0 bg-[#8a3c16]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {inspectProject.stack.map((s) => (
                  <span
                    key={s}
                    className="border-2 border-[#7a613b] bg-[#e6d5ab] px-2.5 py-0.5 font-mc text-sm text-[#2b1e12]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#b59d6d] pt-4">
              {inspectProject.url ? (
                <a
                  href={inspectProject.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mc-btn mc-btn-emerald inline-flex items-center gap-2 px-4 py-2 font-pixel text-[10px]"
                >
                  <span>LAUNCH LIVE PLATFORM</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="font-mc text-sm text-[#6e4b26]">Internal / Multi-App Suite</span>
              )}
              <button
                type="button"
                onClick={() => setInspectProject(null)}
                className="mc-btn px-4 py-2 font-pixel text-[10px]"
              >
                CLOSE BOOK
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
