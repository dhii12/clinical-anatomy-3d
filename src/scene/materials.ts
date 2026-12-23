import * as THREE from 'three';
import { SimState } from '../types';

export interface BuiltAnatomyScene {
  root: THREE.Group;
  update: (elapsed: number, dt: number, sim: SimState) => void;
  dispose: () => void;
}

/**
 * Generates a subtle procedural organic micro-bump texture using an offscreen canvas.
 * Gives lungs, bone, mucosa, and soft tissues tactile medical realism under directional lights.
 */
export function createOrganicBumpTexture(
  variant: 'bone' | 'lung' | 'mucosa' | 'muscle' | 'grid',
  size = 256
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  if (variant === 'bone') {
    ctx.fillStyle = '#c8c3b8';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1600; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 1 + Math.random() * 4;
      const v = 165 + Math.floor(Math.random() * 70);
      ctx.fillStyle = `rgba(${v},${v},${v},0.16)`;
      ctx.beginPath();
      ctx.ellipse(x, y, r * 2.2, r * 0.7, 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant === 'lung') {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    // Subtle lobular mosaic
    for (let i = 0; i < 240; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 6 + Math.random() * 14;
      const g = ctx.createRadialGradient(x, y, 1, x, y, r);
      g.addColorStop(0, 'rgba(235,235,235,0.28)');
      g.addColorStop(0.75, 'rgba(130,130,130,0.08)');
      g.addColorStop(1, 'rgba(40,40,40,0.24)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant === 'muscle') {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 3) {
      const shade = 110 + Math.floor(Math.sin(y * 0.45) * 35 + Math.random() * 25);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 2);
    }
  } else if (variant === 'mucosa') {
    ctx.fillStyle = '#888888';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 420; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const w = 12 + Math.random() * 32;
      const h = 3 + Math.random() * 7;
      const v = 90 + Math.floor(Math.random() * 110);
      ctx.fillStyle = `rgba(${v},${v},${v},0.16)`;
      ctx.beginPath();
      ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Graduated cm markings for medical catheters
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#0f172a';
    for (let x = 0; x < size; x += 32) {
      ctx.fillRect(x, 0, 3, size);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a realistic radiopaque-striped medical catheter texture with centimeter depth ticks.
 */
export function createCatheterStripeTexture(
  baseHex: string,
  stripeHex: string,
  tickHex = '#1e293b'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 128);

  // Longitudinal radiopaque line along tube circumference
  ctx.fillStyle = stripeHex;
  ctx.fillRect(0, 54, 512, 18);

  // Crisp cm depth tick rings
  ctx.fillStyle = tickHex;
  for (let x = 32; x < 512; x += 64) {
    ctx.fillRect(x, 0, 3, 128);
    if (x % 128 === 0) {
      ctx.fillRect(x + 7, 0, 3, 128);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a soft neutral medical-studio PMREM environment map for crisp PBR reflections
 * on moist organs, cartilage, stainless needles, and translucent silicone tubing.
 */
export function createMedicalStudioEnv(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#0f172a');

  // Overhead surgical softbox
  const topBox = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#f1f5f9').multiplyScalar(1.6), side: THREE.DoubleSide })
  );
  topBox.position.set(0, 8, 2);
  topBox.rotation.x = Math.PI / 2;
  envScene.add(topBox);

  // Cool teal rim panel left
  const leftPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#38bdf8').multiplyScalar(0.95), side: THREE.DoubleSide })
  );
  leftPanel.position.set(-9, 2, -2);
  leftPanel.rotation.y = Math.PI / 2;
  envScene.add(leftPanel);

  // Warm key bounce panel right
  const rightPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff7ed').multiplyScalar(1.1), side: THREE.DoubleSide })
  );
  rightPanel.position.set(9, 3, 4);
  rightPanel.rotation.y = -Math.PI / 2;
  envScene.add(rightPanel);

  // Subtle floor fill
  const floorPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#1e293b'), side: THREE.DoubleSide })
  );
  floorPanel.position.set(0, -7, 0);
  floorPanel.rotation.x = -Math.PI / 2;
  envScene.add(floorPanel);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
      else obj.material.dispose();
    }
  });
  return rt.texture;
}

/**
 * Helper to recursively dispose geometries, materials, and textures in a scene subtree.
 */
export function disposeObjectTree(root: THREE.Object3D): void {
  const textures = new Set<THREE.Texture>();
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m) continue;
        for (const val of Object.values(m)) {
          if (val instanceof THREE.Texture) {
            textures.add(val);
          }
        }
        m.dispose();
      }
    }
  });
  textures.forEach((t) => t.dispose());
}
