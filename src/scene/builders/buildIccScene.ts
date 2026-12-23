import * as THREE from 'three';
import { SimState } from '../../types';
import {
  BuiltAnatomyScene,
  createCatheterStripeTexture,
  createOrganicBumpTexture,
  disposeObjectTree,
} from '../materials';

/**
 * Builds the 3D Intercostal Catheter (ICC) & Underwater Seal Drain (UWSD) anatomical scene.
 * Shows right thoracic cage (ribs 2-8 + sternum + spine), neurovascular bundles along the
 * inferior rib margins, Safe Triangle entry guide, 3-lobed right lung, pleural space
 * (pneumothorax air vs effusion fluid), animated chest tube with eyelets, clamp danger demo,
 * and a 3-chamber UWSD below chest level with live tidaling and bubbling.
 */
export function buildIccScene(): BuiltAnatomyScene {
  const root = new THREE.Group();

  const boneBump = createOrganicBumpTexture('bone');
  const lungBump = createOrganicBumpTexture('lung');
  const tubeTex = createCatheterStripeTexture('#dff6ff', '#0284c7', '#0f172a');
  tubeTex.repeat.set(6, 1);

  // Materials
  const boneMat = new THREE.MeshPhysicalMaterial({
    color: '#ebe3d3',
    roughness: 0.48,
    metalness: 0.02,
    bumpMap: boneBump,
    bumpScale: 0.015,
    clearcoat: 0.15,
  });

  const cartilageMat = new THREE.MeshPhysicalMaterial({
    color: '#cbd9e6',
    roughness: 0.35,
    metalness: 0.0,
    clearcoat: 0.35,
  });

  const ghostThoraxMat = new THREE.MeshPhysicalMaterial({
    color: '#94a3b8',
    transparent: true,
    opacity: 0.14,
    roughness: 0.5,
    depthWrite: false,
  });

  const lungMat = new THREE.MeshPhysicalMaterial({
    color: '#e59296',
    roughness: 0.42,
    metalness: 0.02,
    bumpMap: lungBump,
    bumpScale: 0.028,
    clearcoat: 0.36,
    clearcoatRoughness: 0.4,
  });

  const leftLungMat = new THREE.MeshPhysicalMaterial({
    color: '#c9888c',
    transparent: true,
    opacity: 0.22,
    roughness: 0.5,
    depthWrite: false,
  });

  const pleuraShellMat = new THREE.MeshPhysicalMaterial({
    color: '#67e8f9',
    transparent: true,
    opacity: 0.14,
    roughness: 0.15,
    clearcoat: 0.8,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const chestWallMat = new THREE.MeshPhysicalMaterial({
    color: '#e2a998',
    transparent: true,
    opacity: 0.35,
    roughness: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const effusionMat = new THREE.MeshPhysicalMaterial({
    color: '#d97706',
    emissive: '#78350f',
    emissiveIntensity: 0.18,
    transparent: true,
    opacity: 0.58,
    roughness: 0.12,
    clearcoat: 0.9,
    depthWrite: false,
  });

  const pneumoPocketMat = new THREE.MeshPhysicalMaterial({
    color: '#38bdf8',
    emissive: '#0284c7',
    emissiveIntensity: 0.25,
    transparent: true,
    opacity: 0.18,
    roughness: 0.2,
    depthWrite: false,
  });

  const tensionGlowMat = new THREE.MeshBasicMaterial({
    color: '#f43f5e',
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });

  // --- 1. Thoracic Spine & Sternum (centered at x = -0.35) ---
  const thoraxGroup = new THREE.Group();
  root.add(thoraxGroup);

  const spineX = -0.35;
  for (let i = 0; i < 8; i++) {
    const y = -0.95 + i * 0.38;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.3, 20), boneMat);
    body.position.set(spineX, y, -0.95);
    body.scale.set(1.0, 1.0, 0.85);
    thoraxGroup.add(body);

    const spinous = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.35), boneMat);
    spinous.position.set(spineX, y - 0.05, -1.25);
    spinous.rotation.x = -0.35;
    thoraxGroup.add(spinous);
  }

  // Sternum (manubrium + body + xiphoid)
  const manubrium = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.5, 0.13), boneMat);
  manubrium.position.set(spineX, 1.48, 1.15);
  manubrium.rotation.x = -0.18;
  thoraxGroup.add(manubrium);

  const sternalBody = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.38, 0.12), boneMat);
  sternalBody.position.set(spineX, 0.56, 1.24);
  thoraxGroup.add(sternalBody);

  const xiphoid = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.34, 12), cartilageMat);
  xiphoid.position.set(spineX, -0.26, 1.2);
  xiphoid.rotation.x = Math.PI;
  thoraxGroup.add(xiphoid);

  // --- 2. Sculpted Ribs (Right side full anatomical detail, Left side subtle ghost) ---
  const veinMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.35 });
  const arteryMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.35 });
  const nerveMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.4 });

  const ribSpecs = [
    { idx: 2, yBack: 1.72, yFront: 1.42, rx: 1.48, rz: 1.05 },
    { idx: 3, yBack: 1.40, yFront: 1.12, rx: 1.66, rz: 1.16 },
    { idx: 4, yBack: 1.06, yFront: 0.80, rx: 1.80, rz: 1.24 },
    { idx: 5, yBack: 0.70, yFront: 0.46, rx: 1.88, rz: 1.28 },
    { idx: 6, yBack: 0.32, yFront: 0.10, rx: 1.90, rz: 1.26 },
    { idx: 7, yBack: -0.06, yFront: -0.26, rx: 1.84, rz: 1.20 },
    { idx: 8, yBack: -0.44, yFront: -0.58, rx: 1.74, rz: 1.10 },
  ];

  const ribFadeMaterials: THREE.MeshPhysicalMaterial[] = [];

  ribSpecs.forEach((spec) => {
    // Build smooth sweeping right rib curve from spine -> lateral -> costal margin -> sternum
    const pts: THREE.Vector3[] = [];
    const steps = 18;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const angle = -Math.PI * 0.5 + t * Math.PI * 1.02; // posterior (-PI/2) -> lateral (0) -> anterior (+PI/2)
      const x = spineX + Math.cos(angle) * spec.rx + (1 - Math.abs(Math.sin(angle))) * 0.08;
      const z = Math.sin(angle) * spec.rz;
      const y = THREE.MathUtils.lerp(spec.yBack, spec.yFront, Math.pow(t, 1.15)) - Math.sin(t * Math.PI) * 0.14;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);

    // Flattened rib look using tube scaled slightly vertically
    const rMat = boneMat.clone();
    rMat.transparent = true;
    rMat.opacity = 1;
    ribFadeMaterials.push(rMat);

    const ribGeo = new THREE.TubeGeometry(curve, 44, 0.068, 12, false);
    const ribMesh = new THREE.Mesh(ribGeo, rMat);
    thoraxGroup.add(ribMesh);

    // Left ghost rib for anatomical orientation
    const leftPts = pts.map((p) => new THREE.Vector3(spineX - (p.x - spineX), p.y, p.z));
    const leftCurve = new THREE.CatmullRomCurve3(leftPts);
    const leftRib = new THREE.Mesh(new THREE.TubeGeometry(leftCurve, 24, 0.055, 8, false), ghostThoraxMat);
    thoraxGroup.add(leftRib);

    // Neurovascular bundle (V-A-N) tucked immediately beneath the INFERIOR edge of Ribs 4, 5, and 6
    if (spec.idx >= 4 && spec.idx <= 6) {
      const bundleConfigs = [
        { dy: -0.072, dz: -0.015, mat: veinMat, r: 0.017 },
        { dy: -0.098, dz: 0.0, mat: arteryMat, r: 0.017 },
        { dy: -0.124, dz: 0.012, mat: nerveMat, r: 0.015 },
      ];
      bundleConfigs.forEach((bc) => {
        const nvPts = pts.slice(4, 15).map((p) => new THREE.Vector3(p.x - 0.035, p.y + bc.dy, p.z + bc.dz));
        const nvCurve = new THREE.CatmullRomCurve3(nvPts);
        const nvMesh = new THREE.Mesh(new THREE.TubeGeometry(nvCurve, 28, bc.r, 8, false), bc.mat);
        thoraxGroup.add(nvMesh);
      });
    }
  });

  // Outer translucent chest wall contour on the right hemithorax (responds to cutaway slider)
  const wallGeo = new THREE.CylinderGeometry(1.98, 1.92, 2.55, 36, 1, true, -Math.PI * 0.15, Math.PI * 0.95);
  const wallMesh = new THREE.Mesh(wallGeo, chestWallMat);
  wallMesh.position.set(spineX + 0.05, 0.42, 0.0);
  wallMesh.scale.set(1.0, 1.0, 0.72);
  thoraxGroup.add(wallMesh);

  // --- 3. Safe Triangle Landmark Overlay (lateral right chest wall, 5th ICS mid-axillary) ---
  const safeTriangleGroup = new THREE.Group();
  const triShape = new THREE.BufferGeometry();
  const triVerts = new Float32Array([
    1.42, 1.18, 0.25, // Apex at base of axilla
    1.46, 0.05, 0.98, // Anterior border (pectoralis major / 5th ICS)
    1.54, 0.05, -0.35, // Posterior border (latissimus dorsi / 5th ICS)
  ]);
  triShape.setAttribute('position', new THREE.BufferAttribute(triVerts, 3));
  triShape.computeVertexNormals();
  const safeTriMat = new THREE.MeshBasicMaterial({
    color: '#14b8a6',
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const safeTriMesh = new THREE.Mesh(triShape, safeTriMat);
  safeTriangleGroup.add(safeTriMesh);

  // Crisp glowing perimeter lines for Safe Triangle
  const triBorderGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(1.42, 1.18, 0.25),
    new THREE.Vector3(1.46, 0.05, 0.98),
    new THREE.Vector3(1.54, 0.05, -0.35),
    new THREE.Vector3(1.42, 1.18, 0.25),
  ]);
  const triBorder = new THREE.Line(
    triBorderGeo,
    new THREE.LineBasicMaterial({ color: '#2dd4bf', transparent: true, opacity: 0.95 })
  );
  safeTriangleGroup.add(triBorder);

  // Entry ring directly ABOVE 6th rib at 5th ICS mid-axillary line
  const entryRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.022, 12, 32),
    new THREE.MeshBasicMaterial({ color: '#2dd4bf' })
  );
  entryRing.position.set(1.53, 0.26, 0.34);
  entryRing.rotation.y = Math.PI * 0.42;
  safeTriangleGroup.add(entryRing);
  thoraxGroup.add(safeTriangleGroup);

  // --- 4. Pleural Cavity Shell, Right Lung (3 lobes), Left Ghost Lung, Pneumothorax & Effusion ---
  const pleuralDome = new THREE.Mesh(new THREE.SphereGeometry(1.12, 32, 24), pleuraShellMat);
  pleuralDome.position.set(0.45, 0.58, 0.05);
  pleuralDome.scale.set(0.86, 1.18, 0.78);
  thoraxGroup.add(pleuralDome);

  // Right lung group (scales smoothly for breathing, collapse, and tension pneumothorax!)
  const rightLungGroup = new THREE.Group();
  rightLungGroup.position.set(0.28, 0.52, 0.05);

  const upperLobe = new THREE.Mesh(new THREE.SphereGeometry(0.62, 28, 22), lungMat);
  upperLobe.position.set(0.02, 0.52, 0.0);
  upperLobe.scale.set(0.86, 1.05, 0.85);
  rightLungGroup.add(upperLobe);

  const middleLobe = new THREE.Mesh(new THREE.SphereGeometry(0.56, 26, 20), lungMat);
  middleLobe.position.set(0.1, -0.02, 0.24);
  middleLobe.scale.set(0.88, 0.68, 0.78);
  rightLungGroup.add(middleLobe);

  const lowerLobe = new THREE.Mesh(new THREE.SphereGeometry(0.68, 28, 22), lungMat);
  lowerLobe.position.set(0.06, -0.44, -0.14);
  lowerLobe.scale.set(0.92, 0.94, 0.84);
  rightLungGroup.add(lowerLobe);

  thoraxGroup.add(rightLungGroup);

  // Left ghost lung for anatomical context + mediastinal heart silhouette
  const leftLung = new THREE.Mesh(new THREE.SphereGeometry(0.88, 24, 18), leftLungMat);
  leftLung.position.set(-1.12, 0.56, 0.04);
  leftLung.scale.set(0.74, 1.25, 0.78);
  thoraxGroup.add(leftLung);

  const heartGroup = new THREE.Group();
  const heartMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 22, 18),
    new THREE.MeshPhysicalMaterial({
      color: '#be123c',
      transparent: true,
      opacity: 0.26,
      roughness: 0.4,
      depthWrite: false,
    })
  );
  heartMesh.scale.set(0.88, 1.15, 0.82);
  heartMesh.rotation.z = 0.28;
  heartGroup.position.set(-0.46, 0.28, 0.28);
  heartGroup.add(heartMesh);
  thoraxGroup.add(heartGroup);

  // Pneumothorax air pocket indicator (apical/lateral pleural space)
  const pneumoPocket = new THREE.Mesh(new THREE.SphereGeometry(0.66, 24, 20), pneumoPocketMat);
  pneumoPocket.position.set(0.86, 0.92, 0.08);
  pneumoPocket.scale.set(0.62, 1.15, 0.74);
  thoraxGroup.add(pneumoPocket);

  // Tension pneumothorax danger pulse halo (only visible when clamped!)
  const tensionHalo = new THREE.Mesh(new THREE.SphereGeometry(0.85, 24, 18), tensionGlowMat);
  tensionHalo.position.set(0.78, 0.68, 0.08);
  tensionHalo.scale.set(0.75, 1.25, 0.8);
  thoraxGroup.add(tensionHalo);

  // Pleural effusion / hemothorax basal fluid pool
  const effusionPool = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, 28, 20, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55),
    effusionMat
  );
  effusionPool.position.set(0.46, 0.35, 0.05);
  effusionPool.scale.set(0.84, 1.1, 0.76);
  effusionPool.visible = false;
  thoraxGroup.add(effusionPool);

  // Flat meniscus disc on top of effusion pool
  const effusionTop = new THREE.Mesh(new THREE.CircleGeometry(0.78, 32), effusionMat);
  effusionTop.rotation.x = -Math.PI / 2;
  effusionTop.position.set(0.46, 0.2, 0.05);
  effusionTop.scale.set(0.96, 0.85, 1);
  effusionTop.visible = false;
  thoraxGroup.add(effusionTop);

  // --- 5. Intercostal Catheter (ICC) Tube Curve, Eyelets & Clamp ---
  const iccCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.62, 1.38, -0.08), // Apical intrapleural tip
    new THREE.Vector3(0.78, 1.02, -0.02), // Upper pleural arc (sentinel hole zone)
    new THREE.Vector3(1.06, 0.55, 0.16), // Passing inside parietal pleura
    new THREE.Vector3(1.52, 0.28, 0.33), // Exiting directly ABOVE Rib 6 in Safe Triangle!
    new THREE.Vector3(2.12, 0.12, 0.42), // External tubing exit
    new THREE.Vector3(2.58, -0.25, 0.36), // Sweeping smoothly downward (no dependent kink)
    new THREE.Vector3(2.74, -0.68, 0.24), // Entering UWSD collection chamber inlet
  ]);

  const iccMat = new THREE.MeshPhysicalMaterial({
    map: tubeTex,
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.78,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  });

  const iccTube = new THREE.Mesh(new THREE.TubeGeometry(iccCurve, 72, 0.056, 16, false), iccMat);
  root.add(iccTube);

  // Dark side drainage eyelets along the intrapleural segment (including sentinel hole)
  const eyeletMat = new THREE.MeshBasicMaterial({ color: '#0f172a' });
  [0.05, 0.11, 0.17, 0.24].forEach((t) => {
    const pos = iccCurve.getPoint(t);
    const tangent = iccCurve.getTangent(t);
    const eyelet = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), eyeletMat);
    eyelet.position.copy(pos).add(new THREE.Vector3(0.032, 0, 0.02));
    eyelet.scale.set(0.8, 1.5, 0.7);
    eyelet.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    root.add(eyelet);
  });

  // Skin entry occlusive dressing disc
  const dressing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.04, 24),
    new THREE.MeshPhysicalMaterial({
      color: '#f8fafc',
      transparent: true,
      opacity: 0.72,
      roughness: 0.35,
    })
  );
  dressing.position.set(1.55, 0.27, 0.34);
  dressing.rotation.z = -Math.PI * 0.44;
  root.add(dressing);

  // Surgical Clamp (visible ONLY when sim.iccClamped === true!)
  const clampGroup = new THREE.Group();
  const clampPoint = iccCurve.getPoint(0.71);
  clampGroup.position.copy(clampPoint);
  clampGroup.rotation.z = 0.3;
  const metalMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.85, roughness: 0.2 });
  const redHandleMat = new THREE.MeshStandardMaterial({ color: '#e11d48', roughness: 0.35 });

  const jaw1 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.045, 0.06), metalMat);
  jaw1.position.set(0, 0.04, 0);
  const jaw2 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.045, 0.06), metalMat);
  jaw2.position.set(0, -0.04, 0);
  const handle1 = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 10, 20), redHandleMat);
  handle1.position.set(0.32, 0.12, 0);
  const handle2 = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 10, 20), redHandleMat);
  handle2.position.set(0.32, -0.12, 0);
  const arm1 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.032, 0.03), metalMat);
  arm1.position.set(0.16, 0.07, 0);
  arm1.rotation.z = 0.25;
  const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.032, 0.03), metalMat);
  arm2.position.set(0.16, -0.07, 0);
  arm2.rotation.z = -0.25;

  clampGroup.add(jaw1, jaw2, handle1, handle2, arm1, arm2);
  clampGroup.visible = false;
  root.add(clampGroup);

  // --- 6. Three-Chamber Underwater Seal Drain (UWSD) below chest level ---
  const uwsdGroup = new THREE.Group();
  uwsdGroup.position.set(3.18, -1.32, 0.22);

  // Outer clear acrylic casing
  const boxShell = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 1.24, 0.42),
    new THREE.MeshPhysicalMaterial({
      color: '#e2e8f0',
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      clearcoat: 1.0,
      depthWrite: false,
    })
  );
  uwsdGroup.add(boxShell);

  // Crisp structural frame edges
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.42, 1.24, 0.42)),
    new THREE.LineBasicMaterial({ color: '#94a3b8', transparent: true, opacity: 0.65 })
  );
  uwsdGroup.add(edges);

  // Internal chamber dividers (Collection | Water Seal | Suction Control)
  const dividerMat = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    transparent: true,
    opacity: 0.42,
    roughness: 0.25,
  });
  [-0.22, 0.25].forEach((dx) => {
    const div = new THREE.Mesh(new THREE.BoxGeometry(0.025, 1.2, 0.38), dividerMat);
    div.position.set(dx, 0, 0);
    uwsdGroup.add(div);
  });

  // Base stand foot
  const uwsdFoot = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 0.08, 0.62),
    new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.6 })
  );
  uwsdFoot.position.set(0, -0.65, 0);
  uwsdGroup.add(uwsdFoot);

  // Chamber 1 (Left): Collection fluid (rises in effusion mode)
  const collectionFluid = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.48, 0.34),
    new THREE.MeshPhysicalMaterial({
      color: '#d97706',
      transparent: true,
      opacity: 0.72,
      roughness: 0.15,
    })
  );
  collectionFluid.position.set(-0.46, -0.36, 0);
  uwsdGroup.add(collectionFluid);

  // Chamber 2 (Middle): Water-Seal chamber (2 cm H2O blue water column)
  const waterSealBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.36, 0.34),
    new THREE.MeshPhysicalMaterial({
      color: '#0ea5e9',
      emissive: '#0369a1',
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.72,
      roughness: 0.1,
    })
  );
  waterSealBase.position.set(0.015, -0.42, 0);
  uwsdGroup.add(waterSealBase);

  // Submerged U-tube dip straw inside water-seal chamber + tidaling column
  const dipTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.85, 12),
    new THREE.MeshPhysicalMaterial({ color: '#f8fafc', transparent: true, opacity: 0.45, roughness: 0.1 })
  );
  dipTube.position.set(-0.06, -0.06, 0.02);
  uwsdGroup.add(dipTube);

  const tidalingColumn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 0.32, 12),
    new THREE.MeshBasicMaterial({ color: '#38bdf8' })
  );
  tidalingColumn.position.set(-0.06, -0.24, 0.02);
  uwsdGroup.add(tidalingColumn);

  // Chamber 3 (Right): Suction control chamber (-20 cmH2O regulator indicator)
  const suctionFluid = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.62, 0.34),
    new THREE.MeshPhysicalMaterial({
      color: '#14b8a6',
      transparent: true,
      opacity: 0.42,
      roughness: 0.15,
    })
  );
  suctionFluid.position.set(0.48, -0.29, 0);
  uwsdGroup.add(suctionFluid);

  // Animated air bubbles in the water-seal chamber
  const bubbleMeshes: THREE.Mesh[] = [];
  const bubbleMat = new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.9 });
  for (let i = 0; i < 10; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.022 + (i % 3) * 0.008, 10, 10), bubbleMat);
    b.position.set(0.01 + ((i % 3) - 1) * 0.05, -0.52, (i % 2 === 0 ? 1 : -1) * 0.04);
    uwsdGroup.add(b);
    bubbleMeshes.push(b);
  }

  root.add(uwsdGroup);

  // --- 7. Animated Flow Particles Travelling Down the ICC Tube ---
  const flowParticles: THREE.Mesh[] = [];
  const flowAirMat = new THREE.MeshBasicMaterial({ color: '#7dd3fc' });
  const flowFluidMat = new THREE.MeshBasicMaterial({ color: '#f59e0b' });
  for (let i = 0; i < 14; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), flowAirMat);
    root.add(p);
    flowParticles.push(p);
  }

  // Smooth state variables
  let breathPhase = 0;
  let clampLerp = 0;

  const update = (elapsed: number, dt: number, sim: SimState) => {
    const isPneumo = sim.iccPathology === 'pneumothorax';
    clampLerp = THREE.MathUtils.lerp(clampLerp, sim.iccClamped ? 1 : 0, Math.min(1, dt * 6));

    // Cutaway slider controls superficial chest wall & anterior rib opacity
    chestWallMat.opacity = THREE.MathUtils.lerp(0.62, 0.04, sim.cutaway);
    chestWallMat.visible = sim.cutaway < 0.95;
    ribFadeMaterials.forEach((m) => {
      m.opacity = THREE.MathUtils.lerp(1.0, 0.32, Math.max(0, (sim.cutaway - 0.35) / 0.65));
    });

    // Safe triangle visibility & subtle pulse
    safeTriangleGroup.visible = sim.iccSafeTriangle;
    if (sim.iccSafeTriangle) {
      const pulse = 1 + Math.sin(elapsed * 3.2) * 0.1;
      entryRing.scale.setScalar(pulse);
    }

    // Pathology visuals (Pneumothorax vs Pleural Effusion)
    pneumoPocket.visible = isPneumo;
    effusionPool.visible = !isPneumo;
    effusionTop.visible = !isPneumo;
    collectionFluid.scale.y = isPneumo ? 0.28 : 1.05;
    collectionFluid.position.y = isPneumo ? -0.53 : -0.35;

    // Clamped danger state
    clampGroup.visible = sim.iccClamped;
    tensionGlowMat.opacity = clampLerp * (0.18 + Math.sin(elapsed * 6.5) * 0.12);
    // Mediastinal shift leftward when clamped in pneumothorax!
    heartGroup.position.x = -0.46 - clampLerp * 0.24;

    // Respiratory cycle (paused if breathing toggled off)
    if (sim.iccBreathing) {
      breathPhase += dt * 1.65;
    }
    const respWave = Math.sin(breathPhase); // +1 inspiration, -1 expiration

    // Lung scale: partially collapsed in pneumothorax, compressed further if clamped!
    const baseLungScale = isPneumo ? 0.78 - clampLerp * 0.16 : 0.86 - clampLerp * 0.06;
    const breathAmp = sim.iccBreathing ? 0.055 * (1 - clampLerp * 0.65) : 0;
    const lungScale = baseLungScale + respWave * breathAmp;
    rightLungGroup.scale.set(lungScale * 0.92, lungScale, lungScale * 0.94);
    rightLungGroup.position.x = 0.28 - (1 - lungScale) * 0.38;

    // Water-seal tidaling (swinging): stops completely when clamped!
    const tidalOffset = sim.iccBreathing && !sim.iccClamped ? respWave * 0.12 : 0;
    tidalingColumn.position.y = -0.24 + tidalOffset;
    tidalingColumn.scale.y = 1 + tidalOffset * 1.4;

    // Water-seal air bubbles (active during expiration in pneumothorax, stopped when clamped)
    const activeBubbling = isPneumo && !sim.iccClamped && sim.iccBreathing;
    bubbleMeshes.forEach((b, idx) => {
      b.visible = activeBubbling;
      if (activeBubbling) {
        const speed = 0.65 + (idx % 3) * 0.18;
        const cycle = (elapsed * speed + idx * 0.17) % 1;
        b.position.y = -0.55 + cycle * 0.34;
        b.position.x = -0.04 + Math.sin(elapsed * 4 + idx) * 0.06;
        const fade = Math.sin(cycle * Math.PI);
        b.scale.setScalar(0.5 + fade * 0.8);
      }
    });

    // Flow particles travelling from pleural space down ICC tube to UWSD
    const showFlow = !sim.iccClamped && sim.iccBreathing;
    flowParticles.forEach((p, idx) => {
      p.visible = showFlow;
      if (showFlow) {
        p.material = isPneumo ? flowAirMat : flowFluidMat;
        const speed = isPneumo ? 0.42 : 0.24;
        const t = (elapsed * speed + idx / flowParticles.length) % 1;
        const pt = iccCurve.getPoint(t);
        p.position.copy(pt);
        p.scale.setScalar(0.75 + Math.sin(t * Math.PI) * 0.35);
      }
    });
  };

  return {
    root,
    update,
    dispose: () => disposeObjectTree(root),
  };
}
