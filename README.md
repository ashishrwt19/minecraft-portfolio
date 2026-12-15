# Ashish Rawat — 3D Minecraft Biome Portfolio

> **Associate Lead Engineer & Module Product Owner · Appricus IT Solutions**  
> **Live Site:** https://ashishrwt19.github.io/minecraft-portfolio/  
> An interactive, playable **3D Minecraft game portfolio** built with **React 19, TypeScript, Three.js, and Tailwind CSS v4** — turning a full engineering resume into a 6-biome 3D voxel adventure with real-time shaders, dynamic Minecraft tool cursors, animated mobs, slash commands, and full mobile Bedrock-style touch controls.

---

## ✨ Key Features

### 🌍 6 Playable 3D Minecraft Biomes
As you scroll, use the 9-slot Hotbar (`1–6`), or teleport via the right-edge **MAP Waypoint Rail** / `/tp` commands, the Three.js camera flies seamlessly through a continuous solid-voxel 3D world with real-time sky, fog, lighting, and atmosphere transitions:

1. **Overworld Plains (Spawn Point)** — Unobstructed Minecraft Main Menu floating over a sunlit 3D panorama (wood & cobblestone bridge, shimmering river, wildflowers, flickering torches, oak trees, grazing voxel Sheep, buzzing Bee, and a floating Emerald Shrine).
2. **Oak Library Village (Origin & Education)** — Two-page **Open Book & Quill** chronicle, Education Archives, interactive **Enchanting Table** traits, Librarian Villager, and a floating 3D spinning Enchantment Book.
3. **Deepslate Diamond Caverns (Experience)** — Interactive **Minecraft Advancements Career Tree** (`2021 → Present`) descending from `Y = 48` to `Y = -58`, glowing ore veins, Amethyst crystal clusters, wall torches, and a gliding Diamond Minecart.
4. **Lush Crafting Stronghold (Skills & Arsenal)** — Interactive **Minecraft Skill Enchanting Table** (click any of the 31 skills to slot with `64 Lapis` and enchant with `Production Scale III`, `Clean Architecture IV`, or `Lead Mastery V`), plus a **3×3 Engineering Crafting Workbench** and hanging Glow Berries.
5. **The Nether Fortress (Shipped Production Realms)** — Authentic **Multiplayer Server / Realm Selector** with green ping bars, category filters, and live links for all 6 shipped products (`KPIFire`, `Professional Growth Systems`, `ActionStrategy`, `LinkScout.com`, `GrowSkills`, `JustWines CRM & Native Android`) set over glowing lava, blue Soul-Fire Torches, a Nether Portal, and a drifting Ghast.
6. **The End Citadel (Beacon & Contact)** — **Tier-4 Emerald Beacon GUI** with one-click email copy, phone, GitHub & LinkedIn portals, **Launch Victory Fireworks**, Expedition Stats, a purple **`ENDER DRAGON · THE END CITADEL` Boss Bar**, End Crystals, dual-core white+cyan Beacon beam, and an animated soaring **3D Ender Dragon**.

### ⛏️ Interactive Game Systems
- **Pixel-Exact Dynamic Minecraft Tool Cursor** — Automatically switches between **Diamond Pickaxe** (stone, ores, deepslate, obsidian, end stone), **Diamond Shovel** (grass, dirt, sand, gravel, soul sand), **Diamond Hoe** (leaves, moss, wheat, hay, nether wart, chorus), and **Diamond Axe** (logs, planks, bookshelves, crafting tables, chests) with tip-aligned cursor coordinates and chopping swing animation.
- **3D Voxel Mining & Building** — Left-click any 3D block in the background world (or dedicated **Mineable Relic Blocks** across biomes) to crack & shatter it into voxel particles for XP and Loot Chest drops (`E`). **Right-click** any 3D block face to place new 3D blocks! Press **`R`** anytime to rebuild the entire world.
- **Real-Time Shaders, Weather & Sky Cycle** — Toggle live between **`BSL`**, **`VIBRANT`**, and **`CLASSIC`** shader presets (real-time `PCFSoftShadowMap` shadows + `ACESFilmicToneMapping`), cycle **`Day` / `Sunset` / `Night`** (with a 650-star Sky Dome & Pixel Moon), and switch 3D **`Clear` / `Rain` / `Snow`** weather.
- **Interactive Slash-Command Chat (`/` or `T`)** — Run commands like `/tp end`, `/weather snow`, `/time set night`, `/enchant all`, `/summon fireworks`, `/gamemode creative`, `/resume`, `/rebuild`, or `/help`.
- **Signed Written-Book Resume (`RESUME`)** — One-click print/PDF-ready structured resume modal for recruiters.
- **World Advancements (`L`) & Procedural Web Audio** — 12 unlockable achievements with toast fanfares, material-matched block SFX, firework pops, and a toggleable C418-inspired **Ambient Piano Music (`M`)** engine (100% Web Audio API, zero external audio files).
- **Mobile Bedrock / Pocket Edition Experience** — Compact mobile top bar + **Bedrock Game Menu**, 390px-safe responsive Hotbar, and a playable **3D Touch Sandbox** with a translucent **Virtual D-Pad (`↑ ↓ ← →` + `UP`/`DN`)**, touch drag-to-look, and a **`MINE` / `BUILD`** tap mode toggle.

