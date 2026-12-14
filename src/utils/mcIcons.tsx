import React from 'react';
import type { ToolType } from './mcMaterials';

interface IconProps {
  className?: string;
  size?: number;
}

export const DiamondPickaxeIcon: React.FC<IconProps> = ({ className = '', size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Handle */}
    <rect x="2" y="13" width="2" height="2" fill="#4f3318" />
    <rect x="3" y="12" width="2" height="2" fill="#7d5227" />
    <rect x="4" y="11" width="2" height="2" fill="#63401e" />
    <rect x="5" y="10" width="2" height="2" fill="#8f5e2e" />
    <rect x="6" y="9" width="2" height="2" fill="#63401e" />
    <rect x="7" y="8" width="2" height="2" fill="#8f5e2e" />
    <rect x="8" y="7" width="2" height="2" fill="#63401e" />
    <rect x="9" y="6" width="2" height="2" fill="#7d5227" />
    <rect x="10" y="5" width="2" height="2" fill="#4f3318" />
    {/* Diamond Head */}
    <rect x="5" y="1" width="6" height="2" fill="#189186" />
    <rect x="6" y="2" width="6" height="2" fill="#4aedd9" />
    <rect x="9" y="3" width="4" height="2" fill="#8ffff2" />
    <rect x="11" y="4" width="3" height="2" fill="#4aedd9" />
    <rect x="12" y="5" width="2" height="5" fill="#189186" />
    <rect x="12" y="6" width="1" height="4" fill="#4aedd9" />
    <rect x="13" y="8" width="2" height="3" fill="#2cc7b8" />
    <rect x="4" y="2" width="2" height="2" fill="#2cc7b8" />
    <rect x="7" y="2" width="3" height="1" fill="#c7fff8" />
  </svg>
);

export const DiamondShovelIcon: React.FC<IconProps> = ({ className = '', size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Handle */}
    <rect x="2" y="13" width="2" height="2" fill="#4f3318" />
    <rect x="3" y="12" width="2" height="2" fill="#7d5227" />
    <rect x="4" y="11" width="2" height="2" fill="#63401e" />
    <rect x="5" y="10" width="2" height="2" fill="#8f5e2e" />
    <rect x="6" y="9" width="2" height="2" fill="#63401e" />
    <rect x="7" y="8" width="2" height="2" fill="#8f5e2e" />
    <rect x="8" y="7" width="2" height="2" fill="#59381a" />
    {/* Spade Head */}
    <rect x="9" y="2" width="5" height="5" fill="#189186" />
    <rect x="10" y="1" width="4" height="1" fill="#189186" />
    <rect x="14" y="2" width="1" height="4" fill="#189186" />
    <rect x="10" y="2" width="4" height="4" fill="#4aedd9" />
    <rect x="9" y="5" width="3" height="3" fill="#2cc7b8" />
    <rect x="11" y="2" width="2" height="2" fill="#c7fff8" />
    <rect x="10" y="4" width="2" height="2" fill="#7af7e8" />
  </svg>
);

export const DiamondHoeIcon: React.FC<IconProps> = ({ className = '', size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Handle */}
    <rect x="2" y="13" width="2" height="2" fill="#4f3318" />
    <rect x="3" y="12" width="2" height="2" fill="#7d5227" />
    <rect x="4" y="11" width="2" height="2" fill="#63401e" />
    <rect x="5" y="10" width="2" height="2" fill="#8f5e2e" />
    <rect x="6" y="9" width="2" height="2" fill="#63401e" />
    <rect x="7" y="8" width="2" height="2" fill="#8f5e2e" />
    <rect x="8" y="7" width="2" height="2" fill="#63401e" />
    <rect x="9" y="6" width="2" height="2" fill="#7d5227" />
    <rect x="10" y="5" width="2" height="2" fill="#4f3318" />
    {/* Hoe Curved Blade (top-left sweeping) */}
    <rect x="5" y="1" width="7" height="2" fill="#189186" />
    <rect x="4" y="2" width="7" height="2" fill="#4aedd9" />
    <rect x="10" y="3" width="3" height="3" fill="#2cc7b8" />
    <rect x="11" y="2" width="2" height="3" fill="#8ffff2" />
    <rect x="5" y="2" width="4" height="1" fill="#c7fff8" />
    <rect x="4" y="3" width="2" height="1" fill="#189186" />
  </svg>
);

