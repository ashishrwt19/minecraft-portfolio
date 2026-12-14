import * as THREE from 'three';

type Painter = (ctx: CanvasRenderingContext2D, rng: () => number) => void;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function px(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, w = 1, h = 1) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function noiseFill(ctx: CanvasRenderingContext2D, rng: () => number, palette: string[]) {
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      px(ctx, x, y, palette[Math.floor(rng() * palette.length)]);
    }
  }
}

function scatterOre(
  ctx: CanvasRenderingContext2D,
  rng: () => number,
  basePalette: string[],
  oreColors: string[]
) {
  noiseFill(ctx, rng, basePalette);
  const clusters = [
    [3, 3],
    [10, 4],
    [6, 10],
    [12, 11],
    [3, 12],
  ];
  for (const [cx, cy] of clusters) {
    px(ctx, cx, cy, oreColors[0]);
    px(ctx, cx + 1, cy, oreColors[1]);
    px(ctx, cx, cy + 1, oreColors[2] ?? oreColors[0]);
    if (rng() > 0.35) px(ctx, cx + 1, cy + 1, oreColors[0]);
    if (rng() > 0.5) px(ctx, cx - 1, cy, oreColors[2] ?? oreColors[1]);
  }
}

const PAINTERS: Record<string, Painter> = {
  grass_top: (ctx, rng) => {
    noiseFill(ctx, rng, ['#5da134', '#54962e', '#6ab33e', '#4c8729', '#74bf45']);
  },
  dirt: (ctx, rng) => {
    noiseFill(ctx, rng, ['#866043', '#79553a', '#966c4a', '#6b4930', '#5c3f29', '#9e7856']);
  },
  grass_side: (ctx, rng) => {
    PAINTERS.dirt(ctx, rng);
    const grass = ['#5da134', '#6ab33e', '#4c8729', '#74bf45'];
    for (let x = 0; x < 16; x++) {
      const depth = 3 + Math.floor(rng() * 3);
      for (let y = 0; y < depth; y++) {
        px(ctx, x, y, grass[Math.floor(rng() * grass.length)]);
      }
      px(ctx, x, depth, '#3d6e20');
    }
  },
  sand: (ctx, rng) => {
    noiseFill(ctx, rng, ['#e3d7a3', '#dfd196', '#ebdfa9', '#d1c286', '#f2e8bc']);
  },
  gravel: (ctx, rng) => {
    noiseFill(ctx, rng, ['#85807f', '#736f6e', '#999493', '#615d5c', '#abaaa8', '#524e4d']);
  },
  snow: (ctx, rng) => {
    noiseFill(ctx, rng, ['#f2fbff', '#e7f5fc', '#ffffff', '#d8edf7']);
  },
  stone: (ctx, rng) => {
    noiseFill(ctx, rng, ['#7d7d7d', '#747474', '#868686', '#6b6b6b', '#8f8f8f', '#636363']);
    for (let i = 0; i < 6; i++) {
      const x = Math.floor(rng() * 13);
      const y = Math.floor(rng() * 15);
      px(ctx, x, y, '#5c5c5c', 3, 1);
      px(ctx, x, y + 1, '#949494', 2, 1);
    }
  },
  cobblestone: (ctx, rng) => {
    noiseFill(ctx, rng, ['#7a7a7a', '#6b6b6b', '#8c8c8c', '#5e5e5e']);
    // Mortar grooves
    const mortar = '#474747';
    px(ctx, 0, 4, mortar, 16, 1);
    px(ctx, 0, 9, mortar, 16, 1);
    px(ctx, 0, 14, mortar, 16, 1);
    px(ctx, 5, 0, mortar, 1, 5);
    px(ctx, 11, 0, mortar, 1, 5);
    px(ctx, 3, 5, mortar, 1, 4);
    px(ctx, 9, 5, mortar, 1, 4);
    px(ctx, 14, 5, mortar, 1, 4);
    px(ctx, 6, 10, mortar, 1, 4);
    px(ctx, 12, 10, mortar, 1, 4);
    // Highlights
    px(ctx, 1, 1, '#9e9e9e', 3, 1);
    px(ctx, 6, 1, '#a3a3a3', 4, 1);
    px(ctx, 4, 6, '#9c9c9c', 4, 1);
    px(ctx, 7, 11, '#a3a3a3', 4, 1);
  },
  deepslate: (ctx, rng) => {
    noiseFill(ctx, rng, ['#48484e', '#3e3e44', '#54545b', '#35353b', '#5e5e66']);
    for (let y = 2; y < 16; y += 4) {
      for (let x = 0; x < 16; x++) {
        if (rng() > 0.25) px(ctx, x, y, '#2c2c32');
        if (rng() > 0.45) px(ctx, x, y + 1, '#61616a');
      }
    }
  },
  iron_ore: (ctx, rng) => {
    scatterOre(ctx, rng, ['#787878', '#6c6c6c', '#848484', '#606060'], ['#e3bea3', '#c99b7b', '#f5dcc9']);
  },
  gold_ore: (ctx, rng) => {
    scatterOre(ctx, rng, ['#525259', '#45454c', '#5e5e66', '#3a3a40'], ['#fcee4b', '#d9a921', '#fff79e']);
  },
  diamond_ore: (ctx, rng) => {
    scatterOre(ctx, rng, ['#48484f', '#3d3d44', '#55555d', '#323238'], ['#4aedd9', '#1fc2b4', '#b0fff6']);
  },
  emerald_ore: (ctx, rng) => {
    scatterOre(ctx, rng, ['#48484f', '#3d3d44', '#55555d', '#323238'], ['#17dd62', '#0ca344', '#8fffb8']);
  },
  redstone_ore: (ctx, rng) => {
    scatterOre(ctx, rng, ['#48484f', '#3d3d44', '#55555d', '#323238'], ['#ff2626', '#bf0f0f', '#ff8282']);
  },
  oak_log_side: (ctx, rng) => {
    const bark = ['#6e5435', '#5e472c', '#7a5d3b', '#4d3a24', '#856642'];
    for (let x = 0; x < 16; x++) {
      const colTone = bark[Math.floor(rng() * bark.length)];
      for (let y = 0; y < 16; y++) {
        px(ctx, x, y, rng() > 0.35 ? colTone : bark[Math.floor(rng() * bark.length)]);
      }
    }
    px(ctx, 3, 2, '#42311d', 1, 7);
    px(ctx, 10, 5, '#42311d', 1, 8);
    px(ctx, 7, 0, '#8c6e49', 1, 5);
  },
  oak_log_top: (ctx) => {
    px(ctx, 0, 0, '#664e31', 16, 16);
    px(ctx, 1, 1, '#c7a46b', 14, 14);
    px(ctx, 3, 3, '#a6824e', 10, 10);
    px(ctx, 4, 4, '#c7a46b', 8, 8);
    px(ctx, 6, 6, '#9c7846', 4, 4);
    px(ctx, 7, 7, '#b8945e', 2, 2);
  },
  oak_planks: (ctx, rng) => {
    noiseFill(ctx, rng, ['#ba9661', '#ad8a56', '#c7a36d', '#9e7c4b']);
    for (const y of [0, 4, 8, 12]) {
      px(ctx, 0, y, '#735733', 16, 1);
      px(ctx, 0, y + 1, '#d1af79', 16, 1);
    }
    px(ctx, 7, 0, '#735733', 1, 4);
    px(ctx, 13, 4, '#735733', 1, 4);
    px(ctx, 4, 8, '#735733', 1, 4);
    px(ctx, 11, 12, '#735733', 1, 4);
  },
  oak_leaves: (ctx, rng) => {
    noiseFill(ctx, rng, ['#3b7524', '#4d9132', '#2b5719', '#5ca63e', '#234714']);
    for (let i = 0; i < 18; i++) {
      px(ctx, Math.floor(rng() * 16), Math.floor(rng() * 16), '#1d3b10');
    }
  },
  moss_block: (ctx, rng) => {
    noiseFill(ctx, rng, ['#5b8a2f', '#4c7825', '#6ea13c', '#3d631c', '#7db545', '#426b20']);
  },
  hay_block: (ctx, rng) => {
    const straw = ['#d9ae38', '#c99b26', '#e6be4c', '#b5881d'];
    for (let x = 0; x < 16; x++) {
      for (let y = 0; y < 16; y++) {
        px(ctx, x, y, straw[Math.floor(rng() * straw.length)]);
      }
    }
    // Red twine bands
    px(ctx, 0, 4, '#b82e24', 16, 2);
    px(ctx, 0, 11, '#b82e24', 16, 2);
    px(ctx, 0, 4, '#d94538', 16, 1);
  },
  bookshelf: (ctx, rng) => {
    PAINTERS.oak_planks(ctx, rng);
    px(ctx, 0, 2, '#241911', 16, 5);
    px(ctx, 0, 9, '#241911', 16, 5);
    const colors = ['#b83228', '#2f65b5', '#2d8f44', '#d9a429', '#7f3aa8', '#d9d3c3', '#c7592a'];
    for (const rowY of [2, 9]) {
      for (let x = 1; x < 15; x += 2) {
        const col = colors[Math.floor(rng() * colors.length)];
        const h = rng() > 0.35 ? 5 : 4;
        px(ctx, x, rowY + (5 - h), col, 2, h);
        px(ctx, x, rowY + (5 - h) + 1, '#f5e6b3', 2, 1);
      }
    }
  },
  crafting_table_top: (ctx, rng) => {
    PAINTERS.oak_planks(ctx, rng);
    px(ctx, 1, 1, '#634224', 14, 14);
    px(ctx, 2, 2, '#996a41', 12, 12);
    // 3x3 crafting grid lines
    px(ctx, 6, 2, '#4f331b', 1, 12);
    px(ctx, 10, 2, '#4f331b', 1, 12);
    px(ctx, 2, 6, '#4f331b', 12, 1);
    px(ctx, 2, 10, '#4f331b', 12, 1);
  },
  crafting_table_side: (ctx, rng) => {
    PAINTERS.oak_planks(ctx, rng);
    px(ctx, 0, 0, '#6b4728', 16, 3);
    px(ctx, 2, 5, '#42424a', 3, 6); // Saw blade
    px(ctx, 3, 4, '#c48f5a', 2, 2); // Saw handle
    px(ctx, 10, 5, '#595963', 4, 2); // Hammer head
    px(ctx, 11, 7, '#8f6034', 2, 5); // Hammer handle
  },
  chest_front: (ctx, rng) => {
    noiseFill(ctx, rng, ['#ad7931', '#9c6a27', '#ba853a', '#8c5e20']);
    px(ctx, 0, 0, '#4a3010', 16, 1);
    px(ctx, 0, 15, '#4a3010', 16, 1);
    px(ctx, 0, 0, '#4a3010', 1, 16);
    px(ctx, 15, 0, '#4a3010', 1, 16);
    px(ctx, 0, 5, '#3b250b', 16, 1);
    // Latch
    px(ctx, 6, 4, '#dedede', 4, 4);
    px(ctx, 7, 5, '#8c8c8c', 2, 2);
  },
  netherrack: (ctx, rng) => {
    noiseFill(ctx, rng, ['#6e2c2c', '#5c2323', '#803737', '#4a1b1b', '#8f4444']);
  },
  nether_bricks: (ctx, rng) => {
    noiseFill(ctx, rng, ['#381b21', '#2e151a', '#422128', '#261014']);
    const mortar = '#1a0a0d';
    for (const y of [0, 4, 8, 12]) px(ctx, 0, y, mortar, 16, 1);
    px(ctx, 7, 0, mortar, 1, 4);
    px(ctx, 3, 4, mortar, 1, 4);
    px(ctx, 11, 4, mortar, 1, 4);
    px(ctx, 7, 8, mortar, 1, 4);
    px(ctx, 3, 12, mortar, 1, 4);
    px(ctx, 11, 12, mortar, 1, 4);
  },
  obsidian: (ctx, rng) => {
    noiseFill(ctx, rng, ['#180e26', '#211333', '#120a1c', '#2d1a45', '#0e0717']);
    px(ctx, 3, 4, '#6a2fd6', 2, 1);
    px(ctx, 10, 9, '#7d3ff0', 2, 2);
    px(ctx, 5, 12, '#5422b0', 2, 1);
  },
  glowstone: (ctx, rng) => {
    noiseFill(ctx, rng, ['#ffdb63', '#e8b339', '#fff0a6', '#b87d21', '#ffe885', '#875417']);
  },
  soul_sand: (ctx, rng) => {
    noiseFill(ctx, rng, ['#523f33', '#423228', '#614b3d', '#33251d']);
    // Subtle soul faces
    px(ctx, 3, 4, '#241812', 2, 2);
    px(ctx, 7, 4, '#241812', 2, 2);
    px(ctx, 5, 7, '#241812', 2, 3);
    px(ctx, 11, 10, '#241812', 2, 2);
  },
  nether_wart: (ctx, rng) => {
    noiseFill(ctx, rng, ['#871515', '#730f0f', '#9e1e1e', '#5c0b0b', '#b32727']);
  },
  lava: (ctx, rng) => {
    noiseFill(ctx, rng, ['#e65300', '#ff7b00', '#ffb300', '#c73400', '#ffea54']);
  },
  water: (ctx, rng) => {
    noiseFill(ctx, rng, ['#2d6ce0', '#245cc7', '#3b7df0', '#1f4fb0', '#5494ff']);
    px(ctx, 2, 3, '#82b6ff', 5, 1);
    px(ctx, 9, 10, '#82b6ff', 4, 1);
  },
  portal: (ctx, rng) => {
    noiseFill(ctx, rng, ['#7d2ae8', '#9c4dff', '#5d18ba', '#bd7aff', '#481096']);
  },
  end_stone: (ctx, rng) => {
    noiseFill(ctx, rng, ['#e2e5a8', '#d5d897', '#eef0be', '#c2c582', '#b5b874']);
  },
  purpur_block: (ctx, rng) => {
    noiseFill(ctx, rng, ['#aa78ab', '#9c6a9d', '#b888b9', '#8a5b8b']);
    px(ctx, 0, 0, '#6e456f', 16, 1);
    px(ctx, 0, 8, '#6e456f', 16, 1);
    px(ctx, 0, 0, '#6e456f', 1, 16);
    px(ctx, 8, 0, '#6e456f', 1, 16);
    px(ctx, 1, 1, '#cca0cd', 6, 1);
    px(ctx, 9, 9, '#cca0cd', 6, 1);
  },
  beacon: (ctx) => {
    px(ctx, 0, 0, '#b5f7ff', 16, 16);
    px(ctx, 1, 1, '#5cd6e8', 14, 14);
    px(ctx, 3, 3, '#c9ffff', 10, 10);
    px(ctx, 5, 5, '#ffffff', 6, 6);
    px(ctx, 2, 12, '#1f1233', 12, 3);
    px(ctx, 0, 0, '#ffffff', 16, 1);
    px(ctx, 0, 0, '#ffffff', 1, 16);
    px(ctx, 15, 0, '#44a3b5', 1, 16);
    px(ctx, 0, 15, '#44a3b5', 16, 1);
  },
  emerald_block: (ctx) => {
    px(ctx, 0, 0, '#10a342', 16, 16);
    px(ctx, 1, 1, '#22d964', 14, 14);
    px(ctx, 3, 3, '#5bf28e', 10, 10);
    px(ctx, 5, 5, '#b8ffd0', 6, 6);
    px(ctx, 2, 13, '#0b7830', 12, 1);
    px(ctx, 13, 2, '#0b7830', 1, 12);
  },
  enchanting_table_top: (ctx) => {
    px(ctx, 0, 0, '#1a0e29', 16, 16);
    px(ctx, 1, 1, '#2b1742', 14, 14);
    // Classic red carpet cloth
    px(ctx, 2, 2, '#9e1c24', 12, 12);
    px(ctx, 3, 3, '#c42731', 10, 10);
    // Golden embroidery border
    px(ctx, 3, 3, '#f0c846', 10, 1);
    px(ctx, 3, 12, '#f0c846', 10, 1);
    px(ctx, 3, 3, '#f0c846', 1, 10);
    px(ctx, 12, 3, '#f0c846', 1, 10);
    // 4 cyan corner diamonds
    px(ctx, 0, 0, '#4aedd9', 2, 2);
    px(ctx, 14, 0, '#4aedd9', 2, 2);
    px(ctx, 0, 14, '#4aedd9', 2, 2);
    px(ctx, 14, 14, '#4aedd9', 2, 2);
  },
  enchanting_table_side: (ctx, rng) => {
    PAINTERS.obsidian(ctx, rng);
    px(ctx, 0, 0, '#9e1c24', 16, 4);
    px(ctx, 2, 3, '#f0c846', 12, 1);
    px(ctx, 0, 0, '#4aedd9', 2, 3);
    px(ctx, 14, 0, '#4aedd9', 2, 3);
    px(ctx, 6, 4, '#c42731', 4, 3);
    px(ctx, 7, 5, '#f0c846', 2, 1);
  },
};

