import React, { useEffect, useRef, useState } from 'react';
import { useMinecraftGame } from '../context/MinecraftGameContext';
import { ToolIcon } from '../utils/mcIcons';
import { getMaterialSpec, type McMaterial } from '../utils/mcMaterials';
import { BIOMES } from '../data/profile';

const TOOL_DISPLAY: Record<string, { label: string; color: string }> = {
  pickaxe: { label: 'PICKAXE', color: '#4aedd9' },
  shovel: { label: 'SHOVEL', color: '#f5d24c' },
  hoe: { label: 'HOE', color: '#6ee854' },
  axe: { label: 'AXE', color: '#f29f58' },
};

export const MinecraftCursor: React.FC = () => {
  const {
    effectiveTool,
    hoveredMaterial,
    hoveredLabel,
    setHoverInfo,
    isSwinging,
    activeBiome,
    manualTool,
  } = useMinecraftGame();

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [flipLeft, setFlipLeft] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsPointerFine(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsPointerFine(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isPointerFine) return;

    const onPointerMove = (e: PointerEvent) => {
      setVisible(true);
      setFlipLeft(e.clientX > window.innerWidth - 230);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const target = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      if (!target) return;

      const matEl = target.closest('[data-mc-material]') as HTMLElement | null;
      if (matEl) {
        const mat = matEl.getAttribute('data-mc-material') as McMaterial | null;
        const lbl = matEl.getAttribute('data-mc-label') || undefined;
        if (mat) {
          setHoverInfo(mat, lbl);
          return;
        }
      }

      // If hovering directly over the 3D world canvas, the 3D raycaster sets hover info.
      // Otherwise fallback to the active biome's surface material so the tool still reflects the biome!
      if (target.tagName !== 'CANVAS') {
        const biome = BIOMES.find((b) => b.id === activeBiome) ?? BIOMES[0];
        setHoverInfo(biome.surfaceMaterial, `${biome.name} Ground`);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [activeBiome, isPointerFine, setHoverInfo]);

  if (!isPointerFine) return null;

  const toolMeta = TOOL_DISPLAY[effectiveTool] ?? TOOL_DISPLAY.pickaxe;
  const spec = getMaterialSpec(hoveredMaterial);

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[120] will-change-transform transition-opacity duration-150"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* Precise crosshair pip at exact (0,0) click origin */}
      <div className="absolute -left-[3px] -top-[3px] h-[6px] w-[6px] border border-black/90 bg-white/95 shadow-[0_0_4px_rgba(0,0,0,0.85)]" />

      {/* Crisp Minecraft Pixel Tool Sprite oriented so head strikes top-left hotspot */}
      <div
        className={`relative -left-[4px] -top-[4px] origin-bottom-right drop-shadow-[2px_3px_0px_rgba(0,0,0,0.85)] transition-transform duration-100 ${
          isSwinging ? 'mc-tool-swing' : ''
        }`}
        style={{
          transform: isSwinging ? undefined : 'scaleX(-1) rotate(8deg)',
        }}
      >
        <ToolIcon tool={effectiveTool} size={42} />
      </div>

      {/* Compact Diegetic Minecraft Hover Tag (auto-flips left near right viewport edge) */}
      <div
        className={`pointer-events-none -mt-2 flex items-center gap-1.5 whitespace-nowrap border-2 border-[#16161c] bg-[#140e1f]/92 px-2 py-0.5 shadow-[2px_2px_0_rgba(0,0,0,0.85)] backdrop-blur-[2px] ${
          flipLeft ? '-translate-x-full -ml-2' : 'ml-8'
        }`}
      >
        <span
          className="font-pixel text-[9px] tracking-wider uppercase"
          style={{ color: toolMeta.color }}
        >
          {manualTool ? `LOCKED ${toolMeta.label}` : toolMeta.label}
        </span>
        <span className="text-[9px] text-white/40">·</span>
        <span className="font-mc text-[11px] text-white/90">
          {hoveredLabel || spec.label}
        </span>
      </div>
    </div>
  );
};
