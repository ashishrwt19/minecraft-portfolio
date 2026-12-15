import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useMinecraftGame } from '../context/MinecraftGameContext';
import { getThreeTexture } from '../utils/mcTextures';
import { getMaterialSpec, type McMaterial } from '../utils/mcMaterials';

interface VoxelRecord {
  mesh: THREE.Mesh;
  material: McMaterial;
  label: string;
  originPos: THREE.Vector3;
}

interface DebrisParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  life: number;
  maxLife: number;
}

interface BiomeAtmosphere {
  z: number;
  sky: THREE.Color;
  fog: THREE.Color;
  sunIntensity: number;
  ambientIntensity: number;
  lightColor: THREE.Color;
}

const BIOME_ATMOSPHERES: BiomeAtmosphere[] = [
  {
    z: 8,
    sky: new THREE.Color('#6db3ff'),
    fog: new THREE.Color('#9ed1ff'),
    sunIntensity: 1.45,
    ambientIntensity: 0.9,
    lightColor: new THREE.Color('#fff9e6'),
  },
  {
    z: -36,
    sky: new THREE.Color('#5a9ee8'),
    fog: new THREE.Color('#8ec7a8'),
    sunIntensity: 1.35,
    ambientIntensity: 0.85,
    lightColor: new THREE.Color('#fff2cc'),
  },
  {
    z: -78,
    sky: new THREE.Color('#101522'),
    fog: new THREE.Color('#161c2e'),
    sunIntensity: 0.55,
    ambientIntensity: 0.65,
    lightColor: new THREE.Color('#8cbcff'),
  },
  {
    z: -118,
    sky: new THREE.Color('#1e4f3f'),
    fog: new THREE.Color('#286148'),
    sunIntensity: 1.15,
    ambientIntensity: 0.85,
    lightColor: new THREE.Color('#d2ffcf'),
  },
  {
    z: -158,
    sky: new THREE.Color('#2e090c'),
    fog: new THREE.Color('#541315'),
    sunIntensity: 0.9,
    ambientIntensity: 0.72,
    lightColor: new THREE.Color('#ff884d'),
  },
  {
    z: -196,
    sky: new THREE.Color('#0c0716'),
    fog: new THREE.Color('#190e2e'),
    sunIntensity: 0.8,
    ambientIntensity: 0.7,
    lightColor: new THREE.Color('#d89cff'),
  },
];

function lerpAtmosphere(z: number, dayTime: 'day' | 'sunset' | 'night') {
  let a = BIOME_ATMOSPHERES[0];
  let b = BIOME_ATMOSPHERES[BIOME_ATMOSPHERES.length - 1];
  for (let i = 0; i < BIOME_ATMOSPHERES.length - 1; i++) {
    if (z <= BIOME_ATMOSPHERES[i].z && z >= BIOME_ATMOSPHERES[i + 1].z) {
      a = BIOME_ATMOSPHERES[i];
      b = BIOME_ATMOSPHERES[i + 1];
      break;
    }
  }
  if (z > BIOME_ATMOSPHERES[0].z) {
    a = b = BIOME_ATMOSPHERES[0];
  } else if (z < BIOME_ATMOSPHERES[BIOME_ATMOSPHERES.length - 1].z) {
    a = b = BIOME_ATMOSPHERES[BIOME_ATMOSPHERES.length - 1];
  }
  const span = a.z - b.z;
  const t = span === 0 ? 0 : Math.max(0, Math.min(1, (a.z - z) / span));

  const sky = a.sky.clone().lerp(b.sky, t);
  const fog = a.fog.clone().lerp(b.fog, t);
  const lightColor = a.lightColor.clone().lerp(b.lightColor, t);
  let sunIntensity = THREE.MathUtils.lerp(a.sunIntensity, b.sunIntensity, t);
  let ambientIntensity = THREE.MathUtils.lerp(a.ambientIntensity, b.ambientIntensity, t);

  // Apply Day/Sunset/Night tint mainly to Overworld/Forest/Jungle biomes (z > -60)
  if (z > -65) {
    const overworldWeight = Math.min(1, Math.max(0, (z + 65) / 55));
    if (dayTime === 'sunset') {
      sky.lerp(new THREE.Color('#d96846'), overworldWeight * 0.7);
      fog.lerp(new THREE.Color('#f08a5d'), overworldWeight * 0.65);
      lightColor.lerp(new THREE.Color('#ffad66'), overworldWeight * 0.8);
      sunIntensity *= 0.85;
    } else if (dayTime === 'night') {
      sky.lerp(new THREE.Color('#091024'), overworldWeight * 0.92);
      fog.lerp(new THREE.Color('#101936'), overworldWeight * 0.88);
      lightColor.lerp(new THREE.Color('#8fb2ff'), overworldWeight * 0.85);
      sunIntensity *= 0.45;
      ambientIntensity *= 0.72;
    }
  }

  return { sky, fog, sunIntensity, ambientIntensity, lightColor };
}

