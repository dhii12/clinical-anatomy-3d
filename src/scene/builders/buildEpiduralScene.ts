import * as THREE from 'three';
import { SimState } from '../../types';
import {
  BuiltAnatomyScene,
  createCatheterStripeTexture,
  createOrganicBumpTexture,
  disposeObjectTree,
} from '../materials';

/**
 * Builds the 3D Lumbar Spine & Epidural Catheter anatomical scene (L1-L5).
 * Shows vertebral bodies + intervertebral discs anteriorly, cutaway laminae & spinous processes,
 * layered posterior ligaments (Skin, Subcutis, Supraspinous, Interspinous, Ligamentum Flavum),
 * Epidural Space with golden epidural fat & Batson's venous plexus, tough Dura Mater sleeve,
 * CSF subarachnoid space, Spinal Cord terminating at L1/L2 (Conus Medullaris) + Cauda Equina
 * and exiting bilateral nerve roots, PLUS 4-stage animated Tuohy needle Loss-of-Resistance ->
 * ISO Yellow Epidural Catheter + flat bacterial filter + anesthetic diffusion cloud.
 */
export function buildEpiduralScene(): BuiltAnatomyScene {
  const root = new THREE.Group();

  const boneBump = createOrganicBumpTexture('bone');
  const epiCatheterTex = createCatheterStripeTexture('#facc15', '#eab308', '#0f172a');
  epiCatheterTex.repeat.set(8, 1);

  const boneMat = new THREE.MeshPhysicalMaterial({
    color: '#ede5d5',
    roughness: 0.46,
    bumpMap: boneBump,
    bumpScale: 0.018,
    clearcoat: 0.14,
  });

  const cutawayBoneMat = boneMat.clone();
  cutawayBoneMat.transparent = true;
  cutawayBoneMat.opacity = 1.0;

  const discMat = new THREE.MeshPhysicalMaterial({
    color: '#cbd5e1',
    roughness: 0.32,
    clearcoat: 0.35,
  });

  const duraMat = new THREE.MeshPhysicalMaterial({
    color: '#e2e8f0',
    transparent: true,
    opacity: 0.42,
    roughness: 0.22,
    clearcoat: 0.85,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const csfMat = new THREE.MeshPhysicalMaterial({
    color: '#38bdf8',
    transparent: true,
    opacity: 0.22,
    roughness: 0.1,
    depthWrite: false,
  });

  const nerveMat = new THREE.MeshPhysicalMaterial({
    color: '#fde68a',
    roughness: 0.34,
    clearcoat: 0.32,
  });

  const epiduralFatMat = new THREE.MeshPhysicalMaterial({
    color: '#f59e0b',
    transparent: true,
    opacity: 0.58,
    roughness: 0.35,
  });

  const veinMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.3 });

  // --- 1. Lumbar Vertebrae L1-L5 (Anterior Bodies at x=-0.92, Canal centered at x=-0.05, Spinous at x=+1.18) ---
  const levels = [1.55, 0.78, 0.0, -0.78, -1.55]; // L1, L2, L3, L4, L5

  levels.forEach((y, idx) => {
    // Kidney-shaped Vertebral Body anteriorly
    const vBody = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.58, 0.56, 26), boneMat);
    vBody.position.set(-0.96, y, 0);
    vBody.scale.set(0.92, 1.0, 1.18);
    root.add(vBody);

    // Intervertebral Disc below L1-L4
    if (idx < levels.length - 1) {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.19, 24), discMat);
      disc.position.set(-0.96, y - 0.39, 0);
      disc.scale.set(0.92, 1.0, 1.16);
      root.add(disc);
    }

    // Left pedicle & lamina (always solid posterior-left anchor)
    const leftPedicle = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.72, 12), boneMat);
    leftPedicle.position.set(-0.34, y + 0.06, -0.46);
    leftPedicle.rotation.z = Math.PI / 2;
    leftPedicle.rotation.y = 0.25;
    root.add(leftPedicle);

    const leftLamina = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.42, 0.15), boneMat);
    leftLamina.position.set(0.32, y, -0.4);
    leftLamina.rotation.y = -0.68;
    root.add(leftLamina);

    // Left transverse process
    const leftTP = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.46, 8, 12), boneMat);
    leftTP.position.set(-0.22, y + 0.08, -0.82);
    leftTP.rotation.x = Math.PI / 2;
    root.add(leftTP);

    // Right pedicle & lamina (controlled by epiduralBoneCutaway toggle so canal opens cleanly!)
    const rightPedicle = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.72, 12), cutawayBoneMat);
    rightPedicle.position.set(-0.34, y + 0.06, 0.46);
    rightPedicle.rotation.z = Math.PI / 2;
    rightPedicle.rotation.y = -0.25;
    root.add(rightPedicle);

    const rightLamina = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.42, 0.15), cutawayBoneMat);
    rightLamina.position.set(0.32, y, 0.4);
    rightLamina.rotation.y = 0.68;
    root.add(rightLamina);

    // Spinous process projecting posteriorly (note: L3-L4 interspace sits cleanly at y ≈ -0.35 / +0.05!)
    const spinous = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.16), idx === 2 ? cutawayBoneMat : boneMat);
    spinous.position.set(0.92, y - 0.12, 0);
    spinous.rotation.z = -0.22;
    root.add(spinous);

    // Paired Bilateral Spinal Nerve Roots exiting through intervertebral foramina!
    [-1, 1].forEach((side) => {
      const rootCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.08, y + 0.16, side * 0.08),
        new THREE.Vector3(-0.18, y - 0.12, side * 0.32),
        new THREE.Vector3(-0.32, y - 0.32, side * 0.72),
        new THREE.Vector3(-0.42, y - 0.48, side * 1.12),
      ]);
      const nerveRoot = new THREE.Mesh(new THREE.TubeGeometry(rootCurve, 18, 0.044, 10, false), nerveMat);
      root.add(nerveRoot);
    });
  });

  // --- 2. Posterior Ligament & Soft-Tissue Layers (Skin -> Subcutis -> Supraspinous -> Interspinous -> Ligamentum Flavum) ---
  const skinLayerMat = new THREE.MeshPhysicalMaterial({
    color: '#e6bba6',
    transparent: true,
    opacity: 0.36,
    roughness: 0.55,
    depthWrite: false,
  });
  const ligSupraspinousMat = new THREE.MeshPhysicalMaterial({
    color: '#f1f5f9',
    transparent: true,
    opacity: 0.52,
    roughness: 0.4,
    depthWrite: false,
  });
  const ligFlavumMat = new THREE.MeshPhysicalMaterial({
    color: '#d9b44a', // Classic yellow elastic ligamentum flavum!
    emissive: '#854d0e',
    emissiveIntensity: 0.15,
    transparent: true,
    opacity: 0.76,
    roughness: 0.36,
    depthWrite: false,
  });

  // Posterior skin slab
  const skinSlab = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.85, 1.55), skinLayerMat);
  skinSlab.position.set(1.66, 0.0, 0.0);
  root.add(skinSlab);

  // Supraspinous ligament band along tips of spinous processes
  const supraLig = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.7, 0.24), ligSupraspinousMat);
  supraLig.position.set(1.3, -0.05, 0.0);
  root.add(supraLig);

  // Dense elastic Ligamentum Flavum lining the posterior border of the epidural space (x ≈ 0.78)
  const ligFlavum = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.65, 0.62), ligFlavumMat);
  ligFlavum.position.set(0.76, 0.0, 0.0);
  root.add(ligFlavum);

  // --- 3. Epidural Space (Golden Epidural Fat + Batson's Venous Plexus between x=0.28 and x=0.68) ---
  const fatPositions: [number, number, number][] = [
    [0.48, 1.25, -0.14],
    [0.52, 0.68, -0.18],
    [0.46, -0.45, -0.15],
    [0.50, -1.12, -0.12],
    [0.48, 0.92, 0.16],
    [0.50, -0.82, 0.14],
  ];
  fatPositions.forEach(([fx, fy, fz]) => {
    const glob = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), epiduralFatMat);
    glob.position.set(fx, fy, fz);
    glob.scale.set(0.72, 1.45, 0.95);
    root.add(glob);
  });

  // Epidural venous plexus (delicate winding blue vessels on lateral epidural space)
  [-1, 1].forEach((side) => {
    const vCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.46, 1.75, side * 0.28),
      new THREE.Vector3(0.56, 0.95, side * 0.32),
      new THREE.Vector3(0.48, 0.15, side * 0.30),
      new THREE.Vector3(0.56, -0.65, side * 0.32),
      new THREE.Vector3(0.48, -1.65, side * 0.28),
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(vCurve, 32, 0.025, 8, false), veinMat));
  });

  // --- 4. Dural Sac (Dura Mater), Subarachnoid CSF, Spinal Cord (Conus L1/L2) & Cauda Equina ---
  const duralSac = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.31, 3.9, 28, 1, true), duraMat);
  duralSac.position.set(-0.08, 0.0, 0.0);
  root.add(duralSac);

  const csfCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 3.84, 24), csfMat);
  csfCylinder.position.set(-0.08, 0.0, 0.0);
  root.add(csfCylinder);

  // Solid Spinal Cord terminating at Conus Medullaris (L1-L2 at y ≈ +1.05!)
  const spinalCord = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.04, 1.28, 20), nerveMat);
  spinalCord.position.set(-0.1, 1.46, 0.0);
  root.add(spinalCord);

  // Cauda Equina ("horse's tail" floating nerve roots descending from conus below L1/L2!)
  const caudaOffsets: [number, number][] = [
    [0.08, 0.09],
    [-0.08, 0.08],
    [0.06, -0.09],
    [-0.07, -0.08],
    [0.0, 0.11],
    [0.02, -0.02],
  ];
  caudaOffsets.forEach(([ox, oz], i) => {
    const cCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.1, 0.92, 0.0),
      new THREE.Vector3(-0.1 + ox * 0.8, 0.15, oz * 0.9),
      new THREE.Vector3(-0.1 + ox * 1.15, -0.75, oz * 1.05 + (i % 2 === 0 ? 0.03 : -0.03)),
      new THREE.Vector3(-0.1 + ox * 0.9, -1.78, oz * 0.85),
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(cCurve, 28, 0.024, 8, false), nerveMat));
  });

  // --- 5. Tuohy Needle + Low-Friction Loss-of-Resistance Syringe (Phases 1 & 2) ---
  const needleGroup = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.88, roughness: 0.18 });

  // Needle shaft oriented horizontally along -X (tip at local x=0, hub at local x=+1.55)
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.55, 14), steelMat);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.set(0.78, 0, 0);
  needleGroup.add(shaft);

  // Characteristic curved Huber tip angled gently cephalad (+Y) to deflect dura & steer catheter up!
  const huberCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.05, 0.0, 0),
    new THREE.Vector3(-0.04, 0.015, 0),
    new THREE.Vector3(-0.12, 0.055, 0),
  ]);
  const huberTip = new THREE.Mesh(new THREE.TubeGeometry(huberCurve, 12, 0.031, 10, false), steelMat);
  needleGroup.add(huberTip);

  // Winged Tuohy grip hub
  const needleWings = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.08, 0.56),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 })
  );
  needleWings.position.set(1.58, 0, 0);
  needleGroup.add(needleWings);

  // Glass Loss-of-Resistance (LOR) Syringe Barrel
  const syringeBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.85, 20),
    new THREE.MeshPhysicalMaterial({
      color: '#e0f2fe',
      transparent: true,
      opacity: 0.45,
      roughness: 0.1,
      clearcoat: 1.0,
    })
  );
  syringeBarrel.rotation.z = Math.PI / 2;
  syringeBarrel.position.set(2.08, 0, 0);
  needleGroup.add(syringeBarrel);

  // Saline volume inside LOR syringe
  const lorSaline = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.56, 16),
    new THREE.MeshPhysicalMaterial({ color: '#38bdf8', transparent: true, opacity: 0.55, roughness: 0.1 })
  );
  lorSaline.rotation.z = Math.PI / 2;
  lorSaline.position.set(1.94, 0, 0);
  needleGroup.add(lorSaline);

  // Sliding Syringe Plunger
  const plungerGroup = new THREE.Group();
  const plungerSeal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.125, 0.125, 0.09, 16),
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.6 })
  );
  plungerSeal.rotation.z = Math.PI / 2;
  const plungerRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.72, 10),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 })
  );
  plungerRod.rotation.z = Math.PI / 2;
  plungerRod.position.set(0.38, 0, 0);
  const plungerThumb = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.04, 16),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 })
  );
  plungerThumb.rotation.z = Math.PI / 2;
  plungerThumb.position.set(0.74, 0, 0);
  plungerGroup.add(plungerSeal, plungerRod, plungerThumb);
  plungerGroup.position.set(2.26, 0, 0);
  needleGroup.add(plungerGroup);

  needleGroup.position.set(0.95, 0.06, 0);
  root.add(needleGroup);

  // Subtle saline puff at Loss-of-Resistance (Phase 2) showing dura gently deflected away
  const lorPuffMat = new THREE.MeshBasicMaterial({
    color: '#38bdf8',
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const lorPuff = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 16), lorPuffMat);
  lorPuff.position.set(0.42, 0.08, 0);
  lorPuff.scale.set(0.75, 1.35, 1.1);
  root.add(lorPuff);

  // --- 6. ISO YELLOW Epidural Catheter, Flat 0.2 um Bacterial Filter & Anesthetic Diffusion Cloud (Phase 3) ---
  const catheterGroup = new THREE.Group();

  const epiCatheterCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.42, 0.28, 0.0), // Dedicated yellow NRFit connector / filter outlet
    new THREE.Vector3(1.88, 0.12, 0.0), // Curving cleanly out of skin dressing
    new THREE.Vector3(1.18, 0.06, 0.0), // Crossing interspinous ligament
    new THREE.Vector3(0.66, 0.06, 0.0), // Exiting ligamentum flavum into epidural space
    new THREE.Vector3(0.42, 0.16, 0.0), // Deflecting cephalad OUTSIDE the dura mater!
    new THREE.Vector3(0.40, 0.62, 0.02), // Ascending smoothly along posterior dura
    new THREE.Vector3(0.39, 1.08, 0.0), // Distal tip with blue integrity mark at L2 epidural space
  ]);

  const epiCatheterMesh = new THREE.Mesh(
    new THREE.TubeGeometry(epiCatheterCurve, 64, 0.044, 14, false),
    new THREE.MeshPhysicalMaterial({
      map: epiCatheterTex,
      color: '#fde047',
      emissive: '#ca8a04',
      emissiveIntensity: 0.28,
      roughness: 0.18,
      clearcoat: 0.95,
    })
  );
  catheterGroup.add(epiCatheterMesh);

  // Blue tip integrity marker (clinicians inspect for intact tip on removal!)
  const tipMarker = new THREE.Mesh(
    new THREE.SphereGeometry(0.044, 12, 12),
    new THREE.MeshBasicMaterial({ color: '#2563eb' })
  );
  tipMarker.position.set(0.39, 1.1, 0.0);
  catheterGroup.add(tipMarker);

  // Yellow Flat 0.2 um Bacterial Filter + NRFit Lock outside skin
  const filterDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.26, 0.09, 24),
    new THREE.MeshPhysicalMaterial({ color: '#facc15', roughness: 0.28, clearcoat: 0.65 })
  );
  filterDisc.position.set(2.42, 0.28, 0.0);
  filterDisc.rotation.x = Math.PI / 2;
  catheterGroup.add(filterDisc);

  const filterRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.26, 0.022, 10, 24),
    new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.5 })
  );
  filterRing.position.set(2.42, 0.28, 0.0);
  catheterGroup.add(filterRing);

  // Local anesthetic diffusion plumes bathing the epidural space & exiting lumbar nerve roots!
  const diffusionMat = new THREE.MeshPhysicalMaterial({
    color: '#2dd4bf',
    emissive: '#0d9488',
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.28,
    roughness: 0.15,
    depthWrite: false,
  });

  const diffusionCloud = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.45, 12, 20), diffusionMat);
  diffusionCloud.position.set(0.36, 0.55, 0.0);
  diffusionCloud.scale.set(0.75, 1.0, 1.45);
  catheterGroup.add(diffusionCloud);

  // Animated analgesic infusion droplets traveling from yellow filter -> epidural space
  const drugParticles: THREE.Mesh[] = [];
  const drugMat = new THREE.MeshBasicMaterial({ color: '#5eead4' });
  for (let i = 0; i < 12; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), drugMat);
    catheterGroup.add(p);
    drugParticles.push(p);
  }

  root.add(catheterGroup);

  // Smooth animation state
  let needleX = 0.92;
  let plungerX = 2.26;

  const update = (elapsed: number, dt: number, sim: SimState) => {
    // Cutaway slider adjusts posterior skin, ligamentum flavum, and dura translucency
    skinLayerMat.opacity = THREE.MathUtils.lerp(0.68, 0.12, sim.cutaway);
    ligSupraspinousMat.opacity = THREE.MathUtils.lerp(0.76, 0.22, sim.cutaway);
    ligFlavumMat.opacity = THREE.MathUtils.lerp(0.92, 0.42, sim.cutaway);
    duraMat.opacity = THREE.MathUtils.lerp(0.62, 0.26, sim.cutaway);

    // Bone cutaway toggle hides/fades right-side laminae so spinal canal is crystal clear
    cutawayBoneMat.opacity = sim.epiduralBoneCutaway ? 0.18 : 1.0;
    cutawayBoneMat.depthWrite = !sim.epiduralBoneCutaway;

    const phase = sim.epiduralPhase;

    // Phase 0: Anatomy overview only
    // Phase 1: Tuohy needle inside Ligamentum Flavum (x ≈ 0.86, plunger held back at 2.28)
    // Phase 2: Loss of Resistance inside Epidural Space (x ≈ 0.52, plunger glides forward to 1.78!)
    // Phase 3: Needle withdrawn; ISO Yellow Epidural Catheter + active anesthetic infusion!
    needleGroup.visible = phase === 1 || phase === 2;
    catheterGroup.visible = phase === 3;

    const targetNeedleX = phase === 1 ? 0.88 : 0.52;
    const targetPlungerX = phase === 1 ? 2.28 : 1.76;

    needleX = THREE.MathUtils.lerp(needleX, targetNeedleX, Math.min(1, dt * 5.5));
    plungerX = THREE.MathUtils.lerp(plungerX, targetPlungerX, Math.min(1, dt * 5.0));

    needleGroup.position.x = needleX;
    plungerGroup.position.x = plungerX;

    // Shrink saline column in syringe barrel as plunger advances at Loss of Resistance
    const salineFrac = THREE.MathUtils.clamp((plungerX - 1.72) / 0.58, 0.12, 1.0);
    lorSaline.scale.y = salineFrac;
    lorSaline.position.x = 1.68 + salineFrac * 0.26;

    // Gentle saline puff at Phase 2 (Loss of Resistance)
    lorPuff.visible = phase === 2;
    if (phase === 2) {
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3.6);
      lorPuffMat.opacity = 0.22 + pulse * 0.24;
      lorPuff.scale.set(0.75 + pulse * 0.15, 1.3 + pulse * 0.2, 1.1 + pulse * 0.15);
    }

    // Active continuous infusion animation in Phase 3
    if (phase === 3) {
      const wave = 0.5 + 0.5 * Math.sin(elapsed * 2.4);
      diffusionMat.opacity = 0.2 + wave * 0.18;
      diffusionCloud.scale.set(0.74 + wave * 0.08, 1.0 + wave * 0.06, 1.4 + wave * 0.14);

      drugParticles.forEach((p, idx) => {
        const t = (elapsed * 0.32 + idx / drugParticles.length) % 1;
        p.position.copy(epiCatheterCurve.getPoint(t));
        p.scale.setScalar(0.75 + Math.sin(t * Math.PI) * 0.45);
      });
    }
  };

  return {
    root,
    update,
    dispose: () => disposeObjectTree(root),
  };
}
