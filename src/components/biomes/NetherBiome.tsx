import React, { useMemo, useRef, useState } from 'react';
import { ExternalLink, Flame, Server } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MiniVoxelCube } from '../MiniVoxelCube';
import { MineableRelicBlock } from '../MineableRelicBlock';
import { getMaterialSpec } from '../../utils/mcMaterials';
import { getTextureDataUrl } from '../../utils/mcTextures';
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
  const [selectedId, setSelectedId] = useState<string>(PROFILE.projects[0].id);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return PROFILE.projects;
    return PROFILE.projects.filter((p) => p.category === filter);
  }, [filter]);

  const activeProject =
    visibleProjects.find((p) => p.id === selectedId) ?? visibleProjects[0] ?? PROFILE.projects[0];

  const activeSpec = getMaterialSpec(activeProject.material);

  return (
    <section
      id="biome-nether"
      data-biome="nether"
      data-mc-material="netherrack"
      data-mc-label="The Nether Fortress"
      className="pointer-events-none relative px-4 py-24 sm:px-8"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-6xl">
        {/* Biome Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            data-mc-material="obsidian"
            data-mc-label="Nether Portal Sign"
            className="mc-hud-panel flex items-center gap-4 border-[#ff7a45]/50 px-5 py-3"
          >
            <MiniVoxelCube topKey="obsidian" sideKey="portal" size={38} />
            <div>
              <p className="font-pixel text-[9px] tracking-widest text-[#ff7a45]">
                BIOME 05 · THE NETHER FORTRESS
              </p>
              <h2 className="mt-1 font-pixel text-lg text-white sm:text-2xl">
                REALM SELECTOR · SHIPPED WORK
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                data-mc-material="nether_bricks"
                data-mc-label={`Filter: ${cat}`}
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

        {/* Authentic Minecraft Multiplayer Server / Realm Browser */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Server List */}
          <div className="border-4 border-[#2b141a] bg-[#12090c]/92 p-3 shadow-[0_12px_0_rgba(0,0,0,0.75)] lg:col-span-5">
            <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2 px-1">
              <span className="inline-flex items-center gap-1.5 font-pixel text-[9px] text-[#ff9f43]">
                <Server className="h-3.5 w-3.5" />
                <span>PRODUCTION REALMS ({visibleProjects.length})</span>
              </span>
              <span className="font-mc text-xs text-[#7dff6b]">ONLINE · 20 TPS</span>
            </div>

            <div className="space-y-2">
              {visibleProjects.map((proj) => {
                const isSelected = activeProject.id === proj.id;
                const tex = getTextureDataUrl(getMaterialSpec(proj.material).textureKey);
                return (
                  <button
                    key={proj.id}
                    type="button"
                    data-mc-material={proj.material}
                    data-mc-label={proj.title}
                    onClick={() => {
                      mcAudio.playClick();
                      setSelectedId(proj.id);
                      if (window.innerWidth < 1024) {
                        previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                      }
                    }}
                    className={`flex w-full items-center gap-3 border-2 p-2.5 text-left transition-all ${
                      isSelected
                        ? 'border-[#ff9f43] bg-[#2e1418] shadow-[inset_0_0_16px_rgba(255,122,69,0.25)]'
                        : 'border-white/10 bg-[#1a0d11]/90 hover:border-white/45 hover:bg-[#241116]'
                    }`}
                  >
                    <div
                      className="h-11 w-11 shrink-0 border-2 border-black"
                      style={{
                        backgroundImage: `url(${tex})`,
                        backgroundSize: 'cover',
                        imageRendering: 'pixelated',
                      }}
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-pixel text-[10px] text-white">
                          {proj.title}
                        </span>
                        {/* Authentic 5-bar green Minecraft Server Ping */}
                        <div className="flex shrink-0 items-end gap-[2px]" aria-hidden="true">
                          {[4, 6, 8, 10, 12].map((h, i) => (
                            <span
                              key={i}
                              className="w-[3px] bg-[#5ee84b]"
                              style={{ height: h }}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-0.5 truncate font-mc text-sm text-white/70">
                        {proj.subtitle}
                      </p>
                      <div className="mt-0.5 flex items-center gap-2 font-pixel text-[7px] text-white/50">
                        <span style={{ color: proj.accentColor }}>{proj.category}</span>
                        <span>·</span>
                        <span>{proj.year}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Realm World Preview Panel */}
          <div
            ref={previewRef}
            data-mc-material={activeProject.material}
            data-mc-label={activeProject.title}
            className="flex flex-col justify-between border-4 border-[#4d1e2b] bg-[#140a0e]/95 p-4 shadow-[0_12px_0_rgba(0,0,0,0.75)] sm:p-6 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span
                    className="border border-black px-2 py-0.5 font-pixel text-[9px] text-black"
                    style={{ backgroundColor: activeProject.accentColor }}
                  >
                    REALM #{activeProject.index} · {activeProject.category}
                  </span>
                  {activeProject.featured && (
                    <span className="inline-flex items-center gap-1 font-pixel text-[8px] text-[#ff9f43]">
                      <Flame className="h-3 w-3" />
                      FLAGSHIP
                    </span>
                  )}
                </div>
                <span className="font-pixel text-[9px] text-[#ffe875]">{activeProject.year}</span>
              </div>

              <h3 className="mt-4 font-pixel text-base leading-snug text-white sm:text-xl">
                {activeProject.title}
              </h3>
              <p className="mt-1 font-mc text-lg" style={{ color: activeProject.accentColor }}>
                {activeProject.subtitle}
              </p>
              <p className="mt-1 font-mc text-sm text-white/65">
                {activeProject.role} · {activeProject.company} · Dimension Block: {activeSpec.label}
              </p>

              <p className="mt-4 font-body text-sm leading-relaxed text-white/85">
                {activeProject.summary}
              </p>

              <div className="mt-5">
                <h4 className="font-pixel text-[9px] tracking-wider text-[#ff9f43] uppercase">
                  Key Achievements &amp; Shipped Impact
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {activeProject.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 font-body text-xs leading-relaxed text-white/85 sm:text-sm"
                    >
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 border border-black"
                        style={{ backgroundColor: activeProject.accentColor }}
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/20 bg-[#261219] px-2.5 py-1 font-mc text-sm text-white/95"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                {activeProject.url ? (
                  <a
                    href={activeProject.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => mcAudio.playClick()}
                    className="mc-btn mc-btn-emerald inline-flex items-center gap-2 px-5 py-2.5 font-pixel text-[10px]"
                  >
                    <span>JOIN SERVER · VISIT LIVE</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mc text-base text-white/65">
                    Enterprise Multi-App Production Suite
                  </span>
                )}

                <span className="font-mc text-sm text-white/50">
                  {PROFILE.projects.length} Shipped Production Products
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2 Mineable Nether Relics (Hoe on Nether Wart, Shovel on Soul Sand) */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <MineableRelicBlock
            id="relic-nether-wart"
            material="wart"
            label="Nether Wart Cluster"
            rewardTitle="Ruby on Rails Delivery"
            rewardDetail="Built end-to-end LinkScout.com MVC features, ActiveRecord models & deployments."
          />
          <MineableRelicBlock
            id="relic-nether-soulsand"
            material="soulsand"
            label="Fortress Soul Sand"
            rewardTitle="Native Kotlin Android"
            rewardDetail="Built Big Bliss & bilingual IPC Android apps with Kotlin, Retrofit & Glide."
          />
        </div>
      </div>
    </section>
  );
};
