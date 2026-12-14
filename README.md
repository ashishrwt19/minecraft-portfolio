# Ashish Rawat — Interactive 3D Minecraft Biome Portfolio

An interactive, game-like 3D Minecraft portfolio website built as a standalone project (`minecraft-profile`) showcasing Ashish Rawat's full resume across **6 playable Minecraft biomes**.

## Features

- **6 Iconic 3D Minecraft Biomes**:
  1. **Overworld Plains (Spawn Point)** — Hero, summary, key metrics & interactive tool demo
  2. **Oak Library Village** — Origin story, "Artist of the Year" roots & Education bookshelves
  3. **Deepslate Diamond Caverns** — 4-stratum Career Chronicle descending from Y = 48 to Y = -58
  4. **Lush Crafting Stronghold** — Interactive 3×3 Engineering Workbench & 4 enchanted skill chests
  5. **The Nether Fortress** — 6 shipped production platforms with category filters & Book & Quill inspector
  6. **The End Citadel** — Tier-4 Emerald Beacon, direct contact portals, world stats & respawn controls
- **Context-Aware Minecraft Tool Cursor**:
  - Dynamically switches between **Diamond Pickaxe** (stone, ores, deepslate, nether bricks, obsidian, end stone), **Diamond Shovel** (grass, dirt, sand, gravel, soul sand), **Diamond Hoe** (leaves, moss, wheat, hay, nether wart, chorus), and **Diamond Axe** (oak logs, planks, bookshelves, crafting tables, chests) based on whatever UI component, background, or 3D world block you hover over.
- **100% Breakable World & UI Components**:
  - Click, hold, or `Shift+Click` (instant creative break) on **any** UI card, header, skill slot, tech badge, or 3D terrain block to crack it with 10-stage Minecraft fracture overlays, shatter it into voxel particles, earn XP, collect drops in your Loot Chest (`E`), and rebuild individual blocks or the entire world (`R`).
- **3D Free-Roam Mode (`F`)**:
  - Hide the UI overlay and fly through all 6 3D biomes using `WASD`, `Space` / `Shift`, and mouse-drag look while mining 3D terrain blocks directly.
- **Synthesized Web Audio Minecraft SFX**:
  - Material-matched block hit/break sounds, placement thuds, XP dings, UI clicks, and advancement fanfares (toggleable in the HUD).

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```
