import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useMinecraftGame } from '../context/MinecraftGameContext';
import { getMaterialSpec, type McMaterial } from '../utils/mcMaterials';
import { getCrackStageDataUrl, getTextureDataUrl } from '../utils/mcTextures';
import { mcAudio } from '../utils/mcAudio';

interface MineableRelicBlockProps {
  id: string;
  material: McMaterial;
  label: string;
  rewardTitle: string;
  rewardDetail: string;
  className?: string;
}

/**
 * Purposeful interactive mineable Minecraft block.
 * Players hold or click to crack (stages 0-9) and shatter it open to reveal
 * bonus lore, XP, and loot — without making core resume text disappear!
 */
export const MineableRelicBlock: React.FC<MineableRelicBlockProps> = ({
  id,
  material,
  label,
  rewardTitle,
  rewardDetail,
  className = '',
}) => {
  const { brokenIds, breakBlock, respawnBlock, triggerSwing, stopSwing, spawnParticles, gameMode } =
    useMinecraftGame();

  const isMined = brokenIds.has(id);
  const spec = getMaterialSpec(material);
  const texUrl = useMemo(() => getTextureDataUrl(spec.textureKey), [spec.textureKey]);

  const [progress, setProgress] = useState(0);
  const [shaking, setShaking] = useState(false);

  const holdingRef = useRef(false);
  const startTimeRef = useRef(0);
  const baseRef = useRef(0);
  const lastSoundRef = useRef(0);
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const minedAtRef = useRef<number>(0);

  useEffect(() => {
    if (!isMined) {
      setProgress(0);
      baseRef.current = 0;
    }
  }, [isMined]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const hitFeedback = (x: number, y: number) => {
    mcAudio.playHit(spec.soundGroup);
    setShaking(true);
    window.setTimeout(() => setShaking(false), 100);
    spawnParticles({ x, y, colors: spec.particleColors });
  };

  const finishBreak = (x: number, y: number) => {
    minedAtRef.current = performance.now();
    baseRef.current = 0;
    setProgress(0);
    breakBlock({ id, material, label, clientX: x, clientY: y });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || isMined) return;
    e.stopPropagation();

    posRef.current = { x: e.clientX, y: e.clientY };

    if (e.shiftKey || gameMode === 'creative') {
      triggerSwing(false);
      finishBreak(e.clientX, e.clientY);
      return;
    }

    holdingRef.current = true;
    startTimeRef.current = performance.now();
    lastSoundRef.current = startTimeRef.current;
    triggerSwing(true);
    hitFeedback(e.clientX, e.clientY);

    const startVal = baseRef.current;
    const loop = (now: number) => {
      if (!holdingRef.current) return;
      const elapsed = now - startTimeRef.current;
      const next = Math.min(1, startVal + elapsed / spec.breakMs);
      setProgress(next);

      if (now - lastSoundRef.current > 150 && next < 1) {
        lastSoundRef.current = now;
        hitFeedback(posRef.current.x, posRef.current.y);
      }

      if (next >= 1) {
        holdingRef.current = false;
        stopSwing();
        finishBreak(posRef.current.x, posRef.current.y);
        return;
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    const onUp = () => {
      if (!holdingRef.current) return;
      holdingRef.current = false;
      stopSwing();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const elapsed = performance.now() - startTimeRef.current;
      if (elapsed < 180) {
        const next = Math.min(1, baseRef.current + 1 / spec.hitsToBreak + 0.03);
        baseRef.current = next;
        setProgress(next);
        if (next >= 1) {
          finishBreak(posRef.current.x, posRef.current.y);
        }
      } else {
        baseRef.current = progress;
      }
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  if (isMined) {
    return (
      <div
        key={`${id}-unlocked`}
        data-mc-material={material}
        data-mc-label={`Unlocked: ${rewardTitle}`}
        className={`flex w-full min-w-0 items-center justify-between gap-2.5 border-2 border-[#5ee84b]/80 bg-[#0d1f12]/94 px-3 py-2.5 text-left shadow-[0_4px_0_rgba(0,0,0,0.65)] ${className}`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#5ee84b] bg-[#16381c] text-[#7dff6b]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-pixel text-[8px] uppercase text-[#7dff6b]">
              UNLOCKED · {rewardTitle}
            </div>
            <div className="mt-0.5 font-mc text-sm leading-tight text-white/95">
              {rewardDetail}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (performance.now() - minedAtRef.current < 350) return;
            respawnBlock(id);
          }}
          title="Place block back"
          className="mc-btn shrink-0 px-2 py-1 font-pixel text-[7px] text-white/90 hover:text-[#7dff6b]"
        >
          ↺
        </button>
      </div>
    );
  }

  const crackStage = progress > 0.04 ? Math.min(9, Math.floor(progress * 10)) : -1;
  const crackUrl = crackStage >= 0 ? getCrackStageDataUrl(crackStage) : null;

  return (
    <button
      type="button"
      data-mineable="true"
      data-mc-material={material}
      data-mc-label={`Mine ${label}`}
      onPointerDown={handlePointerDown}
      onPointerMove={(e) => {
        posRef.current = { x: e.clientX, y: e.clientY };
      }}
      className={`group relative flex w-full min-w-0 items-center gap-3 border-2 border-white/25 bg-[#12161f]/88 px-3 py-2.5 text-left shadow-[0_4px_0_rgba(0,0,0,0.7)] backdrop-blur-xs transition-transform hover:border-white/75 ${
        shaking ? 'scale-95 translate-x-[1px]' : ''
      } ${className}`}
    >
      {/* Crisp Textured Block Cube with Crack Overlay */}
      <div
        className="relative h-11 w-11 shrink-0 border-2 border-black shadow-[inset_2px_2px_0_rgba(255,255,255,0.28),inset_-2px_-2px_0_rgba(0,0,0,0.5)]"
        style={{
          backgroundImage: `url(${texUrl})`,
          backgroundSize: 'cover',
          imageRendering: 'pixelated',
        }}
      >
        {crackUrl && (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${crackUrl})`,
              backgroundSize: 'cover',
              imageRendering: 'pixelated',
            }}
          />
        )}
      </div>

      <div className="min-w-0">
        <div className="font-pixel text-[9px] text-white uppercase">{label}</div>
        <div className="mt-0.5 font-mc text-xs text-[#ffe88a]">
          Mine with {spec.tool.toUpperCase()} · +{spec.xpReward} XP
        </div>
      </div>
    </button>
  );
};