export const DiamondAxeIcon: React.FC<IconProps> = ({ className = '', size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Handle */}
    <rect x="2" y="13" width="2" height="2" fill="#4f3318" />
    <rect x="3" y="12" width="2" height="2" fill="#7d5227" />
    <rect x="4" y="11" width="2" height="2" fill="#63401e" />
    <rect x="5" y="10" width="2" height="2" fill="#8f5e2e" />
    <rect x="6" y="9" width="2" height="2" fill="#63401e" />
    <rect x="7" y="8" width="2" height="2" fill="#8f5e2e" />
    <rect x="8" y="7" width="2" height="2" fill="#63401e" />
    <rect x="9" y="6" width="2" height="2" fill="#7d5227" />
    <rect x="10" y="5" width="2" height="2" fill="#4f3318" />
    {/* Heavy Axe Blade */}
    <rect x="6" y="1" width="5" height="5" fill="#189186" />
    <rect x="7" y="2" width="4" height="4" fill="#4aedd9" />
    <rect x="10" y="2" width="3" height="4" fill="#2cc7b8" />
    <rect x="5" y="3" width="3" height="4" fill="#189186" />
    <rect x="6" y="3" width="3" height="3" fill="#8ffff2" />
    <rect x="8" y="2" width="2" height="2" fill="#d1fffa" />
  </svg>
);

export const ToolIcon: React.FC<{ tool: ToolType; size?: number; className?: string }> = ({
  tool,
  size = 24,
  className = '',
}) => {
  switch (tool) {
    case 'shovel':
      return <DiamondShovelIcon size={size} className={className} />;
    case 'hoe':
      return <DiamondHoeIcon size={size} className={className} />;
    case 'axe':
      return <DiamondAxeIcon size={size} className={className} />;
    case 'pickaxe':
    default:
      return <DiamondPickaxeIcon size={size} className={className} />;
  }
};

/**
 * Pixel-exact top-left-pointing Minecraft cursor tools.
 * Every tool's striking tip sits precisely at SVG pixel (1, 1) so the cursor
 * hotspot aligns 1:1 with (clientX, clientY) with zero offset gap.
 */
