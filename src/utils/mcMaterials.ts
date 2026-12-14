export type ToolType = 'pickaxe' | 'shovel' | 'hoe' | 'axe';

export type McMaterial =
  | 'grass'
  | 'dirt'
  | 'sand'
  | 'soulsand'
  | 'gravel'
  | 'snow'
  | 'stone'
  | 'cobblestone'
  | 'deepslate'
  | 'iron_ore'
  | 'gold_ore'
  | 'diamond_ore'
  | 'emerald_ore'
  | 'redstone_ore'
  | 'netherrack'
  | 'nether_bricks'
  | 'obsidian'
  | 'glowstone'
  | 'end_stone'
  | 'purpur'
  | 'beacon'
  | 'leaves'
  | 'moss'
  | 'wheat'
  | 'hay'
  | 'wart'
  | 'chorus'
  | 'oak_log'
  | 'oak_planks'
  | 'bookshelf'
  | 'crafting_table'
  | 'chest';

export interface MaterialSpec {
  id: McMaterial;
  label: string;
  tool: ToolType;
  toolLabel: string;
  soundGroup: 'stone' | 'dirt' | 'foliage' | 'wood' | 'crystal';
  /** Approximate hold duration in ms to break */
  breakMs: number;
  /** Number of discrete clicks to break if clicking repeatedly */
  hitsToBreak: number;
  xpReward: number;
  particleColors: string[];
  textureKey: string;
  dropName: string;
}

