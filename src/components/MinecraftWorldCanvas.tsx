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
    respawnNonce,
    setHoverInfo,
    breakBlock,
    triggerSwing,
  } = useMinecraftGame();

  const freeRoamRef = useRef(freeRoam);
  const dayTimeRef = useRef(dayTime);
  const setHoverRef = useRef(setHoverInfo);
  const breakBlockRef = useRef(breakBlock);
  const triggerSwingRef = useRef(triggerSwing);

  freeRoamRef.current = freeRoam;
  dayTimeRef.current = dayTime;
  setHoverRef.current = setHoverInfo;
  breakBlockRef.current = breakBlock;
  triggerSwingRef.current = triggerSwing;

  const hiddenVoxelsRef = useRef<VoxelRecord[]>([]);

  // Restore all mined 3D blocks when respawnNonce changes
  useEffect(() => {
    if (respawnNonce === 0) return;
    hiddenVoxelsRef.current.forEach((rec) => {
      rec.mesh.visible = true;
      rec.mesh.scale.set(1, 1, 1);
    });
    hiddenVoxelsRef.current = [];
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight('#ffffff', 0.85);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight('#d9eeff', '#3a4a38', 0.45);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight('#fff9e6', 1.4);
    sunLight.position.set(22, 38, 18);
    scene.add(sunLight);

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

    // Translucent vertical Beacon Light Beam
    const beaconBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.72, 75, 8, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#5efce8',
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
      })
    );
    beaconBeam.position.set(0, 41, -204);
    scene.add(beaconBeam);

    // =========================================================================
    // VOLUMETRIC VOXEL CLOUDS & CUBIC SUN (Overworld)
    // =========================================================================
    const cloudGroup = new THREE.Group();
    const cloudMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.85,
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

    const sunMesh = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 5.5, 5.5),
      new THREE.MeshBasicMaterial({ color: '#fff3a1' })
    );
    sunMesh.position.set(22, 26, -30);
    scene.add(sunMesh);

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
      if (hits.length > 0 && hits[0].distance < 48) {
        const rec = hits[0].object.userData.voxelRecord as VoxelRecord | undefined;
        if (rec) {
          hoveredRecord = rec;
          selectionEdges.position.copy(rec.mesh.position);
          selectionEdges.visible = true;
          setHoverRef.current(rec.material, `3D ${rec.label}`);
          return;
        }
      }
      selectionEdges.visible = false;
      hoveredRecord = null;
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
      if (!overCanvas || !hoveredRecord || !hoveredRecord.mesh.visible) return;

      // Mine the 3D block!
      const rec = hoveredRecord;
      rec.mesh.visible = false;
      hiddenVoxelsRef.current.push(rec);
      selectionEdges.visible = false;
      hoveredRecord = null;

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

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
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

      // Dynamic biome atmosphere blending
      const atmo = lerpAtmosphere(camera.position.z, dayTimeRef.current);
      (scene.background as THREE.Color).lerp(atmo.sky, 0.08);
      (scene.fog as THREE.FogExp2).color.lerp(atmo.fog, 0.08);
      sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, atmo.sunIntensity, 0.08);
      sunLight.color.lerp(atmo.lightColor, 0.08);
      ambient.intensity = THREE.MathUtils.lerp(ambient.intensity, atmo.ambientIntensity, 0.08);

      // Animate clouds, End Crystals, Beacon beam, Nether Portal & Lava
      cloudGroup.children.forEach((cloud, i) => {
        cloud.position.x += dt * (0.4 + (i % 3) * 0.18);
        if (cloud.position.x > 26) cloud.position.x = -26;
      });
      sunMesh.rotation.y = t * 0.12;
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
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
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
      className={`fixed inset-0 z-0 ${freeRoam ? 'pointer-events-auto' : 'pointer-events-auto'}`}
    />
  );
};