export const CursorToolIcon: React.FC<{ tool: ToolType; size?: number; className?: string }> = ({
  tool,
  size = 34,
  className = '',
}) => {
  if (tool === 'shovel') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className={className}
        aria-hidden="true"
      >
        {/* Dark crisp 1px outline around tip at (0,0)-(1,1) */}
        <rect x="0" y="0" width="5" height="5" fill="#0d3d38" />
        <rect x="1" y="1" width="5" height="5" fill="#189186" />
        <rect x="1" y="1" width="4" height="4" fill="#4aedd9" />
        <rect x="1" y="1" width="2" height="2" fill="#d1fffa" />
        <rect x="3" y="3" width="3" height="3" fill="#2cc7b8" />
        <rect x="4" y="4" width="3" height="3" fill="#189186" />
        {/* Wooden Handle down-right */}
        <rect x="6" y="6" width="2" height="2" fill="#59381a" />
        <rect x="7" y="7" width="2" height="2" fill="#8f5e2e" />
        <rect x="8" y="8" width="2" height="2" fill="#63401e" />
        <rect x="9" y="9" width="2" height="2" fill="#8f5e2e" />
        <rect x="10" y="10" width="2" height="2" fill="#63401e" />
        <rect x="11" y="11" width="2" height="2" fill="#7d5227" />
        <rect x="12" y="12" width="2" height="2" fill="#4f3318" />
      </svg>
    );
  }

  if (tool === 'hoe') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className={className}
        aria-hidden="true"
      >
        {/* Sharp Hoe Tip right at (0,1)-(1,1) sweeping horizontally right */}
        <rect x="0" y="1" width="9" height="3" fill="#0d3d38" />
        <rect x="0" y="2" width="2" height="4" fill="#0d3d38" />
        <rect x="1" y="1" width="8" height="2" fill="#4aedd9" />
        <rect x="1" y="2" width="2" height="3" fill="#2cc7b8" />
        <rect x="1" y="1" width="4" height="1" fill="#d1fffa" />
        <rect x="7" y="2" width="2" height="2" fill="#189186" />
        {/* Wooden Handle down-right */}
        <rect x="4" y="4" width="2" height="2" fill="#59381a" />
        <rect x="5" y="5" width="2" height="2" fill="#8f5e2e" />
        <rect x="6" y="6" width="2" height="2" fill="#63401e" />
        <rect x="7" y="7" width="2" height="2" fill="#8f5e2e" />
        <rect x="8" y="8" width="2" height="2" fill="#63401e" />
        <rect x="9" y="9" width="2" height="2" fill="#8f5e2e" />
        <rect x="10" y="10" width="2" height="2" fill="#63401e" />
        <rect x="11" y="11" width="2" height="2" fill="#7d5227" />
        <rect x="12" y="12" width="2" height="2" fill="#4f3318" />
      </svg>
    );
  }

  if (tool === 'axe') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className={className}
        aria-hidden="true"
      >
        {/* Heavy Diamond Axe Head anchored at (1,1) */}
        <rect x="0" y="1" width="7" height="6" fill="#0d3d38" />
        <rect x="1" y="0" width="6" height="2" fill="#0d3d38" />
        <rect x="1" y="1" width="5" height="5" fill="#4aedd9" />
        <rect x="1" y="1" width="3" height="2" fill="#d1fffa" />
        <rect x="1" y="4" width="3" height="3" fill="#2cc7b8" />
        <rect x="5" y="2" width="2" height="3" fill="#189186" />
        {/* Wooden Handle down-right */}
        <rect x="5" y="5" width="2" height="2" fill="#59381a" />
        <rect x="6" y="6" width="2" height="2" fill="#8f5e2e" />
        <rect x="7" y="7" width="2" height="2" fill="#63401e" />
        <rect x="8" y="8" width="2" height="2" fill="#8f5e2e" />
        <rect x="9" y="9" width="2" height="2" fill="#63401e" />
        <rect x="10" y="10" width="2" height="2" fill="#8f5e2e" />
        <rect x="11" y="11" width="2" height="2" fill="#7d5227" />
        <rect x="12" y="12" width="2" height="2" fill="#4f3318" />
      </svg>
    );
  }

  // Pickaxe: sharp diamond striking point right at (0,0)-(1,1)!
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Curved Diamond Pickaxe Blade hugging top-left corner (1,1) */}
      <rect x="1" y="0" width="7" height="2" fill="#0d3d38" />
      <rect x="0" y="1" width="2" height="7" fill="#0d3d38" />
      <rect x="1" y="1" width="6" height="2" fill="#4aedd9" />
      <rect x="1" y="1" width="2" height="6" fill="#4aedd9" />
      <rect x="1" y="1" width="3" height="2" fill="#d1fffa" />
      <rect x="6" y="1" width="3" height="2" fill="#2cc7b8" />
      <rect x="1" y="6" width="2" height="3" fill="#2cc7b8" />
      <rect x="8" y="2" width="2" height="2" fill="#189186" />
      <rect x="2" y="8" width="2" height="2" fill="#189186" />
      {/* Wooden Handle running diagonally down-right */}
      <rect x="3" y="3" width="2" height="2" fill="#59381a" />
      <rect x="4" y="4" width="2" height="2" fill="#8f5e2e" />
      <rect x="5" y="5" width="2" height="2" fill="#63401e" />
      <rect x="6" y="6" width="2" height="2" fill="#8f5e2e" />
      <rect x="7" y="7" width="2" height="2" fill="#63401e" />
      <rect x="8" y="8" width="2" height="2" fill="#8f5e2e" />
      <rect x="9" y="9" width="2" height="2" fill="#63401e" />
      <rect x="10" y="10" width="2" height="2" fill="#8f5e2e" />
      <rect x="11" y="11" width="2" height="2" fill="#7d5227" />
      <rect x="12" y="12" width="2" height="2" fill="#4f3318" />
    </svg>
  );
};

export const HeartIcon: React.FC<{ filled?: boolean; size?: number }> = ({
  filled = true,
  size = 14,
}) => (
  <svg width={size} height={size} viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
    <path
      d="M1 1h2v1h1v1h1V2h1V1h2v1h1v3H8v1H7v1H6v1H5v1H4V8H3V7H2V6H1V5H0V2h1V1z"
      fill="#1a0909"
    />
    {filled && (
      <>
        <path d="M1 2h2v1h1v1h1V3h1V2h2v3H7v1H6v1H5v1H4V7H3V6H2V5H1V2z" fill="#e61c1c" />
        <rect x="2" y="2" width="1" height="1" fill="#ff9e9e" />
      </>
    )}
  </svg>
);

