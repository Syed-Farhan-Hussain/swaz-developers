"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type SceneMode = "dusk" | "night" | "blueprint";
export type FloorFocus = "all" | "ground" | "first" | "roof";
export type ClickableFloor = Exclude<FloorFocus, "all">;

function createTravertineTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#d9c9b2";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 5200; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle =
      Math.random() > 0.5 ? "rgba(255,248,236,0.18)" : "rgba(115,96,74,0.15)";
    ctx.fillRect(x, y, 2 + Math.random() * 3, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStoneCladdingTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#7a8088";
  ctx.fillRect(0, 0, 256, 256);
  const rows = 8;
  const rowH = 256 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 32;
    for (let col = -1; col < 5; col++) {
      const shade = 136 + Math.floor((Math.random() - 0.5) * 28);
      ctx.fillStyle = `rgb(${shade},${shade + 3},${shade + 7})`;
      ctx.fillRect(col * 64 + offset + 2, r * rowH + 2, 60, rowH - 4);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDrivewayTileTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#dedcd6";
  ctx.fillRect(0, 0, 256, 256);
  const step = 64;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      ctx.strokeStyle = "rgba(80,86,96,0.28)";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, step, step);
      if ((x / step + y / step) % 2 === 0) {
        ctx.fillStyle = "#3f4650";
        ctx.beginPath();
        ctx.moveTo(x + step / 2, y + 10);
        ctx.lineTo(x + step - 10, y + step / 2);
        ctx.lineTo(x + step / 2, y + step - 10);
        ctx.lineTo(x + 10, y + step / 2);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWalnutDoorTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 128, 0);
  grad.addColorStop(0, "#5c3018");
  grad.addColorStop(0.5, "#7c4424");
  grad.addColorStop(1, "#522a14");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 256);
  ctx.fillStyle = "rgba(28,12,4,0.45)";
  for (let y = 42; y < 230; y += 44) {
    ctx.fillRect(10, y, 108, 3);
  }
  ctx.fillRect(63, 0, 2, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createInteriorTileTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#ebe6dc";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(150,140,126,0.3)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 256; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Interactive 25'x50' Three.js Architectural Residence with:
 * - RoomEnvironment IBL reflections for realistic glass, metal, stone & car finish
 * - Rear galleries & 2'-6" shades on BOTH Ground Floor and First Floor (per PDF)
 * - Roof parapet walls & horizontal black steel side grills
 * - 3D Interior Cutaway Mode: clicking Ground, First, or Roof lifts upper floors
 *   away and flies the camera INSIDE to inspect furnished rooms, kitchen, beds,
 *   baths, staircase, and rear galleries!
 */
export function Hero3DScene({
  mode,
  floorFocus,
  scrollProgressRef,
  onFloorClick,
}: {
  mode: SceneMode;
  floorFocus: FloorFocus;
  scrollProgressRef: React.MutableRefObject<number>;
  onFloorClick?: (floor: ClickableFloor) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<SceneMode>(mode);
  const focusRef = useRef<FloorFocus>(floorFocus);
  const onFloorClickRef = useRef(onFloorClick);
  modeRef.current = mode;
  focusRef.current = floorFocus;
  onFloorClickRef.current = onFloorClick;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobileInit = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobileInit,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileInit ? 1 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = !isMobileInit;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color("#101f38");
    scene.background = bgColor;
    const fog = new THREE.FogExp2("#101f38", 0.022);
    scene.fog = fog;

    // Realistic Environment Reflections (IBL)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.55;

    const camera = new THREE.PerspectiveCamera(
      35,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      140,
    );

    // Lighting Rig
    const hemiLight = new THREE.HemisphereLight("#9cc0ed", "#0d1b33", 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight("#ffedd4", 2.25);
    keyLight.position.set(13, 19, 14);
    keyLight.castShadow = !isMobileInit;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 48;
    const d = 10;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#4f83bd", 1.0);
    rimLight.position.set(-12, 9, -11);
    scene.add(rimLight);

    const interiorLight = new THREE.PointLight("#ffe2b0", 4.5, 16, 1.5);
    interiorLight.position.set(0, 3.0, 0.5);
    scene.add(interiorLight);

    // Root House & Floor Layer Groups (for smooth Cutaway lift!)
    const house = new THREE.Group();
    house.position.set(0.45, -2.55, 0);
    scene.add(house);

    const groundGroup = new THREE.Group();
    const firstGroup = new THREE.Group();
    const roofGroup = new THREE.Group();
    house.add(groundGroup, firstGroup, roofGroup);

    // Procedural PBR Textures
    const travertineTex = createTravertineTexture();
    const stoneTex = createStoneCladdingTexture();
    const drivewayTex = createDrivewayTileTexture();
    const walnutTex = createWalnutDoorTexture();
    const interiorTileTex = createInteriorTileTexture();
    const textures = [travertineTex, stoneTex, drivewayTex, walnutTex, interiorTileTex];

    // Materials
    const solidMats: THREE.MeshStandardMaterial[] = [];

    const charcoalMat = new THREE.MeshStandardMaterial({
      color: "#434950",
      roughness: 0.52,
      metalness: 0.25,
      transparent: true,
      opacity: 1,
    });
    const darkFlutedMat = new THREE.MeshStandardMaterial({
      color: "#292e36",
      roughness: 0.48,
      metalness: 0.3,
      transparent: true,
      opacity: 1,
    });
    const travertineMat = new THREE.MeshStandardMaterial({
      map: travertineTex,
      bumpMap: travertineTex,
      bumpScale: 0.025,
      roughness: 0.8,
      metalness: 0.04,
      transparent: true,
      opacity: 1,
    });
    const stoneWallMat = new THREE.MeshStandardMaterial({
      map: stoneTex,
      bumpMap: stoneTex,
      bumpScale: 0.045,
      roughness: 0.84,
      metalness: 0.05,
      transparent: true,
      opacity: 1,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      map: walnutTex,
      roughness: 0.38,
      metalness: 0.16,
      transparent: true,
      opacity: 1,
    });
    const blackMetalMat = new THREE.MeshStandardMaterial({
      color: "#151920",
      roughness: 0.26,
      metalness: 0.78,
      transparent: true,
      opacity: 1,
    });
    const drivewayMat = new THREE.MeshStandardMaterial({
      map: drivewayTex,
      roughness: 0.48,
      metalness: 0.1,
      transparent: true,
      opacity: 1,
    });
    const interiorFloorMat = new THREE.MeshStandardMaterial({
      map: interiorTileTex,
      roughness: 0.32,
      metalness: 0.08,
      transparent: true,
      opacity: 1,
    });
    const innerWallMat = new THREE.MeshStandardMaterial({
      color: "#f2ece1",
      roughness: 0.82,
      transparent: true,
      opacity: 1,
    });
    const graniteMat = new THREE.MeshStandardMaterial({
      color: "#22262d",
      roughness: 0.18,
      metalness: 0.35,
      transparent: true,
      opacity: 1,
    });
    const sofaMat = new THREE.MeshStandardMaterial({
      color: "#4d5e73",
      roughness: 0.88,
      transparent: true,
      opacity: 1,
    });
    const bedLinenMat = new THREE.MeshStandardMaterial({
      color: "#e6dfd3",
      roughness: 0.85,
      transparent: true,
      opacity: 1,
    });
    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: "#c5a46d",
      roughness: 0.32,
      metalness: 0.72,
      transparent: true,
      opacity: 1,
    });
    const streetMat = new THREE.MeshStandardMaterial({
      color: "#182334",
      roughness: 0.4,
      metalness: 0.22,
      transparent: true,
      opacity: 1,
    });
    const curbMat = new THREE.MeshStandardMaterial({
      color: "#888f98",
      roughness: 0.8,
      transparent: true,
      opacity: 1,
    });
    const foliageMat = new THREE.MeshStandardMaterial({
      color: "#3c6e38",
      roughness: 0.85,
      transparent: true,
      opacity: 1,
    });
    const potMat = new THREE.MeshStandardMaterial({
      color: "#ebe9e4",
      roughness: 0.4,
      transparent: true,
      opacity: 1,
    });
    const carBodyMat = new THREE.MeshStandardMaterial({
      color: "#111419",
      roughness: 0.14,
      metalness: 0.78,
      transparent: true,
      opacity: 1,
    });
    const carGlassMat = new THREE.MeshStandardMaterial({
      color: "#1a2434",
      roughness: 0.08,
      metalness: 0.85,
      transparent: true,
      opacity: 0.92,
    });
    const tvScreenMat = new THREE.MeshStandardMaterial({
      color: "#090d14",
      emissive: "#1f3a5c",
      emissiveIntensity: 0.65,
      roughness: 0.1,
      metalness: 0.6,
      transparent: true,
      opacity: 1,
    });
    const tailLightMat = new THREE.MeshStandardMaterial({
      color: "#b91c1c",
      emissive: "#ef4444",
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });

    solidMats.push(
      charcoalMat,
      darkFlutedMat,
      travertineMat,
      stoneWallMat,
      walnutMat,
      blackMetalMat,
      drivewayMat,
      interiorFloorMat,
      innerWallMat,
      graniteMat,
      sofaMat,
      bedLinenMat,
      goldAccentMat,
      streetMat,
      curbMat,
      foliageMat,
      potMat,
      carBodyMat,
      carGlassMat,
      tvScreenMat,
    );

    const reflectiveGlassMat = new THREE.MeshStandardMaterial({
      color: "#b4cce4",
      roughness: 0.05,
      metalness: 0.65,
      transparent: true,
      opacity: 0.3,
    });

    const ledStripMat = new THREE.MeshStandardMaterial({
      color: "#ffe49e",
      emissive: "#f2c66d",
      emissiveIntensity: 2.0,
      roughness: 0.18,
    });

    const potLightMat = new THREE.MeshStandardMaterial({
      color: "#fff4d6",
      emissive: "#ffda8c",
      emissiveIntensity: 3.0,
      roughness: 0.1,
    });

    const wireMat = new THREE.LineBasicMaterial({
      color: "#c5a46d",
      transparent: true,
      opacity: 0.08,
    });

    const geometries: THREE.BufferGeometry[] = [];
    const clickableMeshes: THREE.Object3D[] = [];

    const addBox = (
      parent: THREE.Group,
      w: number,
      h: number,
      depth: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      floor?: ClickableFloor,
      withWire = false,
    ) => {
      const geo = new THREE.BoxGeometry(w, h, depth);
      geometries.push(geo);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      if (floor) {
        mesh.userData.floor = floor;
        clickableMeshes.push(mesh);
      }
      parent.add(mesh);

      if (withWire) {
        const edges = new THREE.EdgesGeometry(geo);
        geometries.push(edges);
        const line = new THREE.LineSegments(edges, wireMat);
        line.position.copy(mesh.position);
        parent.add(line);
      }
      return mesh;
    };

    const puckGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.02, 12);
    const potGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.24, 12);
    const bushGeo = new THREE.DodecahedronGeometry(0.18, 1);
    geometries.push(puckGeo, potGeo, bushGeo);

    const addPotLight = (parent: THREE.Group, x: number, y: number, z: number) => {
      const m = new THREE.Mesh(puckGeo, potLightMat);
      m.position.set(x, y, z);
      parent.add(m);
    };

    const addPlanter = (parent: THREE.Group, x: number, y: number, z: number) => {
      const pot = new THREE.Mesh(potGeo, potMat);
      pot.position.set(x, y + 0.12, z);
      pot.castShadow = true;
      parent.add(pot);
      const bush = new THREE.Mesh(bushGeo, foliageMat);
      bush.position.set(x, y + 0.36, z);
      bush.scale.set(1, 1.25, 1);
      bush.castShadow = true;
      parent.add(bush);
    };

    // Helper: Furnished Bed
    const addBed = (parent: THREE.Group, x: number, y: number, z: number) => {
      addBox(parent, 1.15, 0.28, 1.45, x, y + 0.14, z, walnutMat);
      addBox(parent, 1.08, 0.18, 1.36, x, y + 0.36, z + 0.02, bedLinenMat);
      addBox(parent, 1.16, 0.65, 0.1, x, y + 0.38, z - 0.68, sofaMat); // Headboard
      addBox(parent, 0.42, 0.1, 0.24, x - 0.26, y + 0.48, z - 0.45, goldAccentMat);
      addBox(parent, 0.42, 0.1, 0.24, x + 0.26, y + 0.48, z - 0.45, goldAccentMat);
    };

    // Helper: Realistic Furnished Kitchen (L-shaped granite counter, sink & faucet, 4-burner hob, chimney hood, fridge, under-cabinet LED)
    const addKitchen = (parent: THREE.Group, x: number, y: number, z: number, lenZ: number) => {
      // Main wall run along left wall
      addBox(parent, 0.5, 0.58, lenZ, x, y + 0.29, z, walnutMat);
      addBox(parent, 0.54, 0.06, lenZ + 0.04, x, y + 0.61, z, graniteMat); // Polished black granite counter
      // Gold lower cabinet pull strip
      addBox(parent, 0.02, 0.03, lenZ * 0.85, x + 0.26, y + 0.48, z, goldAccentMat);
      // L-return counter at rear end
      addBox(parent, 0.72, 0.58, 0.46, x + 0.36, y + 0.29, z - lenZ / 2 + 0.24, walnutMat);
      addBox(parent, 0.76, 0.06, 0.5, x + 0.36, y + 0.61, z - lenZ / 2 + 0.24, graniteMat);
      // Stainless steel sink basin + vertical faucet on L-return
      addBox(parent, 0.36, 0.04, 0.28, x + 0.4, y + 0.64, z - lenZ / 2 + 0.24, potMat);
      addBox(parent, 0.03, 0.24, 0.03, x + 0.4, y + 0.76, z - lenZ / 2 + 0.1, blackMetalMat);
      // 4-burner glass hob + stainless chimney range hood
      addBox(parent, 0.34, 0.03, 0.48, x + 0.02, y + 0.65, z + 0.12, blackMetalMat);
      addBox(parent, 0.38, 0.16, 0.56, x - 0.04, y + 1.38, z + 0.12, charcoalMat); // Range hood canopy
      addBox(parent, 0.18, 0.55, 0.22, x - 0.12, y + 1.72, z + 0.12, charcoalMat); // Chimney duct
      // Upper wall cabinets + warm under-cabinet LED strip
      addBox(parent, 0.34, 0.52, lenZ * 0.45, x - 0.08, y + 1.54, z - lenZ * 0.24, walnutMat);
      addBox(parent, 0.04, 0.03, lenZ * 0.85, x - 0.18, y + 1.24, z, ledStripMat);
      // Tall brushed-steel double-door refrigerator at front end
      addBox(parent, 0.52, 1.48, 0.52, x + 0.02, y + 0.74, z + lenZ / 2 + 0.32, curbMat);
      addBox(parent, 0.02, 0.55, 0.03, x + 0.29, y + 0.88, z + lenZ / 2 + 0.28, blackMetalMat);
    };

    // Helper: Lounge / Drawing Sofa Set
    const addSofa = (parent: THREE.Group, x: number, y: number, z: number, w: number) => {
      addBox(parent, w, 0.26, 0.62, x, y + 0.13, z, sofaMat);
      addBox(parent, w, 0.46, 0.14, x, y + 0.34, z - 0.24, sofaMat);
      addBox(parent, w * 0.55, 0.18, 0.38, x, y + 0.09, z + 0.66, walnutMat); // Coffee table
    };

    // Helper: Media Wall (Walnut slatted panel + LED TV + warm backlight) opposite stairs on right wall
    const addMediaWall = (parent: THREE.Group, y: number, z: number) => {
      addBox(parent, 0.08, 1.55, 1.75, 2.3, y + 0.88, z, walnutMat); // Walnut feature panel
      addBox(parent, 0.04, 1.58, 1.8, 2.33, y + 0.88, z, ledStripMat); // Warm LED backlight halo
      addBox(parent, 0.06, 0.68, 1.15, 2.24, y + 1.02, z, tvScreenMat); // Mounted LED TV
      addBox(parent, 0.36, 0.32, 1.55, 2.16, y + 0.18, z, graniteMat); // Low media console
      // Facing L-shaped sofas oriented toward the media wall
      addBox(parent, 0.58, 0.28, 1.48, 0.55, y + 0.14, z, sofaMat); // Main facing sofa
      addBox(parent, 0.14, 0.48, 1.48, 0.32, y + 0.34, z, sofaMat);
      addBox(parent, 0.95, 0.28, 0.54, 1.15, y + 0.14, z - 0.65, sofaMat); // Side sofa
      addBox(parent, 0.95, 0.48, 0.14, 1.15, y + 0.34, z - 0.86, sofaMat);
      addBox(parent, 0.46, 0.18, 0.72, 1.25, y + 0.09, z + 0.05, walnutMat); // Center coffee table
    };

    // Helper: Wooden Door (D2/D3/D4)
    const addWoodenDoor = (
      parent: THREE.Group,
      x: number,
      y: number,
      z: number,
      alongZ = false,
      width = 0.62,
    ) => {
      if (alongZ) {
        addBox(parent, 0.14, 1.72, width, x, y + 0.86, z, walnutMat);
      } else {
        addBox(parent, width, 1.72, 0.14, x, y + 0.86, z, walnutMat);
      }
    };

    // =========================================================================
    // 1. GROUND FLOOR (y: 0 -> 2.42) — Exterior + Real Furnished Rooms + Rear Gallery
    // =========================================================================
    addBox(groundGroup, 9.2, 0.18, 13.8, 0, -0.1, 0.5, streetMat);
    addBox(groundGroup, 5.4, 0.1, 0.22, 0, 0.04, 5.15, curbMat);
    addBox(groundGroup, 2.48, 0.07, 4.7, -1.25, 0.035, 2.95, drivewayMat, "ground");

    // Interior Ground Floor Tiled Slab (full 25'x40' interior + 5' rear backyard gallery)
    addBox(groundGroup, 4.96, 0.08, 7.6, 0, 0.04, 0.0, interiorFloorMat, "ground");
    addBox(groundGroup, 4.96, 0.06, 1.2, 0, 0.03, -4.4, drivewayMat, "ground"); // 5' Backyard Gallery

    // Rear Backyard Perimeter Wall + 2'-6" Rear Shade Overhang (Ground Floor Gallery!)
    addBox(groundGroup, 5.04, 1.35, 0.16, 0, 0.68, -4.95, travertineMat, "ground");
    addBox(groundGroup, 0.16, 1.35, 1.2, -2.44, 0.68, -4.38, travertineMat, "ground");
    addBox(groundGroup, 0.16, 1.35, 1.2, 2.44, 0.68, -4.38, travertineMat, "ground");
    addBox(groundGroup, 5.04, 0.14, 0.65, 0, 2.34, -4.1, charcoalMat, "ground"); // Rear 2'-6" shade

    // Outer Ground Side & Rear Walls (kept open at top so cutaway shows rooms cleanly!)
    addBox(groundGroup, 0.16, 2.36, 7.6, -2.42, 1.2, 0.0, travertineMat, "ground", true); // Left wall
    addBox(groundGroup, 0.16, 2.36, 7.6, 2.42, 1.2, 0.0, travertineMat, "ground", true); // Right wall
    addBox(groundGroup, 4.96, 2.36, 0.16, 0, 1.2, -3.76, travertineMat, "ground", true); // Rear wall
    // Rear gallery sliding window + kitchen door into backyard
    addBox(groundGroup, 1.25, 1.25, 0.06, 0.1, 1.25, -3.82, reflectiveGlassMat, "ground");
    addBox(groundGroup, 0.65, 1.75, 0.1, -1.55, 0.9, -3.82, walnutMat, "ground");

    // GROUND FLOOR INNER PARTITION WALLS & REAL FURNISHED ROOMS (exact 25x50 PDF!)
    // Rear zone (z: -3.7 -> -1.0): Kitchen (left), Ground Bed (center), 2 Baths (right)
    addBox(groundGroup, 0.12, 2.2, 2.7, -1.2, 1.12, -2.35, innerWallMat, "ground"); // Kitchen/Bed divider
    addBox(groundGroup, 0.12, 2.2, 2.7, 1.35, 1.12, -2.35, innerWallMat, "ground"); // Bed/Bath divider
    addBox(groundGroup, 1.0, 2.2, 0.12, 1.88, 1.12, -2.15, innerWallMat, "ground"); // Bath 1 / Bath 2 divider
    addBox(groundGroup, 4.8, 2.2, 0.12, 0, 1.12, -0.95, innerWallMat, "ground"); // Rear/Lounge wall

    // Ground Kitchen (6'x15' left rear) + Wooden Kitchen Door to Lounge
    addKitchen(groundGroup, -2.05, 0.08, -2.35, 2.1);
    addWoodenDoor(groundGroup, -1.55, 0.08, -0.95, false, 0.64); // Kitchen door
    // Ground Master Bedroom (11'9"x15' center rear — ONLY 1 bed on Ground Floor) + Wooden Door
    addBed(groundGroup, 0.08, 0.08, -2.45);
    addBox(groundGroup, 1.2, 1.7, 0.32, 0.08, 0.92, -1.2, walnutMat, "ground"); // Wardrobe
    addWoodenDoor(groundGroup, 0.95, 0.08, -0.95, false, 0.68); // Bedroom door (D2)
    // Ground Baths (right rear) + Wooden Washroom Doors (D4)
    addBox(groundGroup, 0.45, 0.52, 0.85, 2.05, 0.34, -3.1, potMat, "ground");
    addBox(groundGroup, 0.45, 0.52, 0.65, 2.05, 0.34, -1.5, potMat, "ground");
    addWoodenDoor(groundGroup, 1.35, 0.08, -2.85, true, 0.52); // Attached bath door (D4)
    addWoodenDoor(groundGroup, 1.95, 0.08, -0.95, false, 0.52); // Powder bath door (D4)

    // Center Lounge / Dining (23'6"x12', z: -0.9 -> +1.45) + 3D Stepped Staircase on Left + Media Wall Opposite!
    for (let s = 0; s < 11; s++) {
      addBox(
        groundGroup,
        0.92,
        0.18,
        0.22,
        -1.85,
        0.15 + s * 0.2,
        1.1 - s * 0.18,
        graniteMat,
        "ground",
      );
    }
    addMediaWall(groundGroup, 0.08, 0.25); // Media wall (LED TV + sofas) opposite stairs!

    // Front Right: Drawing Room (11'6"x10'9", z: +1.45 -> +3.8) + Wooden Door (D2)
    addBox(groundGroup, 0.12, 2.2, 2.35, 0.02, 1.12, 2.6, innerWallMat, "ground"); // Porch/Drawing wall
    addWoodenDoor(groundGroup, 0.02, 0.08, 3.05, true, 0.66); // Drawing door from porch (D2)
    addSofa(groundGroup, 1.25, 0.08, 2.15, 1.65); // Drawing sofa
    // Drawing Room tall 3-panel reflective glass window + black mullions
    addBox(groundGroup, 2.08, 1.98, 0.04, 1.25, 1.14, 3.82, reflectiveGlassMat, "ground");
    addBox(groundGroup, 2.14, 0.08, 0.12, 1.25, 2.12, 3.84, blackMetalMat, "ground");
    addBox(groundGroup, 0.06, 1.98, 0.12, 0.24, 1.14, 3.84, blackMetalMat, "ground");
    addBox(groundGroup, 0.06, 1.98, 0.12, 0.62, 1.14, 3.84, blackMetalMat, "ground");
    addBox(groundGroup, 0.06, 1.98, 0.12, 1.88, 1.14, 3.84, blackMetalMat, "ground");
    addBox(groundGroup, 0.06, 1.98, 0.12, 2.26, 1.14, 3.84, blackMetalMat, "ground");
    for (let i = 0; i < 4; i++) addPotLight(groundGroup, 0.55 + i * 0.46, 2.34, 3.92);

    // Front Left: Car Porch + Walnut Double Door + Sidelight + White Sedan
    addBox(groundGroup, 2.38, 2.2, 0.12, -1.2, 1.12, 1.44, travertineMat, "ground");
    addBox(groundGroup, 0.96, 1.88, 0.12, -0.58, 0.96, 1.5, walnutMat, "ground");
    addBox(groundGroup, 0.025, 0.65, 0.04, -0.63, 0.92, 1.58, ledStripMat);
    addBox(groundGroup, 0.025, 0.65, 0.04, -0.53, 0.92, 1.58, ledStripMat);
    addBox(groundGroup, 0.78, 1.72, 0.04, -1.66, 0.96, 1.52, reflectiveGlassMat, "ground");
    // Black Toyota Aqua Hatchback inside Car Porch
    addBox(groundGroup, 1.14, 0.36, 2.15, -1.48, 0.32, 3.15, carBodyMat, "ground"); // Lower hatchback body
    addBox(groundGroup, 0.98, 0.3, 1.22, -1.48, 0.62, 2.95, carGlassMat, "ground"); // Sloped Aqua cabin
    addBox(groundGroup, 0.96, 0.05, 0.95, -1.48, 0.78, 2.9, carBodyMat, "ground"); // Glossy black roof
    addBox(groundGroup, 0.36, 0.07, 0.06, -1.82, 0.36, 4.23, potLightMat); // Left LED headlight
    addBox(groundGroup, 0.36, 0.07, 0.06, -1.14, 0.36, 4.23, potLightMat); // Right LED headlight
    addBox(groundGroup, 0.34, 0.07, 0.06, -1.82, 0.38, 2.07, tailLightMat); // Left rear taillight
    addBox(groundGroup, 0.34, 0.07, 0.06, -1.14, 0.38, 2.07, tailLightMat); // Right rear taillight
    // 4 wheels
    addBox(groundGroup, 0.16, 0.28, 0.28, -2.06, 0.18, 3.72, blackMetalMat, "ground");
    addBox(groundGroup, 0.16, 0.28, 0.28, -0.9, 0.18, 3.72, blackMetalMat, "ground");
    addBox(groundGroup, 0.16, 0.28, 0.28, -2.06, 0.18, 2.55, blackMetalMat, "ground");
    addBox(groundGroup, 0.16, 0.28, 0.28, -0.9, 0.18, 2.55, blackMetalMat, "ground");

    // Front Boundary Wall + LED Contour + Gate Pillars + Planter
    addBox(groundGroup, 2.58, 0.96, 0.24, 1.22, 0.48, 4.45, stoneWallMat, "ground", true);
    addBox(groundGroup, 0.32, 0.96, 0.3, 1.22, 0.48, 4.48, charcoalMat, "ground");
    addBox(groundGroup, 2.64, 0.18, 0.32, 1.22, 1.0, 4.45, charcoalMat, "ground");
    addBox(groundGroup, 2.6, 0.045, 0.05, 1.22, 0.95, 4.62, ledStripMat);
    addBox(groundGroup, 0.045, 0.98, 0.05, 2.49, 0.49, 4.62, ledStripMat);
    addBox(groundGroup, 0.3, 1.4, 0.3, -2.36, 0.7, 4.45, travertineMat, "ground", true);
    addBox(groundGroup, 0.3, 1.4, 0.3, -0.12, 0.7, 4.45, travertineMat, "ground", true);
    addPlanter(groundGroup, -2.05, 0.05, 4.42);
    addBox(groundGroup, 2.55, 0.14, 0.44, 1.22, 0.07, 4.82, curbMat);
    for (let i = 0; i < 5; i++) {
      const px = 0.26 + i * 0.48;
      const bush = new THREE.Mesh(bushGeo, foliageMat);
      bush.position.set(px, 0.28, 4.82);
      bush.scale.set(1.1, 0.95, 0.9);
      groundGroup.add(bush);
      addPotLight(groundGroup, px, 0.15, 4.92);
    }

    // =========================================================================
    // 2. FIRST FLOOR (y: 2.42 -> 5.05) — Exterior + Furnished 3 Beds/Living/Kitchen + Rear Gallery
    // =========================================================================
    addBox(firstGroup, 5.16, 0.24, 8.2, 0, 2.54, 0.12, charcoalMat, "first", true);
    addBox(firstGroup, 4.96, 0.06, 7.6, 0, 2.69, 0.0, interiorFloorMat, "first");
    // Rear First-Floor Gallery (2'-6" cantilevered balcony + metal railing!)
    addBox(firstGroup, 5.04, 0.16, 0.72, 0, 2.58, -4.14, charcoalMat, "first");
    addBox(firstGroup, 4.96, 0.72, 0.04, 0, 3.02, -4.46, reflectiveGlassMat, "first");
    addBox(firstGroup, 5.0, 0.045, 0.06, 0, 3.4, -4.46, blackMetalMat, "first");

    // First Floor Outer Side & Rear Walls + Back Gallery Wooden Door!
    addBox(firstGroup, 0.16, 2.34, 7.6, -2.42, 3.85, 0.0, travertineMat, "first", true);
    addBox(firstGroup, 0.16, 2.34, 7.6, 2.42, 3.85, 0.0, travertineMat, "first", true);
    addBox(firstGroup, 4.96, 2.34, 0.16, 0, 3.85, -3.76, travertineMat, "first", true);
    addWoodenDoor(firstGroup, -0.35, 2.72, -3.82, false, 0.68); // First-floor back gallery door!
    addBox(firstGroup, 0.85, 1.2, 0.06, 0.65, 3.9, -3.82, reflectiveGlassMat, "first");

    // FIRST FLOOR INNER PARTITIONS & FURNISHED ROOMS (3 Beds + Media Wall + Kitchen + Wooden Doors!)
    // Rear 2 Bedrooms + 2 Baths (z: -3.7 -> -0.95)
    addBox(firstGroup, 0.12, 2.15, 2.7, 0.02, 3.76, -2.35, innerWallMat, "first");
    addBox(firstGroup, 4.8, 2.15, 0.12, 0, 3.76, -0.95, innerWallMat, "first");
    addBed(firstGroup, -1.2, 2.72, -2.15); // Rear Left Bed (1 of 3)
    addBed(firstGroup, 1.25, 2.72, -2.15); // Rear Right Bed (2 of 3)
    addWoodenDoor(firstGroup, -0.65, 2.72, -0.95, false, 0.66); // Rear Left Bed door (D2)
    addWoodenDoor(firstGroup, 0.65, 2.72, -0.95, false, 0.66); // Rear Right Bed door (D2)
    addWoodenDoor(firstGroup, -1.65, 2.72, -3.05, false, 0.52); // Rear Left Bath door (D4)
    addWoodenDoor(firstGroup, 1.65, 2.72, -3.05, false, 0.52); // Rear Right Bath door (D4)

    // Central Living Hall (23'6"x12', z: -0.95 -> +1.45) + Stairs + Media Wall Opposite!
    addMediaWall(firstGroup, 2.72, 0.25); // Media wall (LED TV + sofas) opposite stairs!
    for (let s = 0; s < 10; s++) {
      addBox(
        firstGroup,
        0.9,
        0.18,
        0.22,
        -1.85,
        2.82 + s * 0.2,
        1.1 - s * 0.18,
        graniteMat,
        "first",
      );
    }
    // Front First Floor (per PDF): Kitchen on Left above garage (6'10.5"x10'4.5"), Dress & Bath in Center-Right, Front Bed on Far Right!
    addBox(firstGroup, 4.8, 2.15, 0.12, 0, 3.76, 1.48, innerWallMat, "first");
    addBox(firstGroup, 0.12, 2.15, 2.18, -0.82, 3.76, 2.58, innerWallMat, "first"); // Kitchen / Dress+Bath divider
    addBox(firstGroup, 0.12, 2.15, 2.18, 0.18, 3.76, 2.58, innerWallMat, "first"); // Dress+Bath / Front Bed divider
    addBox(firstGroup, 1.0, 2.15, 0.12, -0.32, 3.76, 2.38, innerWallMat, "first"); // Dress / Bath divider
    // Realistic First-Floor Kitchen directly above the garage (extends to front wall, no deep balcony)
    addKitchen(firstGroup, -2.06, 2.72, 2.42, 1.55);
    addWoodenDoor(firstGroup, -1.35, 2.72, 1.48, false, 0.64); // Kitchen door from Living (D3)
    // Center-Right Dress + Bath (4'10.5"x6') with vanity, wardrobe & wooden door
    addBox(firstGroup, 0.72, 1.65, 0.32, -0.32, 3.55, 1.72, walnutMat, "first"); // Dress wardrobe
    addBox(firstGroup, 0.44, 0.52, 0.68, -0.52, 3.0, 3.12, potMat, "first"); // Bath vanity & fixtures
    addWoodenDoor(firstGroup, -0.32, 2.72, 2.38, false, 0.52); // Bath door (D4)
    // Far-Right Front Bedroom (11'0"x10'4.5" — 3 of 3) + Wooden Door (D2)
    addWoodenDoor(firstGroup, 0.68, 2.72, 1.48, false, 0.66); // Front Bed door (D2)
    addBed(firstGroup, 1.32, 2.72, 2.42); // Front Bedroom (3 of 3)

    // Right Front Bedroom Reflective Glass Doors + Eyebrow + Narrow 2'-6" Front Shade + 2 Planters
    addBox(firstGroup, 2.04, 1.94, 0.04, 1.25, 3.74, 3.62, reflectiveGlassMat, "first");
    addBox(firstGroup, 2.08, 0.07, 0.12, 1.25, 4.7, 3.64, blackMetalMat, "first");
    addBox(firstGroup, 0.06, 1.96, 0.12, 0.27, 3.74, 3.64, blackMetalMat, "first");
    addBox(firstGroup, 0.06, 1.96, 0.12, 0.65, 3.74, 3.64, blackMetalMat, "first");
    addBox(firstGroup, 0.06, 1.96, 0.12, 1.85, 3.74, 3.64, blackMetalMat, "first");
    addBox(firstGroup, 0.06, 1.96, 0.12, 2.23, 3.74, 3.64, blackMetalMat, "first");
    addBox(firstGroup, 2.14, 0.1, 0.48, 1.25, 4.78, 3.84, charcoalMat, "first");
    for (let i = 0; i < 4; i++) addPotLight(firstGroup, 0.55 + i * 0.46, 4.72, 3.92);
    addBox(firstGroup, 2.12, 0.72, 0.04, 1.25, 3.04, 4.08, reflectiveGlassMat, "first");
    addBox(firstGroup, 2.14, 0.045, 0.07, 1.25, 3.41, 4.08, blackMetalMat, "first");
    addPlanter(firstGroup, 0.52, 2.66, 3.92);
    addPlanter(firstGroup, 1.98, 2.66, 3.92);

    // Front-Left Kitchen Facade Wall (fluted dark architectural cladding flush with front kitchen wall + D3 door + bath V1 vent)
    addBox(firstGroup, 2.38, 2.34, 0.16, -1.22, 3.84, 3.62, darkFlutedMat, "first");
    for (let i = 0; i < 15; i++) {
      addBox(firstGroup, 0.04, 2.3, 0.07, -2.26 + i * 0.15, 3.84, 3.72, charcoalMat, "first");
    }
    addBox(firstGroup, 0.76, 1.86, 0.12, -1.35, 3.62, 3.74, walnutMat, "first"); // Kitchen front door (D3)
    addBox(firstGroup, 0.46, 0.42, 0.08, -0.32, 4.24, 3.74, blackMetalMat, "first"); // Front Bath ventilator (V1)
    addBox(firstGroup, 2.3, 0.72, 0.04, -1.22, 3.04, 4.08, reflectiveGlassMat, "first");
    addBox(firstGroup, 2.32, 0.045, 0.07, -1.22, 3.41, 4.08, blackMetalMat, "first");
    addPlanter(firstGroup, -0.42, 2.66, 3.92);

    // Signature Charcoal Portal Frames + Champagne Gold LED Contours
    addBox(firstGroup, 0.28, 2.8, 1.85, -2.44, 3.95, 3.35, charcoalMat, "first", true);
    addBox(firstGroup, 0.055, 2.58, 0.055, -2.28, 3.88, 4.28, ledStripMat);
    addBox(firstGroup, 0.055, 2.58, 0.055, -2.49, 3.88, 4.28, ledStripMat);
    addBox(firstGroup, 0.24, 4.18, 0.92, 0.08, 3.04, 3.94, charcoalMat, "first", true);
    addBox(firstGroup, 0.24, 4.18, 0.92, 2.48, 3.04, 3.94, charcoalMat, "first", true);
    addBox(firstGroup, 2.64, 0.24, 0.92, 1.28, 4.98, 3.94, charcoalMat, "first", true);
    addBox(firstGroup, 2.44, 0.055, 0.055, 1.28, 4.86, 4.41, ledStripMat);
    addBox(firstGroup, 0.055, 3.96, 0.055, 0.14, 2.92, 4.41, ledStripMat);
    addBox(firstGroup, 0.055, 3.96, 0.055, 2.42, 2.92, 4.41, ledStripMat);

    // =========================================================================
    // 3. TOP ROOF / MUMTY LEVEL (y: 5.05 -> 7.4) + PARAPET SIDE GRILLS + ROOM
    // =========================================================================
    addBox(roofGroup, 5.32, 0.28, 8.7, 0.04, 5.18, 0.28, charcoalMat, "roof", true);
    addBox(roofGroup, 5.2, 0.055, 0.055, 0.02, 5.1, 4.64, ledStripMat);
    addBox(roofGroup, 4.96, 0.06, 7.9, 0.02, 5.34, 0.18, interiorFloorMat, "roof");

    // Left-Aligned Mumty + Rooftop Room + Bath (wooden doors, no extra bed)
    addBox(roofGroup, 0.14, 1.92, 5.5, -2.35, 6.28, -0.52, travertineMat, "roof", true);
    addBox(roofGroup, 0.14, 1.92, 5.5, 0.0, 6.28, -0.52, travertineMat, "roof", true);
    addBox(roofGroup, 2.48, 1.92, 0.14, -1.18, 6.28, -3.22, travertineMat, "roof", true);
    addBox(roofGroup, 2.48, 1.92, 0.14, -1.18, 6.28, 2.18, travertineMat, "roof", true);
    addWoodenDoor(roofGroup, 0.02, 5.38, 0.55, true, 0.66); // Mumty terrace door (D2A)
    addWoodenDoor(roofGroup, -1.18, 5.38, -2.2, false, 0.52); // Roof bath door (D4A)
    // Mumty Front 3-Panel Window + Cantilevered Slab + Soffit Pot-Lights
    addBox(roofGroup, 1.56, 1.16, 0.04, -1.18, 6.24, 2.28, reflectiveGlassMat, "roof");
    addBox(roofGroup, 1.62, 0.07, 0.12, -1.18, 6.82, 2.3, blackMetalMat, "roof");
    addBox(roofGroup, 0.06, 1.18, 0.12, -1.96, 6.24, 2.3, blackMetalMat, "roof");
    addBox(roofGroup, 0.06, 1.18, 0.12, -1.56, 6.24, 2.3, blackMetalMat, "roof");
    addBox(roofGroup, 0.06, 1.18, 0.12, -0.8, 6.24, 2.3, blackMetalMat, "roof");
    addBox(roofGroup, 0.06, 1.18, 0.12, -0.4, 6.24, 2.3, blackMetalMat, "roof");
    addBox(roofGroup, 3.05, 0.22, 6.25, -1.0, 7.34, -0.35, charcoalMat, "roof", true);
    for (let i = 0; i < 6; i++) addPotLight(roofGroup, -2.22 + i * 0.44, 7.22, 2.52);
    for (let i = 0; i < 7; i++) addPotLight(roofGroup, 0.32, 7.22, 2.2 - i * 0.72);

    // ROOF PARAPET WALLS & MODERN HORIZONTAL SIDE GRILLS
    addBox(roofGroup, 4.96, 0.34, 0.14, 0.02, 5.49, 4.18, charcoalMat, "roof");
    addBox(roofGroup, 0.14, 0.34, 8.1, 2.46, 5.49, 0.18, charcoalMat, "roof");
    addBox(roofGroup, 4.96, 0.34, 0.14, 0.02, 5.49, -3.82, charcoalMat, "roof");
    addBox(roofGroup, 0.14, 0.34, 2.1, -2.42, 5.49, 3.18, charcoalMat, "roof");
    for (const ry of [5.8, 6.02, 6.24]) {
      addBox(roofGroup, 4.96, 0.035, 0.04, 0.02, ry, 4.18, blackMetalMat, "roof");
      addBox(roofGroup, 0.04, 0.035, 8.05, 2.46, ry, 0.18, blackMetalMat, "roof");
      addBox(roofGroup, 0.04, 0.035, 2.05, -2.42, ry, 3.18, blackMetalMat, "roof");
      addBox(roofGroup, 4.96, 0.035, 0.04, 0.02, ry, -3.82, blackMetalMat, "roof");
    }
    for (let x = -2.42; x <= 2.48; x += 1.22) {
      addBox(roofGroup, 0.045, 0.62, 0.045, x, 5.95, 4.18, blackMetalMat, "roof");
      addBox(roofGroup, 0.045, 0.62, 0.045, x, 5.95, -3.82, blackMetalMat, "roof");
    }
    for (let z = -3.8; z <= 4.18; z += 1.32) {
      addBox(roofGroup, 0.045, 0.62, 0.045, 2.46, 5.95, z, blackMetalMat, "roof");
    }
    // Overhead Water Tank (6'x5'x5')
    addBox(roofGroup, 1.22, 1.02, 1.02, 1.48, 5.83, -3.1, stoneWallMat, "roof", true);

    // Drafting Grid
    const grid = new THREE.GridHelper(44, 44, "#c5a46d", "#29496d");
    grid.position.y = -0.2;
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.14;
    });
    house.add(grid);

    // Raycaster & Orbit State
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let pointerX = 0;
    let pointerY = 0;
    let dragOffset = 0;
    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let lastClientX = 0;
    let smoothAzimuth = 0;
    let smoothElevation = 0;
    let smoothCamY = 3.5;
    let smoothLookY = 1.2;
    let smoothRadius = 18.6;
    let inView = true;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (e.pointerType === "mouse") {
        pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      }
      if (isDragging) {
        dragOffset += (e.clientX - lastClientX) * (e.pointerType === "touch" ? 0.0085 : 0.0048);
        lastClientX = e.clientX;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      downX = e.clientX;
      downY = e.clientY;
      lastClientX = e.clientX;
      if (e.pointerType === "touch") {
        try {
          container.setPointerCapture(e.pointerId);
        } catch {}
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      const wasDragging = isDragging;
      isDragging = false;

      if (wasDragging && moved < 8 && onFloorClickRef.current) {
        const rect = container.getBoundingClientRect();
        ndc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        ndc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const hitFloor = hits[0].object.userData.floor as ClickableFloor | undefined;
          if (hitFloor) {
            onFloorClickRef.current(hitFloor);
          }
        }
      }
    };

    const onPointerCancel = () => {
      isDragging = false;
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.01 },
    );
    io.observe(container);

    const duskBg = new THREE.Color("#101f38");
    const nightBg = new THREE.Color("#070f1e");
    const blueprintBg = new THREE.Color("#0b182e");
    const targetBg = new THREE.Color("#101f38");

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
      if (!inView && !reducedMotion) return;

      const t = clock.getElapsedTime();
      const scrollP = scrollProgressRef.current;
      const currentMode = modeRef.current;
      const currentFocus = focusRef.current;

      const isBlueprint = currentMode === "blueprint";
      const isNight = currentMode === "night";

      targetBg.copy(isBlueprint ? blueprintBg : isNight ? nightBg : duskBg);
      bgColor.lerp(targetBg, 0.06);
      fog.color.copy(bgColor);

      const targetKey = isBlueprint ? 0.5 : isNight ? 0.55 : 2.3;
      const targetHemi = isBlueprint ? 0.35 : isNight ? 0.38 : 0.9;
      const targetWire = isBlueprint ? 0.9 : isNight ? 0.12 : 0.07;
      const targetOpacity = isBlueprint ? 0.22 : 1.0;

      keyLight.intensity += (targetKey - keyLight.intensity) * 0.06;
      hemiLight.intensity += (targetHemi - hemiLight.intensity) * 0.06;
      wireMat.opacity += (targetWire - wireMat.opacity) * 0.07;

      for (const m of solidMats) {
        m.opacity += (targetOpacity - m.opacity) * 0.07;
      }

      // 3D INTERIOR CUTAWAY ANIMATION: lift upper floors away so user sees INSIDE rooms!
      const targetFirstY = currentFocus === "ground" ? 11.5 : 0;
      const targetRoofY = currentFocus === "ground" ? 18.0 : currentFocus === "first" ? 11.5 : 0;
      firstGroup.position.y += (targetFirstY - firstGroup.position.y) * 0.08;
      roofGroup.position.y += (targetRoofY - roofGroup.position.y) * 0.08;
      firstGroup.visible = firstGroup.position.y < 10.2;
      roofGroup.visible = roofGroup.position.y < 10.2;

      // Camera Presets: Overview is zoomed out; Floor modes fly overhead & inside the cutaway!
      const isMobile = container.clientWidth < 768;
      const focusPresets: Record<FloorFocus, { r: number; y: number; lookY: number }> = {
        all: { r: isMobile ? 22.5 : 18.8, y: 3.5, lookY: 1.2 },
        ground: { r: isMobile ? 13.5 : 10.4, y: 6.4, lookY: -1.4 },
        first: { r: isMobile ? 13.5 : 10.4, y: 9.2, lookY: 1.3 },
        roof: { r: isMobile ? 14.5 : 11.5, y: 9.4, lookY: 3.4 },
      };
      const preset = focusPresets[currentFocus];

      smoothRadius += (preset.r - scrollP * 2.2 - smoothRadius) * 0.07;
      smoothCamY += (preset.y + scrollP * 1.0 - smoothCamY) * 0.07;
      smoothLookY += (preset.lookY - scrollP * 0.35 - smoothLookY) * 0.07;

      const targetAzimuth = pointerX * 0.28 + dragOffset + scrollP * 0.45;
      const targetElevation = pointerY * -0.14;
      smoothAzimuth += (targetAzimuth - smoothAzimuth) * 0.06;
      smoothElevation += (targetElevation - smoothElevation) * 0.06;

      const angle = 0.42 + smoothAzimuth + (reducedMotion ? 0 : Math.sin(t * 0.16) * 0.025);

      camera.position.x = Math.sin(angle) * smoothRadius;
      camera.position.z = Math.cos(angle) * smoothRadius;
      camera.position.y = smoothCamY + smoothElevation * 2.8;
      camera.lookAt(isMobile ? 0.2 : -0.35, smoothLookY, 0.2);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      resizeObserver.disconnect();
      io.disconnect();

      geometries.forEach((g) => g.dispose());
      textures.forEach((tx) => tx.dispose());
      solidMats.forEach((m) => m.dispose());
      reflectiveGlassMat.dispose();
      ledStripMat.dispose();
      potLightMat.dispose();
      tailLightMat.dispose();
      wireMat.dispose();
      grid.geometry.dispose();
      gridMats.forEach((m) => m.dispose());
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      data-cursor="CLICK FLOOR"
      style={{ touchAction: "pan-y" }}
      className="absolute inset-0 cursor-grab select-none active:cursor-grabbing"
      aria-hidden
    />
  );
}