export const MinecraftWorldCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const {
    freeRoam,
    dayTime,
    weather,
    touchActionMode,
    shaderPreset,
    respawnNonce,
    setHoverInfo,
    breakBlock,
    registerBlockPlaced,
    triggerSwing,
  } = useMinecraftGame();

  const freeRoamRef = useRef(freeRoam);
  const dayTimeRef = useRef(dayTime);
  const weatherRef = useRef(weather);
  const touchActionRef = useRef(touchActionMode);
  const shaderRef = useRef(shaderPreset);
  const setHoverRef = useRef(setHoverInfo);
  const breakBlockRef = useRef(breakBlock);
  const registerPlacedRef = useRef(registerBlockPlaced);
  const triggerSwingRef = useRef(triggerSwing);

  freeRoamRef.current = freeRoam;
  dayTimeRef.current = dayTime;
  weatherRef.current = weather;
  touchActionRef.current = touchActionMode;
  shaderRef.current = shaderPreset;
  setHoverRef.current = setHoverInfo;
  breakBlockRef.current = breakBlock;
  registerPlacedRef.current = registerBlockPlaced;
  triggerSwingRef.current = triggerSwing;

  const hiddenVoxelsRef = useRef<VoxelRecord[]>([]);
  const placedVoxelsRef = useRef<VoxelRecord[]>([]);

  // Restore all mined 3D blocks and clear custom placed blocks when respawnNonce changes
  useEffect(() => {
    if (respawnNonce === 0) return;
    hiddenVoxelsRef.current.forEach((rec) => {
      rec.mesh.visible = true;
      rec.mesh.scale.set(1, 1, 1);
    });
    hiddenVoxelsRef.current = [];
    placedVoxelsRef.current.forEach((rec) => {
      rec.mesh.visible = false;
      rec.mesh.parent?.remove(rec.mesh);
    });
    placedVoxelsRef.current = [];
  }, [respawnNonce]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#6db3ff');
    scene.fog = new THREE.FogExp2('#9ed1ff', 0.022);

    const camera = new THREE.PerspectiveCamera(
      62,
      window.innerWidth / window.innerHeight,
      0.1,
      160
    );
    camera.position.set(0, 5.8, 12);

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      powerPreference: 'high-performance',
    });
    const isNarrow = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrow ? 1.35 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isNarrow;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight('#ffffff', 0.8);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight('#d9eeff', '#354534', 0.55);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight('#fff5db', 1.65);
    sunLight.position.set(24, 38, 16);
    if (!isNarrow) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.width = 1024;
      sunLight.shadow.mapSize.height = 1024;
      sunLight.shadow.camera.near = 5;
      sunLight.shadow.camera.far = 120;
      sunLight.shadow.camera.left = -36;
      sunLight.shadow.camera.right = 36;
      sunLight.shadow.camera.top = 36;
      sunLight.shadow.camera.bottom = -36;
      sunLight.shadow.bias = -0.0012;
    }
    scene.add(sunLight);
    scene.add(sunLight.target);

    // Biome local accent point lights
    const cavernLight = new THREE.PointLight('#ffaa44', 3.5, 36);
    cavernLight.position.set(0, 5.5, -80);
    scene.add(cavernLight);

    const diamondLight = new THREE.PointLight('#4aedd9', 2.8, 28);
    diamondLight.position.set(-7, 4.5, -86);
    scene.add(diamondLight);

    const netherLight = new THREE.PointLight('#ff551a', 5.2, 46);
    netherLight.position.set(0, 6, -158);
    scene.add(netherLight);

    const portalLight = new THREE.PointLight('#a84dff', 4.0, 26);
    portalLight.position.set(7, 5, -162);
    scene.add(portalLight);

    const beaconLight = new THREE.PointLight('#64fff0', 5.0, 44);
    beaconLight.position.set(0, 9, -200);
    scene.add(beaconLight);

    // Cached reusable Three.js materials per McMaterial (2x2x2 solid voxel grid)
    const boxGeo = new THREE.BoxGeometry(2, 2, 2);
    const matCache = new Map<string, THREE.Material | THREE.Material[]>();

    const makeFaceMat = (texKey: string, emissive?: string, emissiveIntensity = 0) =>
      new THREE.MeshLambertMaterial({
        map: getThreeTexture(texKey),
        emissive: emissive ? new THREE.Color(emissive) : undefined,
        emissiveIntensity,
      });

    const getBlockMaterial = (mat: McMaterial): THREE.Material | THREE.Material[] => {
      const existing = matCache.get(mat);
      if (existing) return existing;

      let result: THREE.Material | THREE.Material[];
      if (mat === 'grass') {
        const side = makeFaceMat('grass_side');
        const top = makeFaceMat('grass_top');
        const bottom = makeFaceMat('dirt');
        result = [side, side, top, bottom, side, side];
      } else if (mat === 'oak_log') {
        const side = makeFaceMat('oak_log_side');
        const top = makeFaceMat('oak_log_top');
        result = [side, side, top, top, side, side];
      } else if (mat === 'crafting_table') {
        const side = makeFaceMat('crafting_table_side');
        const top = makeFaceMat('crafting_table_top');
        const bottom = makeFaceMat('oak_planks');
        result = [side, side, top, bottom, side, side];
      } else if (mat === 'glowstone') {
        result = makeFaceMat('glowstone', '#ffbb33', 0.48);
      } else if (mat === 'beacon') {
        result = makeFaceMat('beacon', '#5efce8', 0.65);
      } else if (mat === 'diamond_ore') {
        result = makeFaceMat('diamond_ore', '#2be8d5', 0.22);
      } else if (mat === 'emerald_ore') {
        result = makeFaceMat('emerald_ore', '#17dd62', 0.22);
      } else if (mat === 'redstone_ore') {
        result = makeFaceMat('redstone_ore', '#ff2222', 0.24);
      } else {
        const spec = getMaterialSpec(mat);
        result = makeFaceMat(spec.textureKey);
      }

      matCache.set(mat, result);
      return result;
    };

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const voxels: VoxelRecord[] = [];
    const occupied = new Set<string>();

    const addBlock = (
      x: number,
      y: number,
      z: number,
      material: McMaterial,
      label?: string
    ) => {
      const key = `${x},${y},${z}`;
      if (occupied.has(key)) return;
      occupied.add(key);

      const mesh = new THREE.Mesh(boxGeo, getBlockMaterial(material));
      mesh.position.set(x, y * 2, z);
      if (!isNarrow) {
        mesh.castShadow = y >= 1;
        mesh.receiveShadow = true;
      }
      const spec = getMaterialSpec(material);
      const record: VoxelRecord = {
        mesh,
        material,
        label: label || spec.label,
        originPos: new THREE.Vector3(x, y * 2, z),
      };
      mesh.userData.voxelRecord = record;
      worldGroup.add(mesh);
      voxels.push(record);
    };

    const addTree = (tx: number, ty: number, tz: number, height = 3) => {
      for (let h = 0; h < height; h++) {
        addBlock(tx, ty + h, tz, 'oak_log', 'Oak Tree Trunk');
      }
      const topY = ty + height;
      for (let dx = -2; dx <= 2; dx += 2) {
        for (let dz = -2; dz <= 2; dz += 2) {
          addBlock(tx + dx, topY - 1, tz + dz, 'leaves', 'Oak Canopy Leaves');
        }
      }
      addBlock(tx, topY, tz, 'leaves', 'Oak Canopy Leaves');
      addBlock(tx - 2, topY, tz, 'leaves', 'Oak Canopy Leaves');
      addBlock(tx + 2, topY, tz, 'leaves', 'Oak Canopy Leaves');
      addBlock(tx, topY, tz - 2, 'leaves', 'Oak Canopy Leaves');
      addBlock(tx, topY, tz + 2, 'leaves', 'Oak Canopy Leaves');
    };

    // =========================================================================
    // BIOME 1: OVERWORLD PLAINS (z = 6 .. -24) — Scenic Panorama Spawn
    // =========================================================================
    // Shimmering Overworld river stream cutting beneath the spawn bridge
    const waterTex = getThreeTexture('water');
    waterTex.wrapS = THREE.RepeatWrapping;
    waterTex.wrapT = THREE.RepeatWrapping;
    waterTex.repeat.set(16, 4);
    const waterPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(46, 8),
      new THREE.MeshBasicMaterial({ map: waterTex, transparent: true, opacity: 0.88 })
    );
    waterPlane.rotation.x = -Math.PI / 2;
    waterPlane.position.set(0, -0.3, -10);
    worldGroup.add(waterPlane);

    for (let z = 6; z >= -24; z -= 2) {
      for (let x = -14; x <= 14; x += 2) {
        const inRiver = z <= -8 && z >= -12;
        if (inRiver && Math.abs(x) > 2) {
          addBlock(x, -1, z, 'sand', 'Riverbed Sand');
          continue;
        }
        if (Math.abs(x) <= 2 && z > -24) {
          addBlock(x, 0, z, Math.abs(x) === 0 ? 'cobblestone' : 'oak_planks', 'Spawn Bridge');
        } else {
          const hill = Math.abs(x) >= 10 ? 1 : 0;
          addBlock(x, hill, z, 'grass', 'Plains Grass');
          if (hill > 0) addBlock(x, 0, z, 'dirt', 'Plains Dirt');
        }
      }
    }
    addTree(-10, 2, -2, 3);
    addTree(10, 2, -4, 3);
    addTree(-12, 2, -16, 3);
    addTree(10, 2, -18, 3);
    // Scenic Wheat / Hay Farm & Glowstone Lamp Posts flanking the Spawn Bridge
    addBlock(-6, 1, -4, 'hay', 'Plains Hay Bale');
    addBlock(-6, 2, -4, 'wheat', 'Golden Wheat');
    addBlock(-4, 1, -6, 'oak_log', 'Bridge Post');
    addBlock(-4, 2, -6, 'glowstone', 'Bridge Lantern');
    addBlock(4, 1, -6, 'oak_log', 'Bridge Post');
    addBlock(4, 2, -6, 'glowstone', 'Bridge Lantern');
    addBlock(6, 1, -16, 'diamond_ore', 'Spawn Relic Ore');
    addBlock(6, 2, -16, 'emerald_ore', 'Spawn Emerald Shrine');

    // Floating 3D Spinning Spawn Emblem (Emerald Core + Wireframe Halo)
    const spawnRelic = new THREE.Group();
    spawnRelic.position.set(-7.5, 6.8, -15);
    const relicCube = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 1.3, 1.3),
      makeFaceMat('emerald_block', '#17dd62', 0.35)
    );
    const relicCage = new THREE.Mesh(
      new THREE.BoxGeometry(1.85, 1.85, 1.85),
      new THREE.MeshBasicMaterial({ color: '#8effb3', wireframe: true })
    );
    spawnRelic.add(relicCube, relicCage);
    scene.add(spawnRelic);

    // =========================================================================
    // BIOME 2: OAK LIBRARY VILLAGE (z = -28 .. -62)
    // =========================================================================
    for (let z = -28; z >= -62; z -= 2) {
      for (let x = -14; x <= 14; x += 2) {
        const isPath = Math.abs(x) <= 2;
        const mat: McMaterial = isPath ? 'oak_planks' : Math.abs(x) === 4 ? 'dirt' : 'grass';
        addBlock(x, 0, z, mat, isPath ? 'Village Plank Path' : 'Village Meadow');
      }
    }
    // Left Library Bookshelf Pavilion
    for (let z = -34; z >= -52; z -= 2) {
      addBlock(-8, 1, z, 'bookshelf', 'Library Bookshelf');
      addBlock(-8, 2, z, 'bookshelf', 'Library Bookshelf');
      addBlock(-8, 3, z, 'oak_planks', 'Library Roof');
      addBlock(-10, 1, z, 'oak_log', 'Library Pillar');
      addBlock(-10, 2, z, 'oak_log', 'Library Pillar');
    }
    // Right Village Wheat & Hay Farm + Library Tower
    for (let z = -34; z >= -54; z -= 2) {
      addBlock(8, 1, z, z % 4 === 0 ? 'hay' : 'wheat', 'Village Crop');
      addBlock(10, 1, z, 'bookshelf', 'Archive Bookshelf');
      addBlock(10, 2, z, 'bookshelf', 'Archive Bookshelf');
      addBlock(10, 3, z, 'glowstone', 'Library Lantern');
    }
    addTree(-12, 1, -30, 5);
    addTree(12, 1, -56, 4);

    // =========================================================================
    // BIOME 3: DEEPSLATE DIAMOND CAVERNS (z = -66 .. -102)
    // =========================================================================
    const oreCycle: McMaterial[] = ['diamond_ore', 'gold_ore', 'emerald_ore', 'iron_ore', 'redstone_ore'];
    for (let z = -66; z >= -102; z -= 2) {
      for (let x = -12; x <= 12; x += 2) {
        const floorMat: McMaterial = Math.abs(x) <= 2 ? 'gravel' : 'deepslate';
        addBlock(x, 0, z, floorMat, floorMat === 'gravel' ? 'Cavern Gravel' : 'Deepslate Floor');
      }
      // Cavern side walls & ceiling arches with embedded glowing ores
      for (let y = 1; y <= 4; y++) {
        const idxL = Math.abs((z + y * 3) % oreCycle.length);
        const idxR = Math.abs((z + y * 5 + 2) % oreCycle.length);
        const leftMat: McMaterial = y === 2 || y === 3 ? oreCycle[idxL] : 'deepslate';
        const rightMat: McMaterial = y === 2 || y === 3 ? oreCycle[idxR] : 'stone';
        addBlock(-10, y, z, leftMat);
        addBlock(-8, y === 1 ? 1 : y, z, y === 1 ? 'cobblestone' : leftMat);
        addBlock(10, y, z, rightMat);
        addBlock(8, y === 1 ? 1 : y, z, y === 1 ? 'cobblestone' : rightMat);
      }
      // Overhead cavern ceiling arch
      if (z % 6 === 0) {
        for (let cx = -6; cx <= 6; cx += 2) {
          addBlock(cx, 5, z, Math.abs(cx) === 2 ? 'glowstone' : 'deepslate', 'Cavern Arch');
        }
      }
    }

    // =========================================================================
    // BIOME 4: LUSH CRAFTING STRONGHOLD (z = -106 .. -142)
    // =========================================================================
    for (let z = -106; z >= -142; z -= 2) {
      for (let x = -14; x <= 14; x += 2) {
        const mat: McMaterial =
          Math.abs(x) <= 2 ? 'cobblestone' : (x + z) % 4 === 0 ? 'moss' : 'grass';
        addBlock(x, 0, z, mat, mat === 'moss' ? 'Lush Moss Carpet' : 'Stronghold Floor');
      }
    }
    // Crafting tables, chests, and mossy jungle columns
    for (let z = -112; z >= -136; z -= 6) {
      addBlock(-8, 1, z, 'crafting_table', 'Stronghold Workbench');
      addBlock(-8, 2, z, 'chest', 'Skill Loot Chest');
      addBlock(-10, 1, z, 'moss', 'Mossy Pillar');
      addBlock(-10, 2, z, 'moss', 'Mossy Pillar');
      addBlock(-10, 3, z, 'leaves', 'Jungle Vines');
      addBlock(-10, 4, z, 'leaves', 'Jungle Vines');

      addBlock(8, 1, z, 'chest', 'Arsenal Chest');
      addBlock(8, 2, z, 'crafting_table', 'Master Workbench');
      addBlock(10, 1, z, 'oak_log', 'Jungle Trunk');
      addBlock(10, 2, z, 'oak_log', 'Jungle Trunk');
      addBlock(10, 3, z, 'leaves', 'Jungle Canopy');
      addBlock(10, 4, z, 'glowstone', 'Spore Lantern');
    }

    // =========================================================================
    // BIOME 5: THE NETHER FORTRESS (z = -146 .. -182)
    // =========================================================================
    // Glowing lava sea underneath
    const lavaGeo = new THREE.PlaneGeometry(56, 44);
    const lavaTex = getThreeTexture('lava');
    lavaTex.wrapS = THREE.RepeatWrapping;
    lavaTex.wrapT = THREE.RepeatWrapping;
    lavaTex.repeat.set(14, 11);
    const lavaPlane = new THREE.Mesh(
      lavaGeo,
      new THREE.MeshBasicMaterial({ map: lavaTex })
    );
    lavaPlane.rotation.x = -Math.PI / 2;
    lavaPlane.position.set(0, -1.2, -164);
    worldGroup.add(lavaPlane);

    for (let z = -146; z >= -182; z -= 2) {
      for (let x = -12; x <= 12; x += 2) {
        if (Math.abs(x) <= 4) {
          addBlock(x, 0, z, 'nether_bricks', 'Fortress Bridge');
        } else if (Math.abs(x) >= 8) {
          const mat: McMaterial = (x + z) % 4 === 0 ? 'soulsand' : 'netherrack';
          addBlock(x, 0, z, mat);
        }
      }
      if (z % 8 === 0) {
        // Nether Fortress side arches
        for (let y = 1; y <= 3; y++) {
          addBlock(-8, y, z, 'nether_bricks', 'Nether Fortress Pillar');
          addBlock(8, y, z, 'nether_bricks', 'Nether Fortress Pillar');
        }
        addBlock(-8, 4, z, 'wart', 'Nether Wart Crest');
        addBlock(8, 4, z, 'glowstone', 'Fortress Glowstone');
      }
    }
    // Iconic Obsidian Nether Portal on the right!
    for (let y = 1; y <= 4; y++) {
      addBlock(6, y, -162, 'obsidian', 'Nether Portal Frame');
      addBlock(12, y, -162, 'obsidian', 'Nether Portal Frame');
    }
    for (let x = 8; x <= 10; x += 2) {
      addBlock(x, 1, -162, 'obsidian', 'Nether Portal Frame');
      addBlock(x, 4, -162, 'obsidian', 'Nether Portal Frame');
    }
    const portalMat = new THREE.MeshBasicMaterial({
      map: getThreeTexture('portal'),
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const portalPlane = new THREE.Mesh(new THREE.PlaneGeometry(4, 4.4), portalMat);
    portalPlane.position.set(9, 5.0, -162);
    worldGroup.add(portalPlane);

    // =========================================================================
    // BIOME 6: THE END CITADEL & EMERALD BEACON (z = -186 .. -220)
    // =========================================================================
    for (let z = -186; z >= -214; z -= 2) {
      for (let x = -12; x <= 12; x += 2) {
        const dist = Math.hypot(x, z + 200);
        if (dist <= 13) {
          const mat: McMaterial = dist < 4 ? 'purpur' : 'end_stone';
          addBlock(x, 0, z, mat);
        }
      }
    }
    // Obsidian End Pillars + Spinning 3D End Crystals
    const endCrystals: THREE.Group[] = [];
    const pillarCoords: Array<[number, number, number]> = [
      [-8, -196, 4],
      [8, -196, 4],
      [-8, -208, 5],
      [8, -208, 5],
    ];
    for (const [px, pz, h] of pillarCoords) {
      for (let y = 1; y <= h; y++) {
        addBlock(px, y, pz, 'obsidian', 'End Obsidian Pillar');
      }
      const crystalGroup = new THREE.Group();
      crystalGroup.position.set(px, h * 2 + 2.2, pz);
      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.75, 0),
        new THREE.MeshBasicMaterial({ color: '#ff52e8' })
      );
      const cage = new THREE.Mesh(
        new THREE.BoxGeometry(1.45, 1.45, 1.45),
        new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true })
      );
      crystalGroup.add(core, cage);
      scene.add(crystalGroup);
      endCrystals.push(crystalGroup);
    }

    // Center Tiered Emerald Beacon Monument
    for (let dx = -2; dx <= 2; dx += 2) {
      for (let dz = -2; dz <= 2; dz += 2) {
        addBlock(dx, 1, -204 + dz, 'emerald_ore', 'Beacon Base');
      }
    }
    addBlock(0, 2, -204, 'beacon', 'End Citadel Beacon');

    // Dual-layer Glowing Beacon Light Beam (Pure White Core + Outer Translucent Cyan Halo)
    const beaconBeam = new THREE.Group();
    beaconBeam.position.set(0, 41, -204);
    const innerBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.34, 78, 8, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
      })
    );
    const outerBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 0.9, 78, 8, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#5efce8',
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
      })
    );
    beaconBeam.add(innerBeam, outerBeam);
    scene.add(beaconBeam);

    // =========================================================================
    // SHADER-GRADE BIOME MICRO-DETAILS (Wildflowers, Torches, Enchant Book, Amethyst, Glow Berries, Soul Lanterns)
    // =========================================================================
    const torchFlames: THREE.Mesh[] = [];
    const addTorch = (x: number, y: number, z: number, soul = false) => {
      const stick = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 1.05, 0.26),
        new THREE.MeshLambertMaterial({ color: '#6b4827' })
      );
      stick.position.set(x, y, z);
      const flame = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.42, 0.38),
        new THREE.MeshBasicMaterial({ color: soul ? '#42f5ff' : '#ffb833' })
      );
      flame.position.set(x, y + 0.65, z);
      scene.add(stick, flame);
      torchFlames.push(flame);
    };

    // Overworld Wildflowers (Poppies, Dandelions, Blue Orchids)
    const flowerColors = ['#e62e2e', '#ffe135', '#4ac9ff', '#ff7ae5'];
    const flowerCoords: Array<[number, number, number]> = [
      [-6, 1.35, 2], [-8, 1.35, -2], [6, 1.35, 2], [8, 1.35, -2],
      [-5, 1.35, -16], [5, 1.35, -18], [-8, 1.35, -18], [8, 1.35, -14],
      [-6, 1.35, -30], [6, 1.35, -34], [-5, 1.35, -48], [6, 1.35, -50],
    ];
    flowerCoords.forEach(([fx, fy, fz], idx) => {
      const stem = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.6, 0.16),
        new THREE.MeshLambertMaterial({ color: '#3b8c2a' })
      );
      stem.position.set(fx, fy, fz);
      const petal = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.35, 0.45),
        new THREE.MeshBasicMaterial({ color: flowerColors[idx % flowerColors.length] })
      );
      petal.position.set(fx, fy + 0.4, fz);
      scene.add(stem, petal);
    });

    // Flickering 3D Torches along Spawn Bridge, Library, Caverns & Blue Soul Torches in Nether!
    addTorch(-3, 1.5, 2);
    addTorch(3, 1.5, 2);
    addTorch(-3, 1.5, -18);
    addTorch(3, 1.5, -18);
    addTorch(-6, 1.5, -38);
    addTorch(6, 1.5, -38);
    addTorch(-6, 3.2, -74);
    addTorch(6, 3.2, -74);
    addTorch(-6, 3.2, -88);
    addTorch(6, 3.2, -88);
    addTorch(-5, 1.6, -152, true);
    addTorch(5, 1.6, -152, true);
    addTorch(-5, 1.6, -172, true);
    addTorch(5, 1.6, -172, true);

    // Floating Spinning Open Enchantment Book in Oak Library Village!
    addBlock(-4, 1, -44, 'obsidian', 'Village Enchanting Altar');
    const floatingBook = new THREE.Group();
    floatingBook.position.set(-4, 3.8, -44);
    const pageL = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.08, 1.05),
      new THREE.MeshBasicMaterial({ color: '#f5e8c2' })
    );
    pageL.position.set(-0.34, 0, 0);
    pageL.rotation.z = 0.35;
    const pageR = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.08, 1.05),
      new THREE.MeshBasicMaterial({ color: '#f5e8c2' })
    );
    pageR.position.set(0.34, 0, 0);
    pageR.rotation.z = -0.35;
    const cover = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.08, 1.15),
      new THREE.MeshLambertMaterial({ color: '#8f2020' })
    );
    cover.position.set(0, -0.14, 0);
    floatingBook.add(pageL, pageR, cover);
    scene.add(floatingBook);

    // Glowing Amethyst Crystal Clusters inside Deepslate Caverns!
    const amethystMat = new THREE.MeshBasicMaterial({ color: '#c06eff' });
    [[-6.5, 4.5, -78], [6.5, 5.2, -82], [-6.5, 3.8, -94], [6.5, 4.6, -96]].forEach(([ax, ay, az]) => {
      const cluster = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), amethystMat);
      cluster.position.set(ax, ay, az);
      cluster.rotation.set(0.4, 0.8, 0.3);
      scene.add(cluster);
    });

    // Hanging Lush Glow Berries in Stronghold!
    const vineMat = new THREE.MeshLambertMaterial({ color: '#398a2b' });
    const berryMat = new THREE.MeshBasicMaterial({ color: '#ffcb47' });
    [[-6, 9, -114], [6, 9.5, -118], [-6, 8.8, -128], [6, 9.2, -132]].forEach(([vx, vy, vz]) => {
      const vine = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.6, 0.2), vineMat);
      vine.position.set(vx, vy, vz);
      const berry = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), berryMat);
      berry.position.set(vx, vy - 1.9, vz);
      scene.add(vine, berry);
    });

    // =========================================================================
    // VOLUMETRIC VOXEL CLOUDS, SUN + GLOWING HALO, PIXEL MOON & STARRY SKY DOME
    // =========================================================================
    const cloudGroup = new THREE.Group();
    const cloudMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.86,
    });
    const cloudPositions = [
      [-12, 18, -8, 6, 1.2, 4],
      [10, 20, -18, 8, 1.2, 5],
      [-8, 19, -38, 7, 1.2, 4],
      [14, 21, -48, 6, 1.2, 4],
      [0, 22, -26, 5, 1.1, 3],
    ];
    for (const [cx, cy, cz, sx, sy, sz] of cloudPositions) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), cloudMat);
      c.position.set(cx, cy, cz);
      cloudGroup.add(c);
    }
    scene.add(cloudGroup);

    const sunGroup = new THREE.Group();
    const sunMesh = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 5.5, 5.5),
      new THREE.MeshBasicMaterial({ color: '#fff4a8' })
    );
    const sunHalo = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 8.5, 8.5),
      new THREE.MeshBasicMaterial({ color: '#ffd466', transparent: true, opacity: 0.25 })
    );
    sunGroup.add(sunMesh, sunHalo);
    sunGroup.position.set(22, 26, -30);
    scene.add(sunGroup);

    const moonMesh = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 4.2, 4.2),
      new THREE.MeshBasicMaterial({ color: '#eef5ff' })
    );
    moonMesh.position.set(-13, 17, -26);
    moonMesh.visible = false;
    scene.add(moonMesh);

    // 3D Starfield Sky Dome (Visible at Night, Sunset & in The End Citadel!)
    const starCount = 650;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 140;
      starPos[i * 3 + 1] = 16 + Math.random() * 42;
      starPos[i * 3 + 2] = 30 - Math.random() * 270;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#ffffff',
      size: 0.42,
      transparent: true,
      opacity: 0,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // =========================================================================
    // AMBIENT FLOATING PARTICLES ACROSS BIOMES (Spores, Embers, Ender Dust)
    // =========================================================================
    const dustCount = 260;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    const dustCols = new Float32Array(dustCount * 3);
    const cTmp = new THREE.Color();
    for (let i = 0; i < dustCount; i++) {
      const z = 10 - Math.random() * 230;
      dustPos[i * 3] = (Math.random() - 0.5) * 30;
      dustPos[i * 3 + 1] = 1 + Math.random() * 14;
      dustPos[i * 3 + 2] = z;

      if (z > -60) cTmp.set('#fff9c4');
      else if (z > -104) cTmp.set('#4aedd9');
      else if (z > -144) cTmp.set('#66ff7a');
      else if (z > -184) cTmp.set('#ff6b2b');
      else cTmp.set('#d27dff');

      dustCols[i * 3] = cTmp.r;
      dustCols[i * 3 + 1] = cTmp.g;
      dustCols[i * 3 + 2] = cTmp.b;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCols, 3));
    const dustPoints = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        size: 0.28,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
      })
    );
    scene.add(dustPoints);

    // =========================================================================
    // ANIMATED 3D VOXEL MOBS ACROSS BIOMES (Sheep, Bee, Villager, Minecart, Ghast, Ender Dragon!)
    // =========================================================================
    const solidMat = (color: string) => new THREE.MeshLambertMaterial({ color });

    // 1. Overworld Voxel Sheep
    const sheepGroup = new THREE.Group();
    const sheepWool = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 2.0), solidMat('#f2f0ea'));
    sheepWool.position.set(0, 1.15, 0);
    const sheepHead = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.85, 0.9), solidMat('#d9b69a'));
    sheepHead.position.set(0, 1.5, 1.2);
    sheepGroup.add(sheepWool, sheepHead);
    [[-0.45, -0.6], [0.45, -0.6], [-0.45, 0.6], [0.45, 0.6]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.75, 0.32), solidMat('#c4a084'));
      leg.position.set(lx, 0.38, lz);
      sheepGroup.add(leg);
    });
    sheepGroup.position.set(-7.5, 1.0, -2.5);
    scene.add(sheepGroup);

    // 2. Overworld Voxel Bee
    const beeGroup = new THREE.Group();
    const beeBody = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.55, 0.95), solidMat('#f5c936'));
    const beeStripe = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.57, 0.25), solidMat('#2b2016'));
    const beeWingL = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.45), solidMat('#e6f7ff'));
    beeWingL.position.set(-0.5, 0.35, 0);
    const beeWingR = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.45), solidMat('#e6f7ff'));
    beeWingR.position.set(0.5, 0.35, 0);
    beeGroup.add(beeBody, beeStripe, beeWingL, beeWingR);
    beeGroup.position.set(-5.5, 5.4, -5);
    scene.add(beeGroup);

    // 3. Village Librarian Villager
    const villagerGroup = new THREE.Group();
    const vRobe = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.8, 0.75), solidMat('#6b4426'));
    vRobe.position.set(0, 1.2, 0);
    const vApron = new THREE.Mesh(new THREE.BoxGeometry(1.14, 1.2, 0.78), solidMat('#e8e2d0'));
    vApron.position.set(0, 1.05, 0.02);
    const vHead = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.25, 0.95), solidMat('#c79470'));
    vHead.position.set(0, 2.75, 0);
    const vHat = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.38, 1.06), solidMat('#a82828'));
    vHat.position.set(0, 3.45, 0);
    const vNose = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.45, 0.28), solidMat('#b5825e'));
    vNose.position.set(0, 2.55, 0.54);
    villagerGroup.add(vRobe, vApron, vHead, vHat, vNose);
    villagerGroup.position.set(-5.2, 1.0, -40);
    villagerGroup.rotation.y = 0.55;
    scene.add(villagerGroup);

    // 4. Cavern Minecart
    const minecartGroup = new THREE.Group();
    const cartBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.9, 2.1), solidMat('#636873'));
    cartBase.position.set(0, 0.5, 0);
    const cartGem = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.7, 0.9),
      makeFaceMat('diamond_ore', '#4aedd9', 0.4)
    );
    cartGem.position.set(0, 1.05, 0);
    minecartGroup.add(cartBase, cartGem);
    minecartGroup.position.set(0, 1.1, -82);
    scene.add(minecartGroup);

    // 5. Nether Floating Ghast
    const ghastGroup = new THREE.Group();
    const ghastCube = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.4, 3.4), solidMat('#ececec'));
    ghastGroup.add(ghastCube);
    const gEyeL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.35, 0.1), solidMat('#2e2024'));
    gEyeL.position.set(-0.75, 0.3, 1.72);
    const gEyeR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.35, 0.1), solidMat('#2e2024'));
    gEyeR.position.set(0.75, 0.3, 1.72);
    const gMouth = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, 0.1), solidMat('#8f2020'));
    gMouth.position.set(0, -0.65, 1.72);
    ghastGroup.add(gEyeL, gEyeR, gMouth);
    for (let tx = -1.1; tx <= 1.1; tx += 1.1) {
      for (let tz = -0.9; tz <= 0.9; tz += 0.9) {
        const tent = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.2, 0.35), solidMat('#dcdcdc'));
        tent.position.set(tx, -2.6, tz);
        ghastGroup.add(tent);
      }
    }
    ghastGroup.position.set(-9, 10.5, -166);
    scene.add(ghastGroup);

    // 6. Articulated 3D Voxel Ender Dragon circling The End Citadel!
    const dragonGroup = new THREE.Group();
    const dBody = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.6, 5.2), solidMat('#14121a'));
    const dSpine = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 4.4), solidMat('#4b4757'));
    dSpine.position.set(0, 0.95, 0);
    const dHead = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.3, 2.0), solidMat('#1a1721'));
    dHead.position.set(0, 0.25, 3.4);
    const dEyeL = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.24, 0.2),
      new THREE.MeshBasicMaterial({ color: '#e85cff' })
    );
    dEyeL.position.set(-0.55, 0.45, 4.35);
    const dEyeR = dEyeL.clone();
    dEyeR.position.x = 0.55;
    const dTail = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 4.4), solidMat('#14121a'));
    dTail.position.set(0, -0.1, -4.6);

    const wingPivotL = new THREE.Group();
    wingPivotL.position.set(-0.95, 0.4, 0.3);
    const dWingL = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.2, 2.8), solidMat('#221d2b'));
    dWingL.position.set(-3.4, 0, 0);
    wingPivotL.add(dWingL);

    const wingPivotR = new THREE.Group();
    wingPivotR.position.set(0.95, 0.4, 0.3);
    const dWingR = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.2, 2.8), solidMat('#221d2b'));
    dWingR.position.set(3.4, 0, 0);
    wingPivotR.add(dWingR);

    dragonGroup.add(dBody, dSpine, dHead, dEyeL, dEyeR, dTail, wingPivotL, wingPivotR);
    dragonGroup.position.set(0, 15, -204);
    scene.add(dragonGroup);

    // =========================================================================
    // 3D WEATHER SYSTEM (Rain Streaks & Gentle Voxel Snowflakes)
    // =========================================================================
    const weatherCount = 420;
    const weatherGeo = new THREE.BufferGeometry();
    const weatherPos = new Float32Array(weatherCount * 3);
    for (let i = 0; i < weatherCount; i++) {
      weatherPos[i * 3] = (Math.random() - 0.5) * 44;
      weatherPos[i * 3 + 1] = Math.random() * 24;
      weatherPos[i * 3 + 2] = (Math.random() - 0.5) * 44;
    }
    weatherGeo.setAttribute('position', new THREE.BufferAttribute(weatherPos, 3));
    const weatherMat = new THREE.PointsMaterial({
      color: '#bfe3ff',
      size: 0.34,
      transparent: true,
      opacity: 0.85,
    });
    const weatherPoints = new THREE.Points(weatherGeo, weatherMat);
    weatherPoints.visible = false;
    scene.add(weatherPoints);

    // =========================================================================
    // 3D SELECTION WIREFRAME BOX (Minecraft Black Block Outline)
    // =========================================================================
    const selectionEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.06, 2.06, 2.06)),
      new THREE.LineBasicMaterial({ color: '#000000' })
    );
    selectionEdges.visible = false;
    scene.add(selectionEdges);

    // =========================================================================
    // 3D VOXEL DEBRIS POOL
    // =========================================================================
    const debrisList: DebrisParticle[] = [];
    const debrisGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);

    const spawn3DDebris = (pos: THREE.Vector3, colors: string[]) => {
      for (let i = 0; i < 12; i++) {
        const col = colors[Math.floor(Math.random() * colors.length)] ?? '#888888';
        const m = new THREE.Mesh(debrisGeo, new THREE.MeshLambertMaterial({ color: col }));
        m.position.copy(pos).add(
          new THREE.Vector3(
            (Math.random() - 0.5) * 0.6,
            (Math.random() - 0.5) * 0.6,
            (Math.random() - 0.5) * 0.6
          )
        );
        scene.add(m);
        debrisList.push({
          mesh: m,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 5.2,
            2.2 + Math.random() * 3.8,
            (Math.random() - 0.5) * 5.2
          ),
          rotVel: new THREE.Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8),
          life: 0,
          maxLife: 0.85 + Math.random() * 0.35,
        });
      }
    };

    // =========================================================================
    // RAYCASTING, SCROLL CAMERA FLIGHT & FREE-ROAM CONTROLS
    // =========================================================================
    const raycaster = new THREE.Raycaster();
    const mouseNdc = new THREE.Vector2(-2, -2);
    const parallax = { x: 0, y: 0 };
    let hoveredRecord: VoxelRecord | null = null;
    let hoveredNormal: THREE.Vector3 | null = null;

    // Free-roam camera state
    const keys = new Set<string>();
    const roamPos = new THREE.Vector3(0, 5.5, 10);
    let roamYaw = 0;
    let roamPitch = -0.14;
    let isDraggingLook = false;
    let dragStart = { x: 0, y: 0 };
    let dragMoved = false;

    const BIOME_CAMERA_Z: Record<string, number> = {
      spawn: 11,
      forest: -29,
      caverns: -70,
      jungle: -110,
      nether: -152,
      end: -190,
    };

    const getScrollZ = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-biome]'));
      if (sections.length >= 2) {
        const anchorY = window.scrollY + window.innerHeight * 0.35;
        const stops = sections.map((el) => ({
          y: el.offsetTop,
          z: BIOME_CAMERA_Z[el.getAttribute('data-biome') || 'spawn'] ?? 11,
        }));
        if (anchorY <= stops[0].y) return stops[0].z;
        for (let i = 0; i < stops.length - 1; i++) {
          if (anchorY >= stops[i].y && anchorY <= stops[i + 1].y) {
            const span = Math.max(1, stops[i + 1].y - stops[i].y);
            const t = (anchorY - stops[i].y) / span;
            return THREE.MathUtils.lerp(stops[i].z, stops[i + 1].z, t);
          }
        }
        return stops[stops.length - 1].z;
      }
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      return THREE.MathUtils.lerp(11, -190, pct);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      parallax.x = mouseNdc.x;
      parallax.y = mouseNdc.y;

      if (freeRoamRef.current && isDraggingLook) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        if (Math.hypot(dx, dy) > 4) dragMoved = true;
        roamYaw -= dx * 0.0045;
        roamPitch = Math.max(-1.1, Math.min(1.0, roamPitch - dy * 0.0045));
        dragStart = { x: e.clientX, y: e.clientY };
      }

      // Raycast 3D world blocks if pointer is directly over the canvas (or free roam)
      const topEl = document.elementFromPoint(e.clientX, e.clientY);
      const overCanvas = topEl === renderer.domElement || freeRoamRef.current;
      if (!overCanvas) {
        selectionEdges.visible = false;
        hoveredRecord = null;
        return;
      }

      raycaster.setFromCamera(mouseNdc, camera);
      const visibleMeshes = voxels.filter((v) => v.mesh.visible).map((v) => v.mesh);
      const hits = raycaster.intersectObjects(visibleMeshes, false);
      if (hits.length > 0 && hits[0].distance < 52) {
        const rec = hits[0].object.userData.voxelRecord as VoxelRecord | undefined;
        if (rec) {
          hoveredRecord = rec;
          hoveredNormal = hits[0].face?.normal?.clone() ?? null;
          selectionEdges.position.copy(rec.mesh.position);
          selectionEdges.visible = true;
          setHoverRef.current(rec.material, `3D ${rec.label}`);
          return;
        }
      }
      selectionEdges.visible = false;
      hoveredRecord = null;
      hoveredNormal = null;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if (freeRoamRef.current) {
        isDraggingLook = true;
        dragMoved = false;
        dragStart = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const wasDrag = dragMoved;
      isDraggingLook = false;
      dragMoved = false;
      if (wasDrag) return;

      const topEl = document.elementFromPoint(e.clientX, e.clientY);
      const overCanvas = topEl === renderer.domElement || freeRoamRef.current;
      if (!overCanvas) return;

      // Support single-tap raycasting on touch devices where pointermove didn't fire beforehand
      let targetRec = hoveredRecord;
      let targetNorm = hoveredNormal;
      if (!targetRec) {
        mouseNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouseNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouseNdc, camera);
        const visibleMeshes = voxels.filter((v) => v.mesh.visible).map((v) => v.mesh);
        const hits = raycaster.intersectObjects(visibleMeshes, false);
        if (hits.length > 0 && hits[0].distance < 52) {
          targetRec = (hits[0].object.userData.voxelRecord as VoxelRecord) ?? null;
          targetNorm = hits[0].face?.normal?.clone() ?? null;
        }
      }
      if (!targetRec || !targetRec.mesh.visible) return;

      // In Free-Roam Touch Build mode, tapping places a new 3D block!
      if (freeRoamRef.current && touchActionRef.current === 'build' && targetNorm) {
        const newPos = targetRec.mesh.position.clone().addScaledVector(targetNorm, 2);
        const placedMesh = new THREE.Mesh(boxGeo, getBlockMaterial(targetRec.material));
        placedMesh.position.copy(newPos);
        const placedRecord: VoxelRecord = {
          mesh: placedMesh,
          material: targetRec.material,
          label: `Placed ${targetRec.label}`,
          originPos: newPos.clone(),
        };
        placedMesh.userData.voxelRecord = placedRecord;
        worldGroup.add(placedMesh);
        voxels.push(placedRecord);
        placedVoxelsRef.current.push(placedRecord);
        triggerSwingRef.current(false);
        registerPlacedRef.current();
        return;
      }

      // Mine the 3D block!
      const rec = targetRec;
      rec.mesh.visible = false;
      hiddenVoxelsRef.current.push(rec);
      selectionEdges.visible = false;
      hoveredRecord = null;
      hoveredNormal = null;

      const spec = getMaterialSpec(rec.material);
      spawn3DDebris(rec.mesh.position, spec.particleColors);
      triggerSwingRef.current(false);
      breakBlockRef.current({
        material: rec.material,
        label: rec.label,
        clientX: e.clientX,
        clientY: e.clientY,
      });
    };

    const onDpad = (e: Event) => {
      const detail = (e as CustomEvent<{ code: string; pressed: boolean }>).detail;
      if (!detail) return;
      if (detail.pressed) keys.add(detail.code);
      else keys.delete(detail.code);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      keys.add(e.code);
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.code);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    // Right-click in 3D world places a new 3D voxel block on the hovered face!
    const onContextMenu = (e: MouseEvent) => {
      const topEl = document.elementFromPoint(e.clientX, e.clientY);
      const overCanvas = topEl === renderer.domElement || freeRoamRef.current;
      if (!overCanvas || !hoveredRecord || !hoveredNormal) return;
      e.preventDefault();

      const newPos = hoveredRecord.mesh.position
        .clone()
        .addScaledVector(hoveredNormal, 2);

      const placedMesh = new THREE.Mesh(boxGeo, getBlockMaterial(hoveredRecord.material));
      placedMesh.position.copy(newPos);
      const placedRecord: VoxelRecord = {
        mesh: placedMesh,
        material: hoveredRecord.material,
        label: `Placed ${hoveredRecord.label}`,
        originPos: newPos.clone(),
      };
      placedMesh.userData.voxelRecord = placedRecord;
      worldGroup.add(placedMesh);
      voxels.push(placedRecord);
      placedVoxelsRef.current.push(placedRecord);
      triggerSwingRef.current(false);
      registerPlacedRef.current();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mc-dpad', onDpad);
    window.addEventListener('resize', onResize);

    // Sync roamPos when entering freeRoam
    let prevFreeRoam = freeRoamRef.current;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (freeRoamRef.current && !prevFreeRoam) {
        roamPos.copy(camera.position);
        roamYaw = 0;
        roamPitch = -0.14;
      }
      prevFreeRoam = freeRoamRef.current;

      if (freeRoamRef.current) {
        const speed = 16 * dt;
        const forward = new THREE.Vector3(-Math.sin(roamYaw), 0, -Math.cos(roamYaw));
        const right = new THREE.Vector3(Math.cos(roamYaw), 0, -Math.sin(roamYaw));
        if (keys.has('KeyW') || keys.has('ArrowUp')) roamPos.addScaledVector(forward, speed);
        if (keys.has('KeyS') || keys.has('ArrowDown')) roamPos.addScaledVector(forward, -speed);
        if (keys.has('KeyD') || keys.has('ArrowRight')) roamPos.addScaledVector(right, speed);
        if (keys.has('KeyA') || keys.has('ArrowLeft')) roamPos.addScaledVector(right, -speed);
        if (keys.has('Space')) roamPos.y += speed * 0.7;
        if (keys.has('ShiftLeft') || keys.has('ShiftRight')) roamPos.y -= speed * 0.7;

        roamPos.y = Math.max(2.2, Math.min(22, roamPos.y));
        roamPos.z = Math.max(-216, Math.min(18, roamPos.z));
        roamPos.x = Math.max(-20, Math.min(20, roamPos.x));

        camera.position.lerp(roamPos, 0.2);
        const lookDir = new THREE.Vector3(
          -Math.sin(roamYaw) * Math.cos(roamPitch),
          Math.sin(roamPitch),
          -Math.cos(roamYaw) * Math.cos(roamPitch)
        );
        camera.lookAt(camera.position.clone().add(lookDir));
      } else {
        const targetZ = getScrollZ();
        const targetX = parallax.x * 2.2 + Math.sin(t * 0.35) * 0.35;
        const targetY = 6.8 + parallax.y * 0.9 + Math.sin(t * 0.7) * 0.18;
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.06);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.06);
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
        camera.lookAt(parallax.x * 1.1, 4.4 + parallax.y * 0.6, camera.position.z - 16);
      }

      // Dynamic biome atmosphere blending + Live Shader Preset tuning
      const atmo = lerpAtmosphere(camera.position.z, dayTimeRef.current);
      const preset = shaderRef.current;
      const exposureTarget = preset === 'vibrant' ? 1.22 : preset === 'bsl' ? 1.08 : 0.98;
      renderer.toneMappingExposure = THREE.MathUtils.lerp(
        renderer.toneMappingExposure,
        exposureTarget,
        0.08
      );
      if (!isNarrow) {
        renderer.shadowMap.enabled = preset !== 'classic';
      }

      // Move directional shadow frustum cleanly with camera so every biome gets crisp shadows!
      sunLight.position.set(camera.position.x + 22, 36, camera.position.z + 12);
      sunLight.target.position.set(camera.position.x, 0, camera.position.z - 14);

      (scene.background as THREE.Color).lerp(atmo.sky, 0.08);
      (scene.fog as THREE.FogExp2).color.lerp(atmo.fog, 0.08);
      const sunBoost = preset === 'vibrant' ? 1.22 : preset === 'bsl' ? 1.12 : 0.92;
      sunLight.intensity = THREE.MathUtils.lerp(
        sunLight.intensity,
        atmo.sunIntensity * sunBoost,
        0.08
      );
      sunLight.color.lerp(atmo.lightColor, 0.08);
      ambient.intensity = THREE.MathUtils.lerp(ambient.intensity, atmo.ambientIntensity, 0.08);

      // Animate Sun/Moon arc & Starfield Dome
      const isNight = dayTimeRef.current === 'night';
      const isSunset = dayTimeRef.current === 'sunset';
      const inEnd = camera.position.z < -176;
      sunGroup.visible = !isNight && !inEnd;
      moonMesh.visible = isNight && !inEnd;
      sunGroup.position.y = THREE.MathUtils.lerp(sunGroup.position.y, isSunset ? 13 : 26, 0.06);
      sunHalo.scale.setScalar(1 + Math.sin(t * 1.8) * 0.06);
      sunMesh.rotation.y = t * 0.12;
      moonMesh.rotation.y = t * 0.08;

      const targetStarOpacity = inEnd ? 0.92 : isNight ? 0.85 : isSunset ? 0.3 : 0;
      starMat.opacity = THREE.MathUtils.lerp(starMat.opacity, targetStarOpacity, 0.05);

      // Animate floating Village Enchantment Book & flickering 3D Torches
      floatingBook.position.y = 3.8 + Math.sin(t * 2.2) * 0.28;
      floatingBook.rotation.y = t * 0.95;
      torchFlames.forEach((flame, idx) => {
        const flicker = 0.88 + Math.sin(t * 11 + idx * 1.7) * 0.16;
        flame.scale.set(flicker, 0.9 + Math.cos(t * 13 + idx) * 0.22, flicker);
      });

      // Animate clouds, End Crystals, Beacon beam, Nether Portal & Lava
      cloudGroup.children.forEach((cloud, i) => {
        cloud.position.x += dt * (0.4 + (i % 3) * 0.18);
        if (cloud.position.x > 26) cloud.position.x = -26;
      });
      waterTex.offset.x = t * 0.08;
      lavaTex.offset.y = t * 0.06;
      spawnRelic.position.y = 5.2 + Math.sin(t * 1.8) * 0.4;
      relicCube.rotation.y = t * 0.9;
      relicCube.rotation.x = t * 0.5;
      relicCage.rotation.y = -t * 0.7;
      portalMat.opacity = 0.72 + Math.sin(t * 3.5) * 0.15;
      beaconBeam.rotation.y = t * 0.8;
      cavernLight.intensity = 3.2 + Math.sin(t * 7.5) * 0.45;
      netherLight.intensity = 4.8 + Math.sin(t * 5.2) * 0.6;

      endCrystals.forEach((grp, idx) => {
        grp.position.y += Math.sin(t * 2.2 + idx) * 0.006;
        grp.children[0].rotation.y = t * 1.4;
        grp.children[0].rotation.x = t * 0.9;
        grp.children[1].rotation.y = -t * 1.1;
        grp.children[1].rotation.z = t * 0.7;
      });

      // Animate Voxel Mobs across all biomes!
      sheepGroup.position.x = -7.5 + Math.sin(t * 0.45) * 2.2;
      sheepGroup.rotation.y = Math.cos(t * 0.45) > 0 ? Math.PI / 2 : -Math.PI / 2;
      sheepHead.rotation.x = Math.sin(t * 2.4) * 0.18;

      beeGroup.position.x = -5.5 + Math.cos(t * 1.3) * 1.8;
      beeGroup.position.y = 5.4 + Math.sin(t * 3.8) * 0.35;
      beeGroup.position.z = -5 + Math.sin(t * 1.1) * 1.5;
      beeWingL.rotation.z = Math.sin(t * 28) * 0.5;
      beeWingR.rotation.z = -Math.sin(t * 28) * 0.5;

      villagerGroup.rotation.y = 0.55 + Math.sin(t * 0.9) * 0.35;
      minecartGroup.position.z = -84 + Math.sin(t * 0.55) * 11;

      ghastGroup.position.y = 10.5 + Math.sin(t * 1.1) * 1.2;
      ghastGroup.position.x = -8 + Math.cos(t * 0.4) * 4.5;

      // Ender Dragon soaring orbit + wing flaps right in view around The End Citadel
      const dAngle = t * 0.45;
      dragonGroup.position.set(
        Math.cos(dAngle) * 10.5,
        10.2 + Math.sin(t * 1.4) * 1.2,
        -203 + Math.sin(dAngle) * 7.5
      );
      dragonGroup.rotation.y = -dAngle;
      wingPivotL.rotation.z = Math.sin(t * 4.5) * 0.58;
      wingPivotR.rotation.z = -Math.sin(t * 4.5) * 0.58;

      // 3D Weather (Rain / Snow) following camera
      const wMode = weatherRef.current;
      weatherPoints.visible = wMode !== 'clear';
      if (wMode !== 'clear') {
        weatherMat.color.set(wMode === 'snow' ? '#ffffff' : '#8dc8ff');
        weatherMat.size = wMode === 'snow' ? 0.38 : 0.24;
        weatherPoints.position.set(camera.position.x, 0, camera.position.z - 12);
        const wArr = weatherGeo.attributes.position.array as Float32Array;
        const fallSpeed = wMode === 'snow' ? 3.5 : 22;
        for (let i = 0; i < weatherCount; i++) {
          wArr[i * 3 + 1] -= fallSpeed * dt;
          if (wMode === 'snow') wArr[i * 3] += Math.sin(t + i) * 0.02;
          if (wArr[i * 3 + 1] < 0) wArr[i * 3 + 1] = 24;
        }
        weatherGeo.attributes.position.needsUpdate = true;
      }

      // Float ambient particles gently upward
      const posArr = dustGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < dustCount; i++) {
        posArr[i * 3 + 1] += dt * 0.45;
        if (posArr[i * 3 + 1] > 16) posArr[i * 3 + 1] = 1;
      }
      dustGeo.attributes.position.needsUpdate = true;

      // Update 3D broken-block debris physics
      for (let i = debrisList.length - 1; i >= 0; i--) {
        const d = debrisList[i];
        d.life += dt;
        if (d.life >= d.maxLife) {
          scene.remove(d.mesh);
          (d.mesh.material as THREE.Material).dispose();
          debrisList.splice(i, 1);
          continue;
        }
        d.vel.y -= 13.5 * dt;
        d.mesh.position.addScaledVector(d.vel, dt);
        d.mesh.rotation.x += d.rotVel.x * dt;
        d.mesh.rotation.y += d.rotVel.y * dt;
        const s = 1 - d.life / d.maxLife;
        d.mesh.scale.setScalar(Math.max(0.01, s));
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mc-dpad', onDpad);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`fixed inset-0 z-0 pointer-events-auto ${freeRoam ? 'touch-none' : ''}`}
    />
  );
};
