import * as THREE from 'three';
import { SimState } from '../../types';
import {
  BuiltAnatomyScene,
  createCatheterStripeTexture,
  createOrganicBumpTexture,
  disposeObjectTree,
} from '../materials';

/**
 * Computes the dynamic 3D centerline curve of the Pigtail Catheter given `lockAmount` in [0, 1].
 * lockAmount = 0 -> straightened tip (Seldinger insertion / safe unlocked removal).
 * lockAmount = 1 -> tight protective 360° circular locking loop inside the cavity.
 */
function buildPigtailCurvePoints(lockAmount: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  // Straight external + tract shaft from 3-way stopcock (x=2.2) through skin wall (x=0.88) into cavity (x=-0.35)
  pts.push(new THREE.Vector3(2.12, 0.0, 0.0));
  pts.push(new THREE.Vector3(1.52, 0.14, 0.0));
  pts.push(new THREE.Vector3(0.88, 0.22, 0.0)); // Skin entry plane
  pts.push(new THREE.Vector3(0.25, 0.14, 0.0)); // Traversing muscle/wall
  pts.push(new THREE.Vector3(-0.32, 0.04, 0.0)); // Entering fluid cavity

  // Distal loop segment: 18 smoothly interpolated points morphing from straight line -> circular loop!
  const loopSteps = 20;
  const loopRadius = 0.44;
  const centerX = -0.96;
  const centerY = -0.18;

  for (let i = 1; i <= loopSteps; i++) {
    const u = i / loopSteps;

    // Straightened configuration (extends cleanly deeper into cavity along a gentle line)
    const straightX = THREE.MathUtils.lerp(-0.32, -1.78, u);
    const straightY = THREE.MathUtils.lerp(0.04, -0.18, u);
    const straightZ = 0.0;

    // Coiled 360° locking pigtail loop configuration
    // Starts at right-top of circle (angle ~ +0.35 rad) and sweeps nearly a full 345° circle
    const theta = 0.35 + u * Math.PI * 1.88;
    const coilX = centerX + Math.cos(theta) * loopRadius;
    const coilY = centerY + Math.sin(theta) * loopRadius;
    const coilZ = Math.sin(u * Math.PI) * 0.06; // Tiny helical offset so tip clears shaft cleanly

    pts.push(
      new THREE.Vector3(
        THREE.MathUtils.lerp(straightX, coilX, lockAmount),
        THREE.MathUtils.lerp(straightY, coilY, lockAmount),
        THREE.MathUtils.lerp(straightZ, coilZ, lockAmount)
      )
    );
  }
  return pts;
}

/**
 * Builds the 3D Pigtail Locking-Loop Drainage Catheter scene.
 * Shows layered skin/adipose/muscle cutaway wall, encapsulated fluid cavity,
 * dynamically morphing pigtail loop with inner-curve drainage holes and visible
 * internal locking suture string, skin stabilization flange, and rotating 3-way stopcock
 * controlling active fluid drainage into a collection tube.
 */