export const MATERIAL_SPECS: Record<McMaterial, MaterialSpec> = {
  // SHOVEL MATERIALS (soil, grass, sand, gravel, soul sand, snow)
  grass: {
    id: 'grass',
    label: 'Grass Block',
    tool: 'shovel',
    toolLabel: 'Diamond Shovel',
    soundGroup: 'dirt',
    breakMs: 420,
    hitsToBreak: 2,
    xpReward: 10,
    particleColors: ['#5da134', '#498225', '#866043', '#6b4b32'],
    textureKey: 'grass_side',
    dropName: 'Grass Block',
  },
  dirt: {
    id: 'dirt',
    label: 'Dirt',
    tool: 'shovel',
    toolLabel: 'Diamond Shovel',
    soundGroup: 'dirt',
    breakMs: 380,
    hitsToBreak: 2,
    xpReward: 8,
    particleColors: ['#866043', '#6c4c34', '#9c7352', '#593d29'],
    textureKey: 'dirt',
    dropName: 'Dirt',
  },
  sand: {
    id: 'sand',
    label: 'Sand',
    tool: 'shovel',
    toolLabel: 'Diamond Shovel',
    soundGroup: 'dirt',
    breakMs: 360,
    hitsToBreak: 2,
    xpReward: 8,
    particleColors: ['#e3d7a3', '#d1c286', '#f0e6ba', '#bfa96d'],
    textureKey: 'sand',
    dropName: 'Sand Block',
  },
  soulsand: {
    id: 'soulsand',
    label: 'Soul Sand',
    tool: 'shovel',
    toolLabel: 'Diamond Shovel',
    soundGroup: 'dirt',
    breakMs: 440,
    hitsToBreak: 2,
    xpReward: 14,
    particleColors: ['#544034', '#3d2d24', '#6b5344', '#2e2019'],
    textureKey: 'soul_sand',
    dropName: 'Soul Sand',
  },
  gravel: {
    id: 'gravel',
    label: 'Gravel',
    tool: 'shovel',
    toolLabel: 'Diamond Shovel',
    soundGroup: 'dirt',
    breakMs: 400,
    hitsToBreak: 2,
    xpReward: 10,
    particleColors: ['#837f7e', '#696665', '#9c9896', '#565352'],
    textureKey: 'gravel',
    dropName: 'Flint & Gravel',
  },
  snow: {
    id: 'snow',
    label: 'Snow Block',
    tool: 'shovel',
    toolLabel: 'Diamond Shovel',
    soundGroup: 'dirt',
    breakMs: 350,
    hitsToBreak: 2,
    xpReward: 8,
    particleColors: ['#f4fbfd', '#dceef5', '#ffffff', '#c1dee8'],
    textureKey: 'snow',
    dropName: 'Snowball',
  },

  // HOE MATERIALS (leaves, moss, wheat, hay, nether wart, chorus)
  leaves: {
    id: 'leaves',
    label: 'Oak Leaves',
    tool: 'hoe',
    toolLabel: 'Diamond Hoe',
    soundGroup: 'foliage',
    breakMs: 340,
    hitsToBreak: 2,
    xpReward: 10,
    particleColors: ['#3f7a28', '#529934', '#2c5a1a', '#6eb848'],
    textureKey: 'oak_leaves',
    dropName: 'Oak Sapling',
  },
  moss: {
    id: 'moss',
    label: 'Lush Moss',
    tool: 'hoe',
    toolLabel: 'Diamond Hoe',
    soundGroup: 'foliage',
    breakMs: 360,
    hitsToBreak: 2,
    xpReward: 14,
    particleColors: ['#5b8a2f', '#426b20', '#79ad44', '#315217'],
    textureKey: 'moss_block',
    dropName: 'Moss Block',
  },
  wheat: {
    id: 'wheat',
    label: 'Golden Wheat',
    tool: 'hoe',
    toolLabel: 'Diamond Hoe',
    soundGroup: 'foliage',
    breakMs: 320,
    hitsToBreak: 2,
    xpReward: 12,
    particleColors: ['#e0b83e', '#c99b26', '#f2d36b', '#87691b'],
    textureKey: 'hay_block',
    dropName: 'Wheat Bundle',
  },
  hay: {
    id: 'hay',
    label: 'Hay Bale',
    tool: 'hoe',
    toolLabel: 'Diamond Hoe',
    soundGroup: 'foliage',
    breakMs: 380,
    hitsToBreak: 2,
    xpReward: 12,
    particleColors: ['#d4aa35', '#b58d22', '#e8c454', '#a82f22'],
    textureKey: 'hay_block',
    dropName: 'Hay Bale',
  },
  wart: {
    id: 'wart',
    label: 'Nether Wart Block',
    tool: 'hoe',
    toolLabel: 'Diamond Hoe',
    soundGroup: 'foliage',
    breakMs: 420,
    hitsToBreak: 2,
    xpReward: 18,
    particleColors: ['#8c1919', '#6b1010', '#b32424', '#4a0909'],
    textureKey: 'nether_wart',
    dropName: 'Nether Wart',
  },
  chorus: {
    id: 'chorus',
    label: 'Chorus Foliage',
    tool: 'hoe',
    toolLabel: 'Diamond Hoe',
    soundGroup: 'foliage',
    breakMs: 400,
    hitsToBreak: 2,
    xpReward: 20,
    particleColors: ['#9f6bb8', '#73448a', '#cfa4e3', '#4f2861'],
    textureKey: 'purpur_block',
    dropName: 'Chorus Fruit',
  },

  // PICKAXE MATERIALS (stone, ores, deepslate, nether, obsidian, end stone, beacon)
  stone: {
    id: 'stone',
    label: 'Stone',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'stone',
    breakMs: 480,
    hitsToBreak: 3,
    xpReward: 12,
    particleColors: ['#7d7d7d', '#686868', '#919191', '#545454'],
    textureKey: 'stone',
    dropName: 'Cobblestone',
  },
  cobblestone: {
    id: 'cobblestone',
    label: 'Cobblestone',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'stone',
    breakMs: 500,
    hitsToBreak: 3,
    xpReward: 12,
    particleColors: ['#7a7a7a', '#5f5f5f', '#999999', '#4a4a4a'],
    textureKey: 'cobblestone',
    dropName: 'Cobblestone',
  },
  deepslate: {
    id: 'deepslate',
    label: 'Deepslate',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'stone',
    breakMs: 540,
    hitsToBreak: 3,
    xpReward: 18,
    particleColors: ['#4d4d52', '#3a3a40', '#636369', '#2b2b30'],
    textureKey: 'deepslate',
    dropName: 'Cobbled Deepslate',
  },
  iron_ore: {
    id: 'iron_ore',
    label: 'Iron Ore',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'stone',
    breakMs: 520,
    hitsToBreak: 3,
    xpReward: 22,
    particleColors: ['#d8af93', '#a88067', '#7a7a7a', '#f0cfb6'],
    textureKey: 'iron_ore',
    dropName: 'Raw Iron',
  },
  gold_ore: {
    id: 'gold_ore',
    label: 'Gold Ore',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'stone',
    breakMs: 520,
    hitsToBreak: 3,
    xpReward: 26,
    particleColors: ['#fcee4b', '#d9b527', '#7a7a7a', '#fff699'],
    textureKey: 'gold_ore',
    dropName: 'Raw Gold',
  },
  diamond_ore: {
    id: 'diamond_ore',
    label: 'Diamond Ore',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'crystal',
    breakMs: 580,
    hitsToBreak: 3,
    xpReward: 40,
    particleColors: ['#4aedd9', '#2bc7b8', '#a3fff5', '#4d4d52'],
    textureKey: 'diamond_ore',
    dropName: 'Diamond',
  },
  emerald_ore: {
    id: 'emerald_ore',
    label: 'Emerald Ore',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'crystal',
    breakMs: 560,
    hitsToBreak: 3,
    xpReward: 38,
    particleColors: ['#17dd62', '#0fa648', '#7bffab', '#525257'],
    textureKey: 'emerald_ore',
    dropName: 'Emerald',
  },
  redstone_ore: {
    id: 'redstone_ore',
    label: 'Redstone Ore',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'stone',
    breakMs: 520,
    hitsToBreak: 3,
    xpReward: 28,
    particleColors: ['#ff2a2a', '#c91212', '#ff7a7a', '#4d4d52'],
    textureKey: 'redstone_ore',
    dropName: 'Redstone Dust',
  },
  netherrack: {
    id: 'netherrack',
    label: 'Netherrack',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'stone',
    breakMs: 420,
    hitsToBreak: 2,
    xpReward: 16,
    particleColors: ['#6e2c2c', '#541f1f', '#8a3c3c', '#401616'],
    textureKey: 'netherrack',
    dropName: 'Netherrack',
  },
  nether_bricks: {
    id: 'nether_bricks',
    label: 'Nether Bricks',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'stone',
    breakMs: 520,
    hitsToBreak: 3,
    xpReward: 22,
    particleColors: ['#3b1d24', '#2b1318', '#522932', '#1f0d11'],
    textureKey: 'nether_bricks',
    dropName: 'Nether Brick',
  },
  obsidian: {
    id: 'obsidian',
    label: 'Crying Obsidian',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'crystal',
    breakMs: 650,
    hitsToBreak: 4,
    xpReward: 45,
    particleColors: ['#1f1233', '#3b1d63', '#8b3dff', '#120a1f'],
    textureKey: 'obsidian',
    dropName: 'Obsidian',
  },
  glowstone: {
    id: 'glowstone',
    label: 'Glowstone',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'crystal',
    breakMs: 400,
    hitsToBreak: 2,
    xpReward: 24,
    particleColors: ['#ffda66', '#e0a938', '#fff2b2', '#9e6b24'],
    textureKey: 'glowstone',
    dropName: 'Glowstone Dust',
  },
  end_stone: {
    id: 'end_stone',
    label: 'End Stone',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'stone',
    breakMs: 520,
    hitsToBreak: 3,
    xpReward: 28,
    particleColors: ['#e3e5a6', '#c7ca86', '#f2f4c4', '#a8ab6d'],
    textureKey: 'end_stone',
    dropName: 'End Stone',
  },
  purpur: {
    id: 'purpur',
    label: 'Purpur Block',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'stone',
    breakMs: 500,
    hitsToBreak: 3,
    xpReward: 30,
    particleColors: ['#ab7aad', '#8c5c8f', '#c799c9', '#6e4570'],
    textureKey: 'purpur_block',
    dropName: 'Purpur Block',
  },
  beacon: {
    id: 'beacon',
    label: 'Emerald Beacon',
    tool: 'pickaxe',
    toolLabel: 'Diamond Pickaxe',
    soundGroup: 'crystal',
    breakMs: 560,
    hitsToBreak: 3,
    xpReward: 60,
    particleColors: ['#5efce8', '#ffffff', '#17dd62', '#8cf7ff'],
    textureKey: 'beacon',
    dropName: 'Nether Star',
  },

  // WOOD / AXE MATERIALS (or maps cleanly to Axe!)
  oak_log: {
    id: 'oak_log',
    label: 'Oak Log',
    tool: 'axe',
    toolLabel: 'Diamond Axe',
    soundGroup: 'wood',
    breakMs: 460,
    hitsToBreak: 3,
    xpReward: 14,
    particleColors: ['#6e5435', '#543f26', '#8a6b46', '#b89460'],
    textureKey: 'oak_log_side',
    dropName: 'Oak Log',
  },
  oak_planks: {
    id: 'oak_planks',
    label: 'Oak Planks',
    tool: 'axe',
    toolLabel: 'Diamond Axe',
    soundGroup: 'wood',
    breakMs: 420,
    hitsToBreak: 2,
    xpReward: 12,
    particleColors: ['#ba9661', '#9c7b4c', '#d1ae77', '#7d6139'],
    textureKey: 'oak_planks',
    dropName: 'Oak Planks',
  },
  bookshelf: {
    id: 'bookshelf',
    label: 'Enchanted Bookshelf',
    tool: 'axe',
    toolLabel: 'Diamond Axe',
    soundGroup: 'wood',
    breakMs: 460,
    hitsToBreak: 3,
    xpReward: 25,
    particleColors: ['#ba9661', '#a82828', '#2a5fa8', '#2e8c45'],
    textureKey: 'bookshelf',
    dropName: 'Enchanted Book',
  },
  crafting_table: {
    id: 'crafting_table',
    label: 'Crafting Table',
    tool: 'axe',
    toolLabel: 'Diamond Axe',
    soundGroup: 'wood',
    breakMs: 460,
    hitsToBreak: 3,
    xpReward: 20,
    particleColors: ['#ba9661', '#7d5230', '#593920', '#d1ae77'],
    textureKey: 'crafting_table_side',
    dropName: 'Crafting Table',
  },
  chest: {
    id: 'chest',
    label: 'Loot Chest',
    tool: 'axe',
    toolLabel: 'Diamond Axe',
    soundGroup: 'wood',
    breakMs: 480,
    hitsToBreak: 3,
    xpReward: 24,
    particleColors: ['#a87632', '#825720', '#c79244', '#f2cf4e'],
    textureKey: 'chest_front',
    dropName: 'Chest',
  },
};

export function getMaterialSpec(material: McMaterial): MaterialSpec {
  return MATERIAL_SPECS[material] ?? MATERIAL_SPECS.stone;
}
