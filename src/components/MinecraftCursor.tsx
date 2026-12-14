import React, { useEffect, useRef, useState } from 'react';
import { useMinecraftGame } from '../context/MinecraftGameContext';
import { CursorToolIcon } from '../utils/mcIcons';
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
  const [isClickable, setIsClickable] = useState(false);

  useEffect(() => {
    const update = () => {
      const fine = window.matchMedia('(pointer: fine)').matches;
      setIsPointerFine(fine && window.innerWidth >= 768);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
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

      setIsClickable(Boolean(target.closest('a, button, [role="button"], [data-mineable="true"]')));

      const matEl = target.closest('[data-mc-material]') as HTMLElement | null;
      if (matEl) {
        const mat = matEl.getAttribute('data-mc-material') as McMaterial | null;
        const lbl = matEl.getAttribute('data-mc-label') || undefined;
        if (mat) {
          setHoverInfo(mat, lbl);
          return;
        }
      }

      if (target.tagName !== 'CANVAS') {
        const biome = BIOMES.find((b) => b.id === activeBiome) ?? BIOMES[0];
        setHoverInfo(biome.surfaceMaterial, `${biome.name}`);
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
      className="pointer-events-none fixed left-0 top-0 z-[150] will-change-transform transition-opacity duration-100"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/*
        Pixel-exact hotspot alignment:
        CursorToolIcon draws the striking tip at SVG pixel (1, 1) of a 16x16 grid.
        At 36x36px, (1, 1) is at (2.25px, 2.25px), so -left-[2px] -top-[2px] places
        the actual tool tip dead-center on (clientX, clientY) with ZERO gap!
      */}
      <div
        className={`relative -left-[2px] -top-[2px] drop-shadow-[2px_3px_0_rgba(0,0,0,0.85)] transition-transform duration-75 ${
          isSwinging ? 'mc-cursor-swing' : ''
        }`}
        style={{
          transformOrigin: '80% 80%',
          transform: !isSwinging && isClickable ? 'scale(1.08)' : undefined,
        }}
      >
        <CursorToolIcon tool={effectiveTool} size={36} />
      </div>

      {/* Sleek compact Minecraft tool tag tucked under handle */}
      <div
        className={`pointer-events-none mt-0.5 flex items-center gap-1.5 whitespace-nowrap border-2 border-[#16161c] bg-[#120b1d]/92 px-2 py-0.5 shadow-[2px_2px_0_rgba(0,0,0,0.85)] ${
          flipLeft ? '-translate-x-full -ml-1' : 'ml-6'
        }`}
      >
        <span
          className="font-pixel text-[8px] tracking-wider uppercase"
          style={{ color: toolMeta.color }}
        >
          {manualTool ? `${toolMeta.label} ★` : toolMeta.label}
        </span>
        <span className="text-[8px] text-white/35">·</span>
        <span className="font-mc text-[12px] leading-none text-white/90">
          {hoveredLabel || spec.label}
        </span>
      </div>
    </div>
  );
};