---

## 🎮 Controls & Shortcuts

| Input | Action |
| --- | --- |
| `1` – `6` | Teleport to Biome 01 – 06 |
| `7` – `9` | Lock / Unlock Pickaxe, Shovel, or Hoe (Auto-Switch by default) |
| `F` | Toggle 3D Free-Roam Sandbox (`WASD` + `Space`/`Shift` + Drag Look) |
| `Left-Click` | Mine 3D terrain blocks or Mineable Relic Blocks (`Shift+Click` = instant break) |
| `Right-Click` | Place a new 3D block on any hovered 3D block face |
| `/` or `T` | Open Minecraft Slash-Command Chat Console |
| `E` | Open Loot Inventory Chest |
| `L` | Open World Advancements Trophy Tracker |
| `M` | Toggle Ambient Minecraft Piano Music |
| `R` | Rebuild all broken blocks & reset world |
| `Esc` | Close active modal or exit 3D Free Roam |

---

## 🛠 Tech Stack

- **Core:** React 19, TypeScript, Vite 6
- **3D Graphics & Shaders:** Three.js (`PCFSoftShadowMap`, `ACESFilmicToneMapping`, procedural 16×16 `NearestFilter` CanvasTextures, Raycasting)
- **Styling & Icons:** Tailwind CSS v4, Pixel fonts (`Press Start 2P`, `VT323`, `Space Grotesk`), custom 16×16 crisp SVG pixel sprites, Lucide React
- **Audio:** Procedural Web Audio API synthesizer (SFX + ambient piano music)

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone git@github.com:ashishrwt19/minecraft-portfolio.git
cd minecraft-portfolio

# Install dependencies
npm install

# Start local development server (http://localhost:5175)
npm run dev

# Type-check and create production build
npm run build

# Preview production build
npm run preview
```

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── biomes/
│   │   ├── SpawnBiome.tsx            # Biome 01: Overworld Plains Minecraft Main Menu
│   │   ├── ForestBiome.tsx           # Biome 02: Open Book & Quill + Education Archives
│   │   ├── CavernsBiome.tsx          # Biome 03: Minecraft Advancements Career Tree
│   │   ├── JungleBiome.tsx           # Biome 04: Skill Enchanting Table + 3x3 Workbench
│   │   ├── NetherBiome.tsx           # Biome 05: Multiplayer Realm / Project Selector
│   │   └── EndBiome.tsx              # Biome 06: Tier-4 Emerald Beacon & Contact
│   ├── AdvancementsModal.tsx         # 12-trophy World Advancements progress modal
│   ├── BiomeAtmosphereOverlay.tsx    # Shader vignette bloom + wide-desktop MAP rail
│   ├── GameHud.tsx                   # Desktop/Mobile HUD, Bedrock Menu, Hotbar & D-Pad
│   ├── MineableRelicBlock.tsx        # Crackable lore/XP relic blocks
│   ├── MinecraftChat.tsx             # Interactive / slash-command chat console
│   ├── MinecraftCursor.tsx           # Pixel-exact dynamic Pickaxe/Shovel/Hoe/Axe cursor
│   ├── MinecraftWorldCanvas.tsx      # 3D Three.js multi-biome world, mobs, shadows & weather
│   ├── MiniVoxelCube.tsx             # 3D CSS rotating isometric Minecraft block badge
│   ├── ParticleCanvas.tsx            # 60fps block debris, XP floats & fireworks rockets
│   ├── ResumeBookModal.tsx           # Printable Signed Written-Book full resume
│   └── TitleIntro.tsx                # Chunk-loading entrance curtain
├── context/
│   └── MinecraftGameContext.tsx      # Global biome, XP, inventory, shaders & HUD state
├── data/
│   └── profile.ts                    # Resume data, biomes, crafting recipes & splash texts
├── utils/
│   ├── mcAudio.ts                    # Web Audio SFX & ambient Note Block piano engine
│   ├── mcIcons.tsx                   # Pixel-exact 16x16 SVG Minecraft tools & HUD icons
│   ├── mcMaterials.ts                # Block material specs & tool auto-switch mapping
│   └── mcTextures.ts                 # Procedural 16x16 pixel-art textures & crack stages
├── App.tsx
├── index.css
└── main.tsx
```

---

## ✏️ Customization

Update [`src/data/profile.ts`](src/data/profile.ts) to edit biographical details, work experience, projects, skills, education, social links, or crafting recipes.

---

© Ashish Rawat · Crafted with voxels, shaders & Three.js.
