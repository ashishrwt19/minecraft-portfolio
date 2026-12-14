import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useMinecraftGame } from '../context/MinecraftGameContext';
import { getMaterialSpec, type McMaterial } from '../utils/mcMaterials';
import { getCrackStageDataUrl, getTextureDataUrl } from '../utils/mcTextures';
import { mcAudio } from '../utils/mcAudio';

interface BreakableBlockProps {
  id: string;
  material: McMaterial;
  label?: string;
  className?: string;
  children: React.ReactNode;
  /** Shows subtle Minecraft textured block border frame */
  texturedBorder?: boolean;
  /** Subtle 3D tilt on hover */
  tilt3d?: boolean;
  /** Optional custom click handler when quickly clicking a non-link element */
  onQuickAction?: () => void;
  /** Compact ghost placeholder for small tiles/badges */
  compactGhost?: boolean;
}

export const BreakableBlock: React.FC<BreakableBlockProps> = ({
  id,
  material,
  label,
  className = '',
  children,
  texturedBorder = false,
  tilt3d = false,
  onQuickAction,
  compactGhost = false,
}) => {
  const {
    brokenIds,
    breakBlock,
    respawnBlock,
    triggerSwing,
    stopSwing,
    spawnParticles,
  } = useMinecraftGame();

  const isBroken = brokenIds.has(id);
  const spec = getMaterialSpec(material);

  const [progress, setProgress] = useState(0); // 0..1
  const [shaking, setShaking] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const holdingRef = useRef(false);
  const holdStartRef = useRef(0);
  const baseProgressRef = useRef(0);
  const lastHitSoundRef = useRef(0);
  const pointerPosRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const decayTimerRef = useRef<number | null>(null);
  const elRef = useRef<HTMLDivElement | null>(null);

  const borderTextureUrl = useMemo(
    () => (texturedBorder ? getTextureDataUrl(spec.textureKey) : ''),
    [spec.textureKey, texturedBorder]
  );

  // Reset crack progress whenever this block is restored
  useEffect(() => {
    if (!isBroken) {
      setProgress(0);
      baseProgressRef.current = 0;
    }
  }, [isBroken]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (decayTimerRef.current) window.clearTimeout(decayTimerRef.current);
    };
  }, []);

  const triggerHitFeedback = (clientX: number, clientY: number) => {
    mcAudio.playHit(spec.soundGroup);
    setShaking(true);
    window.setTimeout(() => setShaking(false), 110);
    spawnParticles({
      x: clientX,
      y: clientY,
      colors: spec.particleColors,
    });
  };

  const stopMining = (wasShortClick: boolean, isInteractiveTarget: boolean) => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    stopSwing();
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (wasShortClick && isInteractiveTarget) {
      // User clicked a link or button inside — do not chip the card
      setProgress(baseProgressRef.current);
      return;
    }

    if (wasShortClick && !isInteractiveTarget) {
      if (onQuickAction) {
        onQuickAction();
      }
      // Chip away 1 hit per click so repeated clicking also breaks the block cleanly!
      const step = 1 / spec.hitsToBreak;
      const next = Math.min(1, baseProgressRef.current + step + 0.02);
      baseProgressRef.current = next;
      setProgress(next);

      if (next >= 1) {
        baseProgressRef.current = 0;
        setProgress(0);
        breakBlock({
          id,
          material,
          label: label || spec.label,
          clientX: pointerPosRef.current.x,
          clientY: pointerPosRef.current.y,
        });
        return;
      }

      // Slowly heal cracks if untouched for 5 seconds
      if (decayTimerRef.current) window.clearTimeout(decayTimerRef.current);
      decayTimerRef.current = window.setTimeout(() => {
        baseProgressRef.current = 0;
        setProgress(0);
      }, 5000);
    } else {
      baseProgressRef.current = progress;
      if (decayTimerRef.current) window.clearTimeout(decayTimerRef.current);
      decayTimerRef.current = window.setTimeout(() => {
        baseProgressRef.current = 0;
        setProgress(0);
      }, 4500);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isBroken || e.button !== 0) return;
    // Stop outer BreakableBlocks from mining simultaneously when mining an inner block
    e.stopPropagation();

    const target = e.target as HTMLElement;
    const isInteractiveTarget = Boolean(target.closest('a, button, input, textarea, [data-no-break="true"]'));

    pointerPosRef.current = { x: e.clientX, y: e.clientY };

    // Shift + Click = Instant Creative-Mode Break on ANY component!
    if (e.shiftKey) {
      e.preventDefault();
      triggerSwing(false);
      breakBlock({
        id,
        material,
        label: label || spec.label,
        clientX: e.clientX,
        clientY: e.clientY,
      });
      return;
    }

    if (decayTimerRef.current) {
      window.clearTimeout(decayTimerRef.current);
      decayTimerRef.current = null;
    }

    holdingRef.current = true;
    holdStartRef.current = performance.now();
    lastHitSoundRef.current = holdStartRef.current;

    if (!isInteractiveTarget) {
      triggerSwing(true);
      triggerHitFeedback(e.clientX, e.clientY);
    }

    const startVal = baseProgressRef.current;
    const duration = spec.breakMs;

    const stepLoop = (now: number) => {
      if (!holdingRef.current) return;
      const elapsed = now - holdStartRef.current;

      // For interactive children (buttons/links), wait 180ms before starting to mine so normal clicks work!
      if (isInteractiveTarget && elapsed < 180) {
        rafRef.current = requestAnimationFrame(stepLoop);
        return;
      }

      if (isInteractiveTarget && elapsed >= 180 && lastHitSoundRef.current === holdStartRef.current) {
        triggerSwing(true);
        triggerHitFeedback(pointerPosRef.current.x, pointerPosRef.current.y);
        lastHitSoundRef.current = now;
      }

      const effectiveElapsed = isInteractiveTarget ? elapsed - 180 : elapsed;
      const next = Math.min(1, startVal + effectiveElapsed / duration);
      setProgress(next);

      if (now - lastHitSoundRef.current > 155 && next < 1) {
        lastHitSoundRef.current = now;
        triggerHitFeedback(pointerPosRef.current.x, pointerPosRef.current.y);
      }

      if (next >= 1) {
        holdingRef.current = false;
        stopSwing();
        baseProgressRef.current = 0;
        setProgress(0);
        breakBlock({
          id,
          material,
          label: label || spec.label,
          clientX: pointerPosRef.current.x,
          clientY: pointerPosRef.current.y,
        });
        return;
      }

      rafRef.current = requestAnimationFrame(stepLoop);
    };

    rafRef.current = requestAnimationFrame(stepLoop);

    const onGlobalUp = () => {
      const elapsed = performance.now() - holdStartRef.current;
      stopMining(elapsed < 175, isInteractiveTarget);
      window.removeEventListener('pointerup', onGlobalUp);
      window.removeEventListener('pointercancel', onGlobalUp);
    };
    window.addEventListener('pointerup', onGlobalUp);
    window.addEventListener('pointercancel', onGlobalUp);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerPosRef.current = { x: e.clientX, y: e.clientY };
    if (!tilt3d || !elRef.current || isBroken) return;
    const rect = elRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 6, ry: nx * 7 });
  };

  const handlePointerLeave = () => {
    if (tilt3d) setTilt({ rx: 0, ry: 0 });
  };

  if (isBroken) {
    return (
      <div
        data-mc-material={material}
        data-mc-label={`Place ${label || spec.label}`}
        onClick={(e) => {
          e.stopPropagation();
          respawnBlock(id);
        }}
        title="Click to place block back"
        className={`group relative flex items-center justify-center border-2 border-dashed border-white/25 bg-black/20 text-center transition-all hover:border-[#5ee84b]/80 hover:bg-[#5ee84b]/10 ${
          compactGhost ? 'min-h-[38px] px-2.5 py-1.5' : 'min-h-[84px] p-4'
        } ${className}`}
      >
        <div className="flex flex-col items-center gap-1">
          <span className="font-pixel text-[9px] uppercase tracking-wider text-white/55 group-hover:text-[#7dff6b]">
            {compactGhost ? '+ Place' : `[ Mined: ${label || spec.label} ]`}
          </span>
          {!compactGhost && (
            <span className="font-mc text-xs text-white/40 group-hover:text-white/80">
              Click to place block back
            </span>
          )}
        </div>
      </div>
    );
  }

  const crackStage = progress > 0.04 ? Math.min(9, Math.floor(progress * 10)) : -1;
  const crackUrl = crackStage >= 0 ? getCrackStageDataUrl(crackStage) : null;

  return (
    <div
      ref={elRef}
      data-mc-material={material}
      data-mc-label={label || spec.label}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group/block relative transition-transform duration-150 ${
        shaking ? 'scale-[0.985] translate-x-[1.5px] -translate-y-[1px]' : ''
      } ${className}`}
      style={{
        transform:
          tilt3d && !shaking
            ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : undefined,
        ...(texturedBorder
          ? {
              backgroundImage: `url(${borderTextureUrl})`,
              backgroundSize: '48px 48px',
              imageRendering: 'pixelated' as const,
            }
          : {}),
      }}
    >
      {children}

      {/* Authentic Minecraft 1px hover block-selection wireframe */}
      <div
        className="pointer-events-none absolute inset-0 border-2 border-transparent transition-colors duration-100 group-hover/block:border-white/45"
        aria-hidden="true"
      />

      {/* Authentic 10-stage pixelated fracture overlay while mining */}
      {crackUrl && (
        <div
          className="pointer-events-none absolute inset-0 z-30"
          style={{
            backgroundImage: `url(${crackUrl})`,
            backgroundSize: '96px 96px',
            backgroundRepeat: 'repeat',
            imageRendering: 'pixelated',
            backgroundColor: `rgba(0,0,0,${progress * 0.25})`,
          }}
          aria-hidden="true"
        />
      )}
    </div>
  );
};