export function buildPigtailScene(): BuiltAnatomyScene {
  const root = new THREE.Group();

  const muscleBump = createOrganicBumpTexture('muscle');
  const mucosaBump = createOrganicBumpTexture('mucosa');
  const pigtailTex = createCatheterStripeTexture('#99f6e4', '#0f766e', '#0f172a');
  pigtailTex.repeat.set(7, 1);

  // --- 1. Layered Anatomical Wall Cutaway (Skin | Subcutaneous Fat | Muscle | Cavity Capsule) ---
  const wallGroup = new THREE.Group();

  const skinMat = new THREE.MeshPhysicalMaterial({
    color: '#e5b8a4',
    transparent: true,
    opacity: 0.82,
    roughness: 0.55,
  });
  const fatMat = new THREE.MeshPhysicalMaterial({
    color: '#facc15',
    transparent: true,
    opacity: 0.72,
    roughness: 0.45,
    bumpMap: mucosaBump,
    bumpScale: 0.02,
  });
  const muscleMat = new THREE.MeshPhysicalMaterial({
    color: '#b94a48',
    transparent: true,
    opacity: 0.78,
    roughness: 0.48,
    bumpMap: muscleBump,
    bumpScale: 0.03,
  });

  // Cutaway block positioned at x in [0.15, 0.92] with open front face so catheter tract is cleanly visible!
  const makeWallLayer = (x: number, thickness: number, mat: THREE.Material) => {
    const topHalf = new THREE.Mesh(new THREE.BoxGeometry(thickness, 1.38, 1.85), mat);
    topHalf.position.set(x, 0.98, -0.02);
    const botHalf = new THREE.Mesh(new THREE.BoxGeometry(thickness, 1.28, 1.85), mat);
    botHalf.position.set(x, -0.68, -0.02);
    const backBridge = new THREE.Mesh(new THREE.BoxGeometry(thickness, 0.44, 0.85), mat);
    backBridge.position.set(x, 0.16, -0.52);
    wallGroup.add(topHalf, botHalf, backBridge);
  };

  makeWallLayer(0.84, 0.12, skinMat); // Epidermis / dermis
  makeWallLayer(0.64, 0.26, fatMat); // Subcutaneous adipose tissue
  makeWallLayer(0.32, 0.36, muscleMat); // Intercostal / abdominal muscle wall
  root.add(wallGroup);

  // --- 2. Encapsulated Target Fluid Cavity (Effusion / Abscess Pocket) ---
  const cavityShellMat = new THREE.MeshPhysicalMaterial({
    color: '#e2a39e',
    transparent: true,
    opacity: 0.34,
    roughness: 0.4,
    bumpMap: mucosaBump,
    bumpScale: 0.022,
    clearcoat: 0.35,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const cavityShell = new THREE.Mesh(new THREE.SphereGeometry(1.18, 32, 24), cavityShellMat);
  cavityShell.position.set(-1.02, -0.05, -0.02);
  cavityShell.scale.set(1.12, 1.05, 0.86);
  root.add(cavityShell);

  // Shimmering translucent amber fluid collection inside the cavity
  const fluidMat = new THREE.MeshPhysicalMaterial({
    color: '#f59e0b',
    emissive: '#b45309',
    emissiveIntensity: 0.22,
    transparent: true,
    opacity: 0.52,
    roughness: 0.12,
    clearcoat: 0.9,
    depthWrite: false,
  });
  const cavityFluid = new THREE.Mesh(
    new THREE.SphereGeometry(1.06, 28, 20, 0, Math.PI * 2, Math.PI * 0.28, Math.PI * 0.72),
    fluidMat
  );
  cavityFluid.position.set(-1.02, -0.06, -0.02);
  cavityFluid.scale.set(1.08, 1.02, 0.82);
  root.add(cavityFluid);

  const fluidSurface = new THREE.Mesh(new THREE.CircleGeometry(0.95, 32), fluidMat);
  fluidSurface.rotation.x = -Math.PI / 2;
  fluidSurface.position.set(-1.02, 0.56, -0.02);
  fluidSurface.scale.set(1.08, 0.82, 1);
  root.add(fluidSurface);

  // --- 3. Morphing Pigtail Catheter Mesh + Inner-Curve Drainage Fenestrations + Locking String ---
  const catheterMat = new THREE.MeshPhysicalMaterial({
    map: pigtailTex,
    color: '#5eead4',
    transparent: true,
    opacity: 0.88,
    roughness: 0.16,
    clearcoat: 1.0,
  });

  let currentLock = 1.0;
  let currentCurve = new THREE.CatmullRomCurve3(buildPigtailCurvePoints(currentLock));
  const catheterMesh = new THREE.Mesh(
    new THREE.TubeGeometry(currentCurve, 84, 0.054, 14, false),
    catheterMat
  );
  root.add(catheterMesh);

  // Inner-curve drainage side holes (6 dark eyelets positioned along the loop!)
  const holeMeshes: THREE.Mesh[] = [];
  const holeMat = new THREE.MeshBasicMaterial({ color: '#0f172a' });
  const holeParams = [0.54, 0.62, 0.7, 0.78, 0.86, 0.93];
  for (let i = 0; i < holeParams.length; i++) {
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), holeMat);
    h.scale.set(1.2, 0.75, 0.75);
    root.add(h);
    holeMeshes.push(h);
  }

  // Internal Locking Suture String (runs taut from distal tip across loop chord back into the hub!)
  const stringMat = new THREE.LineBasicMaterial({ color: '#fef08a', linewidth: 2 });
  const stringGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(2.12, 0.0, 0),
    new THREE.Vector3(-0.32, 0.04, 0),
    new THREE.Vector3(-0.62, 0.12, 0.05),
  ]);
  const lockingStringLine = new THREE.Line(stringGeo, stringMat);
  root.add(lockingStringLine);

  // Visible luminous tether tube for the locking string chord inside the cavity (so it reads crisply on HiDPI!)
  const tetherMat = new THREE.MeshStandardMaterial({
    color: '#fef08a',
    emissive: '#eab308',
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });
  const tetherMesh = new THREE.Mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([new THREE.Vector3(-0.4, 0.05, 0), new THREE.Vector3(-0.6, 0.0, 0)]),
      12,
      0.015,
      8,
      false
    ),
    tetherMat
  );
  root.add(tetherMesh);

  const updateDynamicCatheter = (lockVal: number) => {
    const pts = buildPigtailCurvePoints(lockVal);
    currentCurve = new THREE.CatmullRomCurve3(pts);

    catheterMesh.geometry.dispose();
    catheterMesh.geometry = new THREE.TubeGeometry(currentCurve, 84, 0.054, 14, false);

    // Update inner-curve eyelets along the distal loop
    const loopCenter = new THREE.Vector3(-0.96, -0.18, 0);
    holeParams.forEach((t, i) => {
      const p = currentCurve.getPoint(t);
      // Push eyelet slightly toward the INSIDE of the coil so it visibly faces inward!
      const toCenter = new THREE.Vector3().subVectors(loopCenter, p).normalize();
      holeMeshes[i].position.copy(p).addScaledVector(toCenter, 0.036 * lockVal + 0.012);
    });

    // Update internal locking suture string from hub -> cavity entry -> distal tip
    const entryPt = currentCurve.getPoint(0.42);
    const tipPt = currentCurve.getPoint(0.99);
    const midChord = new THREE.Vector3().lerpVectors(entryPt, tipPt, 0.5);
    // When unlocked, the string droops slackly!
    midChord.y -= (1 - lockVal) * 0.24;

    const tetherCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.88, 0.06, 0.0),
      new THREE.Vector3(0.88, 0.22, 0.0),
      entryPt,
      midChord,
      tipPt,
    ]);
    tetherMesh.geometry.dispose();
    tetherMesh.geometry = new THREE.TubeGeometry(tetherCurve, 32, 0.015, 8, false);
  };
  updateDynamicCatheter(currentLock);

  // --- 4. Skin Entry Stabilization Disc & Securing Stitch ---
  const discMat = new THREE.MeshPhysicalMaterial({ color: '#f8fafc', roughness: 0.3, clearcoat: 0.4 });
  const skinDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.05, 24), discMat);
  skinDisc.position.set(0.94, 0.22, 0.0);
  skinDisc.rotation.z = Math.PI / 2;
  root.add(skinDisc);

  // --- 5. Hub Locking Latch, 3-Way Stopcock & Gravity Drainage Bag Line ---
  const hubGroup = new THREE.Group();
  hubGroup.position.set(2.15, 0.0, 0.0);

  // Main catheter hub collar
  const hubBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.085, 0.42, 20),
    new THREE.MeshPhysicalMaterial({ color: '#0f766e', roughness: 0.25, clearcoat: 0.7 })
  );
  hubBody.rotation.z = Math.PI / 2;
  hubBody.position.set(-0.22, 0, 0);
  hubGroup.add(hubBody);

  // Flip-lock string latch on top of hub (flips up when unlocked!)
  const lockLever = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.07, 0.12),
    new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.35 })
  );
  lockLever.position.set(-0.22, 0.13, 0);
  hubGroup.add(lockLever);

  // 3-Way Stopcock translucent T-manifold
  const stopcockBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 0.42, 18),
    new THREE.MeshPhysicalMaterial({ color: '#e2e8f0', transparent: true, opacity: 0.75, roughness: 0.12 })
  );
  stopcockBody.rotation.z = Math.PI / 2;
  stopcockBody.position.set(0.14, 0, 0);
  hubGroup.add(stopcockBody);

  // Side flush port pointing UP (+Y) with white luer cap
  const sidePort = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.075, 0.24, 16),
    new THREE.MeshPhysicalMaterial({ color: '#e2e8f0', transparent: true, opacity: 0.78, roughness: 0.14 })
  );
  sidePort.position.set(0.14, 0.18, 0);
  hubGroup.add(sidePort);

  const flushCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.078, 0.1, 16),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 })
  );
  flushCap.position.set(0.14, 0.32, 0);
  hubGroup.add(flushCap);

  // Rotating Blue 3-Way Tap Valve (the distinct RED-tipped arm indicates OFF!)
  const tapHandleGroup = new THREE.Group();
  tapHandleGroup.position.set(0.14, 0.0, 0.12);
  const tapMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.25 });
  const offTipMat = new THREE.MeshStandardMaterial({ color: '#e11d48', roughness: 0.3 });

  const tapCore = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.08, 16), tapMat);
  tapCore.rotation.x = Math.PI / 2;
  tapHandleGroup.add(tapCore);

  // Straight flow indicator crossbar (left/right)
  const tapBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.055, 0.05), tapMat);
  tapHandleGroup.add(tapBar);

  // OFF indicator arm pointing upward (+Y) when draining straight through!
  const offArm = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.19, 0.055), offTipMat);
  offArm.position.set(0, 0.11, 0);
  tapHandleGroup.add(offArm);

  hubGroup.add(tapHandleGroup);
  root.add(hubGroup);

  // Downstream drainage tube curving down toward gravity bag
  const bagLineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.5, 0.0, 0.0),
    new THREE.Vector3(2.92, -0.18, 0.04),
    new THREE.Vector3(3.12, -0.78, 0.05),
    new THREE.Vector3(3.15, -1.48, 0.05),
  ]);
  const bagLine = new THREE.Mesh(
    new THREE.TubeGeometry(bagLineCurve, 28, 0.048, 12, false),
    new THREE.MeshPhysicalMaterial({
      color: '#e0f2fe',
      transparent: true,
      opacity: 0.65,
      roughness: 0.14,
      clearcoat: 0.9,
    })
  );
  root.add(bagLine);

  // Drainage collection bag below cavity level
  const bagMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.74, 0.72, 0.18),
    new THREE.MeshPhysicalMaterial({
      color: '#f8fafc',
      transparent: true,
      opacity: 0.32,
      roughness: 0.15,
      depthWrite: false,
    })
  );
  bagMesh.position.set(3.15, -1.86, 0.05);
  root.add(bagMesh);

  const bagFluid = new THREE.Mesh(
    new THREE.BoxGeometry(0.66, 0.34, 0.13),
    new THREE.MeshPhysicalMaterial({ color: '#f59e0b', transparent: true, opacity: 0.74, roughness: 0.15 })
  );
  bagFluid.position.set(3.15, -2.02, 0.05);
  root.add(bagFluid);

  // --- 6. Animated Draining Fluid Droplets (from cavity -> eyelets -> shaft -> 3-way tap -> bag) ---
  const drainParticles: THREE.Mesh[] = [];
  const dropMat = new THREE.MeshBasicMaterial({ color: '#fbbf24' });
  for (let i = 0; i < 14; i++) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), dropMat);
    root.add(d);
    drainParticles.push(d);
  }

  let tapAngle = 0;

  const update = (elapsed: number, dt: number, sim: SimState) => {
    // Cutaway slider controls tissue wall & cavity capsule translucency
    const wallAlpha = THREE.MathUtils.lerp(0.95, 0.22, sim.cutaway);
    skinMat.opacity = wallAlpha;
    fatMat.opacity = wallAlpha * 0.9;
    muscleMat.opacity = wallAlpha * 0.95;
    cavityShellMat.opacity = THREE.MathUtils.lerp(0.55, 0.16, sim.cutaway);

    // Smoothly morph pigtail loop between locked (1) and unlocked/straightened (0)!
    const targetLock = sim.pigtailLocked ? 1.0 : 0.0;
    if (Math.abs(currentLock - targetLock) > 0.002) {
      currentLock = THREE.MathUtils.lerp(currentLock, targetLock, Math.min(1, dt * 6.5));
      if (Math.abs(currentLock - targetLock) <= 0.003) currentLock = targetLock;
      updateDynamicCatheter(currentLock);
    }

    // Flip locking lever visually on hub
    lockLever.rotation.z = THREE.MathUtils.lerp(0.85, 0.0, currentLock);
    lockLever.position.y = THREE.MathUtils.lerp(0.18, 0.13, currentLock);

    // Rotate 3-way stopcock valve: 0 rad = OFF points UP to flush port (draining open);
    // -PI/2 rad = OFF points LEFT toward patient (closed!)
    const targetTapAngle = sim.pigtailTapOpen ? 0 : Math.PI / 2;
    tapAngle = THREE.MathUtils.lerp(tapAngle, targetTapAngle, Math.min(1, dt * 8));
    tapHandleGroup.rotation.z = tapAngle;

    // Animate fluid drainage droplets when 3-way tap is open
    const isDraining = sim.pigtailTapOpen;
    drainParticles.forEach((p, idx) => {
      p.visible = isDraining;
      if (isDraining) {
        const u = (elapsed * 0.34 + idx / drainParticles.length) % 1;
        if (u < 0.72) {
          // Travel backwards along catheter curve from inner loop (t=0.82) -> hub (t=0.0)
          const curveT = THREE.MathUtils.lerp(0.82, 0.0, u / 0.72);
          p.position.copy(currentCurve.getPoint(curveT));
        } else {
          // Continue down bag drainage tubing
          const bagT = (u - 0.72) / 0.28;
          p.position.copy(bagLineCurve.getPoint(bagT));
        }
        p.scale.setScalar(0.75 + Math.sin(u * Math.PI) * 0.35);
      }
    });

    // Subtle fluid shimmer pulse in cavity
    fluidSurface.position.y = 0.54 + Math.sin(elapsed * 1.4) * 0.02;
  };

  return {
    root,
    update,
    dispose: () => disposeObjectTree(root),
  };
}