const dataUrlCache = new Map<string, string>();
const threeTextureCache = new Map<string, THREE.CanvasTexture>();
const crackUrlCache: string[] = [];

function createCanvasForKey(key: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  let hash = 1337;
  for (let i = 0; i < key.length; i++) {
    hash = ((hash << 5) - hash + key.charCodeAt(i)) | 0;
  }
  const rng = mulberry32(hash);
  const painter = PAINTERS[key] ?? PAINTERS.stone;
  painter(ctx, rng);
  return canvas;
}

export function getTextureDataUrl(key: string): string {
  const cached = dataUrlCache.get(key);
  if (cached) return cached;
  const canvas = createCanvasForKey(key);
  const url = canvas.toDataURL('image/png');
  dataUrlCache.set(key, url);
  return url;
}

export function getThreeTexture(key: string): THREE.CanvasTexture {
  const cached = threeTextureCache.get(key);
  if (cached) return cached;
  const canvas = createCanvasForKey(key);
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  threeTextureCache.set(key, tex);
  return tex;
}

/**
 * Generates authentic Minecraft 10-stage pixel fracture crack overlay (stage 0..9).
 */
export function getCrackStageDataUrl(stage: number): string {
  const clamped = Math.max(0, Math.min(9, Math.floor(stage)));
  if (crackUrlCache[clamped]) return crackUrlCache[clamped];

  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 16, 16);

  // Branch paths radiating from center (7,7)
  const branches: Array<Array<[number, number]>> = [
    [[7, 7], [6, 6], [5, 5], [4, 4], [3, 3], [2, 2], [1, 1]],
    [[8, 7], [9, 6], [10, 5], [11, 5], [12, 4], [13, 3], [14, 2]],
    [[7, 8], [6, 9], [5, 10], [4, 11], [3, 12], [2, 13], [1, 14]],
    [[8, 8], [9, 9], [10, 10], [11, 11], [12, 12], [13, 13], [14, 14]],
    [[7, 6], [7, 4], [8, 3], [8, 1], [7, 0]],
    [[8, 9], [8, 11], [7, 13], [7, 15]],
    [[6, 8], [4, 8], [2, 7], [0, 7]],
    [[9, 7], [11, 7], [13, 8], [15, 8]],
  ];

  const activeBranches = Math.min(branches.length, 2 + clamped);
  const maxSteps = Math.min(7, 1 + Math.ceil((clamped + 1) * 0.72));

  ctx.fillStyle = `rgba(0, 0, 0, ${0.42 + clamped * 0.055})`;
  for (let b = 0; b < activeBranches; b++) {
    const pts = branches[b];
    for (let s = 0; s < Math.min(pts.length, maxSteps); s++) {
      const [x, y] = pts[s];
      ctx.fillRect(x, y, 1, 1);
      if (clamped >= 5 && s % 2 === 0) {
        ctx.fillRect(Math.min(15, x + 1), y, 1, 1);
      }
      if (clamped >= 7 && s % 2 === 1) {
        ctx.fillRect(x, Math.min(15, y + 1), 1, 1);
      }
    }
  }
  // Central shatter pit at higher stages
  if (clamped >= 4) {
    ctx.fillStyle = `rgba(0, 0, 0, ${0.55 + clamped * 0.04})`;
    ctx.fillRect(6, 6, 4, 4);
  }
  if (clamped >= 8) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.78)';
    ctx.fillRect(5, 5, 6, 6);
  }

  const url = canvas.toDataURL('image/png');
  crackUrlCache[clamped] = url;
  return url;
}
