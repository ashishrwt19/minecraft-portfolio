import React, { useMemo } from 'react';
import { getTextureDataUrl } from '../utils/mcTextures';

interface MiniVoxelCubeProps {
  topKey: string;
  sideKey?: string;
  size?: number;
  className?: string;
}

/**
 * Pure CSS 3D rotating isometric Minecraft voxel block badge!
 */
export const MiniVoxelCube: React.FC<MiniVoxelCubeProps> = ({
  topKey,
  sideKey,
  size = 44,
  className = '',
}) => {
  const topUrl = useMemo(() => getTextureDataUrl(topKey), [topKey]);
  const sideUrl = useMemo(() => getTextureDataUrl(sideKey ?? topKey), [sideKey, topKey]);
  const half = size / 2;

  const faceBase: React.CSSProperties = {
    position: 'absolute',
    width: size,
    height: size,
    backgroundSize: 'cover',
    imageRendering: 'pixelated',
    border: '1px solid rgba(0,0,0,0.35)',
    backfaceVisibility: 'hidden',
  };

  return (
    <div
      className={`mc-voxel-scene inline-block ${className}`}
      style={{ width: size, height: size, perspective: size * 6 }}
      aria-hidden="true"
    >
      <div className="mc-voxel-cube relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
        <div
          style={{
            ...faceBase,
            backgroundImage: `url(${sideUrl})`,
            transform: `rotateY(0deg) translateZ(${half}px)`,
          }}
        />
        <div
          style={{
            ...faceBase,
            backgroundImage: `url(${sideUrl})`,
            transform: `rotateY(180deg) translateZ(${half}px)`,
            filter: 'brightness(0.72)',
          }}
        />
        <div
          style={{
            ...faceBase,
            backgroundImage: `url(${sideUrl})`,
            transform: `rotateY(90deg) translateZ(${half}px)`,
            filter: 'brightness(0.84)',
          }}
        />
        <div
          style={{
            ...faceBase,
            backgroundImage: `url(${sideUrl})`,
            transform: `rotateY(-90deg) translateZ(${half}px)`,
            filter: 'brightness(0.76)',
          }}
        />
        <div
          style={{
            ...faceBase,
            backgroundImage: `url(${topUrl})`,
            transform: `rotateX(90deg) translateZ(${half}px)`,
            filter: 'brightness(1.08)',
          }}
        />
        <div
          style={{
            ...faceBase,
            backgroundImage: `url(${sideUrl})`,
            transform: `rotateX(-90deg) translateZ(${half}px)`,
            filter: 'brightness(0.55)',
          }}
        />
      </div>
    </div>
  );
};