export const HungerIcon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="1" width="5" height="5" fill="#2b1708" />
    <rect x="2" y="2" width="3" height="3" fill="#b86b2e" />
    <rect x="2" y="2" width="2" height="1" fill="#e39a54" />
    <rect x="5" y="5" width="2" height="2" fill="#e8e2d0" />
    <rect x="6" y="6" width="2" height="2" fill="#c7bfab" />
  </svg>
);

export const BiomeSlotIcon: React.FC<{ biomeId: string; size?: number }> = ({
  biomeId,
  size = 24,
}) => {
  switch (biomeId) {
    case 'spawn':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
          <rect x="2" y="2" width="12" height="12" fill="#866043" />
          <rect x="2" y="2" width="12" height="4" fill="#5da134" />
          <rect x="4" y="6" width="3" height="2" fill="#5da134" />
          <rect x="10" y="6" width="2" height="2" fill="#4c8729" />
          <rect x="5" y="10" width="2" height="2" fill="#6b4930" />
          <rect x="10" y="11" width="2" height="2" fill="#9c7352" />
        </svg>
      );
    case 'forest':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
          <rect x="2" y="2" width="12" height="12" fill="#ba9661" />
          <rect x="3" y="4" width="10" height="4" fill="#261910" />
          <rect x="3" y="9" width="10" height="4" fill="#261910" />
          <rect x="4" y="4" width="2" height="4" fill="#c73228" />
          <rect x="7" y="4" width="2" height="4" fill="#2e68bd" />
          <rect x="10" y="5" width="2" height="3" fill="#329947" />
          <rect x="4" y="9" width="2" height="4" fill="#d9a627" />
          <rect x="7" y="10" width="2" height="3" fill="#913dbf" />
          <rect x="10" y="9" width="2" height="4" fill="#d93b3b" />
        </svg>
      );
    case 'caverns':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
          <rect x="2" y="2" width="12" height="12" fill="#474750" />
          <rect x="4" y="4" width="3" height="2" fill="#4aedd9" />
          <rect x="5" y="4" width="1" height="1" fill="#c7fff8" />
          <rect x="9" y="6" width="3" height="2" fill="#1fc2b4" />
          <rect x="10" y="6" width="2" height="1" fill="#4aedd9" />
          <rect x="5" y="10" width="3" height="2" fill="#4aedd9" />
          <rect x="10" y="11" width="2" height="2" fill="#8ffff2" />
        </svg>
      );
    case 'jungle':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
          <rect x="2" y="2" width="12" height="12" fill="#8f6339" />
          <rect x="3" y="3" width="10" height="10" fill="#ba8a56" />
          <rect x="6" y="3" width="1" height="10" fill="#4f3318" />
          <rect x="9" y="3" width="1" height="10" fill="#4f3318" />
          <rect x="3" y="6" width="10" height="1" fill="#4f3318" />
          <rect x="3" y="9" width="10" height="1" fill="#4f3318" />
          <rect x="4" y="4" width="2" height="2" fill="#5da134" />
        </svg>
      );
    case 'nether':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
          <rect x="2" y="2" width="12" height="12" fill="#211233" />
          <rect x="4" y="4" width="8" height="8" fill="#8f33ff" />
          <rect x="5" y="5" width="6" height="6" fill="#bd7aff" />
          <rect x="6" y="6" width="4" height="4" fill="#ff7338" />
          <rect x="7" y="7" width="2" height="2" fill="#fff099" />
        </svg>
      );
    case 'end':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
          <rect x="2" y="2" width="12" height="12" fill="#6ae6f5" />
          <rect x="4" y="4" width="8" height="8" fill="#c7ffff" />
          <rect x="6" y="6" width="4" height="4" fill="#ffffff" />
          <rect x="3" y="11" width="10" height="3" fill="#231238" />
          <rect x="7" y="1" width="2" height="3" fill="#ffffff" />
        </svg>
      );
  }
};

export const ChestPixelIcon: React.FC<{ size?: number }> = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="2" width="12" height="12" fill="#4a3010" />
    <rect x="3" y="3" width="10" height="10" fill="#b37c32" />
    <rect x="2" y="6" width="12" height="1" fill="#3b250b" />
    <rect x="7" y="5" width="2" height="3" fill="#f0d965" />
  </svg>
);

export const EmeraldPixelIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="6" y="2" width="4" height="12" fill="#0b7a31" />
    <rect x="4" y="4" width="8" height="8" fill="#17dd62" />
    <rect x="6" y="4" width="4" height="8" fill="#5bf28e" />
    <rect x="6" y="5" width="2" height="3" fill="#c2ffd8" />
  </svg>
);
