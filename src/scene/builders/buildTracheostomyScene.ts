import * as THREE from 'three';
import { SimState } from '../../types';
import {
  BuiltAnatomyScene,
  createOrganicBumpTexture,
  disposeObjectTree,
} from '../materials';

/**
 * Builds the 3D Tracheostomy & Anterior Neck Airway anatomical scene.
 * Features thyroid cartilage (with vocal cords inside), complete cricoid ring,
 * 12 C-shaped tracheal rings descending to the carina & mainstem bronchi, posterior esophagus,
 * curved outer cannula with neck flange & ties, animated removable inner cannula,
 * inflatable cuff + external blue pilot balloon, and dynamic airflow visualization.
 */
export function buildTracheostomyScene(): BuiltAnatomyScene {
  const root = new THREE.Group();

  const cartilageBump = createOrganicBumpTexture('bone');
  const mucosaBump = createOrganicBumpTexture('mucosa');

  const cartilageMat = new THREE.MeshPhysicalMaterial({
    color: '#d9e5f0',
    roughness: 0.34,
    metalness: 0.02,
    bumpMap: cartilageBump,
    bumpScale: 0.012,
    clearcoat: 0.42,
    clearcoatRoughness: 0.25,
  });

  const anteriorCartilageMat = cartilageMat.clone();
  anteriorCartilageMat.transparent = true;
  anteriorCartilageMat.opacity = 1.0;

  const mucosaMat = new THREE.MeshPhysicalMaterial({
    color: '#df7d85',
    roughness: 0.36,
    bumpMap: mucosaBump,
    bumpScale: 0.02,
    clearcoat: 0.48,
    side: THREE.DoubleSide,
  });

  const anteriorMucosaMat = mucosaMat.clone();
  anteriorMucosaMat.transparent = true;
  anteriorMucosaMat.opacity = 0.92;

  const esophMat = new THREE.MeshPhysicalMaterial({
    color: '#c96f6b',
    roughness: 0.42,
    bumpMap: mucosaBump,
    bumpScale: 0.024,
    clearcoat: 0.32,
  });

  const neckSkinMat = new THREE.MeshPhysicalMaterial({
    color: '#e5b8a4',
    transparent: true,
    opacity: 0.28,
    roughness: 0.58,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // --- 1. Anterior Neck Soft Tissue Reference Silhouette ---
  const neckShell = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.32, 3.7, 32, 1, true, -Math.PI * 0.35, Math.PI * 0.7),
    neckSkinMat
  );
  neckShell.position.set(0, 0.35, -0.05);
  neckShell.rotation.y = Math.PI * 0.5;
  root.add(neckShell);

  // --- 2. Hyoid Bone, Thyroid Cartilage (Larynx), Vocal Cords & Cricoid Ring ---
  const larynxGroup = new THREE.Group();

  // Hyoid horseshoe bone
  const hyoidPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 16; i++) {
    const a = -Math.PI * 0.15 + (i / 16) * Math.PI * 1.3;
    hyoidPts.push(new THREE.Vector3(Math.cos(a) * 0.62, 2.38, Math.sin(a) * 0.55));
  }
  const hyoid = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hyoidPts), 28, 0.065, 10, false),
    cartilageMat
  );
  larynxGroup.add(hyoid);

  // Thyroid cartilage shield (two angled laminae meeting at Adam's apple prominence anteriorly)
  const thyroidLeft = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.66, 0.11), anteriorCartilageMat);
  thyroidLeft.position.set(-0.28, 1.85, 0.42);
  thyroidLeft.rotation.y = 0.58;
  larynxGroup.add(thyroidLeft);

  const thyroidRight = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.66, 0.11), anteriorCartilageMat);
  thyroidRight.position.set(0.28, 1.85, 0.42);
  thyroidRight.rotation.y = -0.58;
  larynxGroup.add(thyroidRight);

  // Vocal cords inside thyroid cartilage (glow subtly when exhaled air passes in deflated cuff mode!)
  const vocalCordMat = new THREE.MeshPhysicalMaterial({
    color: '#fff1f2',
    emissive: '#38bdf8',
    emissiveIntensity: 0.0,
    roughness: 0.25,
    clearcoat: 0.5,
  });
  const vcLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.46), vocalCordMat);
  vcLeft.position.set(-0.1, 1.82, 0.12);
  vcLeft.rotation.y = 0.24;
  const vcRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.46), vocalCordMat);
  vcRight.position.set(0.1, 1.82, 0.12);
  vcRight.rotation.y = -0.24;
  larynxGroup.add(vcLeft, vcRight);

  // Cricothyroid membrane (subtle pale band)
  const ctm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.5, 0.18, 24, 1, true),
    new THREE.MeshStandardMaterial({ color: '#f1d3cb', roughness: 0.5, transparent: true, opacity: 0.65 })
  );
  ctm.position.set(0, 1.44, 0.04);
  larynxGroup.add(ctm);

  // Complete Cricoid Cartilage Ring (360° solid signet ring)
  const cricoid = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.095, 14, 32), cartilageMat);
  cricoid.position.set(0, 1.24, 0.02);
  cricoid.rotation.x = Math.PI / 2;
  larynxGroup.add(cricoid);

  root.add(larynxGroup);

  // --- 3. Trachea Mucosa Tube, 12 C-Shaped Cartilage Rings & Carina Bifurcation ---
  // Posterior tracheal mucosa half-cylinder (always solid for interior contrast)
  const tracheaBack = new THREE.Mesh(
    new THREE.CylinderGeometry(0.49, 0.49, 2.75, 28, 1, true, Math.PI * 0.5, Math.PI),
    mucosaMat
  );
  tracheaBack.position.set(0, -0.22, 0);
  root.add(tracheaBack);

  // Anterior tracheal mucosa half-cylinder (fades smoothly with cutaway slider!)
  const tracheaFront = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 2.75, 28, 1, true, -Math.PI * 0.5, Math.PI),
    anteriorMucosaMat
  );
  tracheaFront.position.set(0, -0.22, 0);
  root.add(tracheaFront);

  // 12 C-shaped hyaline cartilage rings (open posteriorly at trachealis; stoma window at rings 2-4!)
  for (let i = 0; i < 12; i++) {
    const y = 0.96 - i * 0.22;
    const isStomaRing = i >= 1 && i <= 3;

    // Back-lateral arms of the C-ring (always visible)
    const ringPtsLeft: THREE.Vector3[] = [];
    const ringPtsRight: THREE.Vector3[] = [];
    const frontArcPts: THREE.Vector3[] = [];

    for (let s = 0; s <= 16; s++) {
      const a = -Math.PI * 0.28 + (s / 16) * Math.PI * 1.56; // wraps around front (+z) from right-back to left-back
      const pt = new THREE.Vector3(Math.cos(a) * 0.52, y, Math.sin(a) * 0.52);
      if (a > Math.PI * 0.3 && a < Math.PI * 0.7) {
        frontArcPts.push(pt);
      } else if (a <= Math.PI * 0.3) {
        ringPtsRight.push(pt);
      } else {
        ringPtsLeft.push(pt);
      }
    }

    if (ringPtsRight.length >= 2) {
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ringPtsRight), 12, 0.052, 8, false),
          cartilageMat
        )
      );
    }
    if (ringPtsLeft.length >= 2) {
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ringPtsLeft), 12, 0.052, 8, false),
          cartilageMat
        )
      );
    }
    // Skip central front arc at stoma opening (rings 2-4) so the tracheostomy tube passes cleanly through!
    if (!isStomaRing && frontArcPts.length >= 2) {
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(frontArcPts), 12, 0.052, 8, false),
          anteriorCartilageMat
        )
      );
    }
  }

  // Carina & Right/Left Mainstem Bronchi
  const rightBronchusCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.08, -1.55, 0),
    new THREE.Vector3(0.45, -1.92, -0.02),
    new THREE.Vector3(0.85, -2.28, -0.05),
  ]);
  const leftBronchusCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.08, -1.55, 0),
    new THREE.Vector3(-0.52, -1.85, -0.02),
    new THREE.Vector3(-1.02, -2.14, -0.05),
  ]);
  root.add(new THREE.Mesh(new THREE.TubeGeometry(rightBronchusCurve, 20, 0.32, 16, false), mucosaMat));
  root.add(new THREE.Mesh(new THREE.TubeGeometry(leftBronchusCurve, 20, 0.28, 16, false), mucosaMat));

  // --- 4. Posterior Esophagus (directly behind trachealis muscle!) ---
  const esophCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.25, -0.76),
    new THREE.Vector3(0, 0.5, -0.78),
    new THREE.Vector3(-0.05, -0.8, -0.78),
    new THREE.Vector3(-0.1, -2.15, -0.76),
  ]);
  const esophagus = new THREE.Mesh(new THREE.TubeGeometry(esophCurve, 32, 0.28, 16, false), esophMat);
  esophagus.scale.set(1.18, 1, 0.72); // Naturally collapsed anteroposteriorly
  root.add(esophagus);

  // --- 5. Tracheostomy Outer Cannula, Neck Flange & Ties ---
  const cannulaCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.52, 1.48), // External 15mm hub end
    new THREE.Vector3(0, 0.50, 0.92), // Neck flange / stoma plane
    new THREE.Vector3(0, 0.36, 0.32), // Smooth 90° tracheal bend
    new THREE.Vector3(0, -0.08, 0.04), // Coaxial upper tracheal shaft
    new THREE.Vector3(0, -0.92, 0.0), // Distal bevelled tip above carina
  ]);

  const outerCannulaMat = new THREE.MeshPhysicalMaterial({
    color: '#e2f1f8',
    transparent: true,
    opacity: 0.78,
    roughness: 0.14,
    clearcoat: 1.0,
  });

  const outerCannula = new THREE.Mesh(new THREE.TubeGeometry(cannulaCurve, 48, 0.22, 20, false), outerCannulaMat);
  root.add(outerCannula);

  // Butterfly Neck Flange at stoma plane
  const flangeMat = new THREE.MeshPhysicalMaterial({
    color: '#f8fafc',
    roughness: 0.26,
    clearcoat: 0.5,
  });
  const flangeCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.1, 24), flangeMat);
  flangeCenter.position.set(0, 0.51, 1.08);
  flangeCenter.rotation.x = Math.PI / 2;
  root.add(flangeCenter);

  [-1, 1].forEach((side) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.07), flangeMat);
    wing.position.set(side * 0.56, 0.51, 1.02);
    wing.rotation.y = side * -0.26;
    root.add(wing);

    // Soft foam/velcro neck tie strap wrapping around neck
    const tieCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.88, 0.51, 0.92),
      new THREE.Vector3(side * 1.18, 0.48, 0.35),
      new THREE.Vector3(side * 1.12, 0.45, -0.45),
      new THREE.Vector3(side * 0.42, 0.44, -1.08),
    ]);
    const tie = new THREE.Mesh(
      new THREE.TubeGeometry(tieCurve, 18, 0.048, 8, false),
      new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.75 })
    );
    root.add(tie);
  });

  // --- 6. Removable Inner Cannula (animates smoothly out along cannula arc!) ---
  const innerCannulaGroup = new THREE.Group();
  const innerCannulaMat = new THREE.MeshPhysicalMaterial({
    color: '#14b8a6',
    emissive: '#0f766e',
    emissiveIntensity: 0.18,
    transparent: true,
    opacity: 0.85,
    roughness: 0.18,
    clearcoat: 0.9,
  });

  const innerMesh = new THREE.Mesh(new THREE.TubeGeometry(cannulaCurve, 44, 0.165, 16, false), innerCannulaMat);
  innerCannulaGroup.add(innerMesh);

  // 15 mm ISO connector hub + snap-lock wings at proximal end of inner cannula
  const isoHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.21, 0.3, 24),
    new THREE.MeshPhysicalMaterial({ color: '#0f766e', roughness: 0.25, clearcoat: 0.6 })
  );
  isoHub.position.set(0, 0.52, 1.56);
  isoHub.rotation.x = Math.PI / 2;
  innerCannulaGroup.add(isoHub);

  const lockTab = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.12, 0.07),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 })
  );
  lockTab.position.set(0, 0.52, 1.44);
  innerCannulaGroup.add(lockTab);

  root.add(innerCannulaGroup);

  // --- 7. Inflatable Tracheal Cuff & External Blue Pilot Balloon ---
  const cuffMat = new THREE.MeshPhysicalMaterial({
    color: '#bae6fd',
    emissive: '#0284c7',
    emissiveIntensity: 0.14,
    transparent: true,
    opacity: 0.62,
    roughness: 0.12,
    clearcoat: 1.0,
  });

  // Smooth toroidal balloon cuff around distal outer cannula
  const cuffMesh = new THREE.Mesh(new THREE.SphereGeometry(0.45, 28, 20), cuffMat);
  cuffMesh.position.set(0, -0.58, 0.01);
  cuffMesh.scale.set(1.06, 0.72, 1.06);
  root.add(cuffMesh);

  // Pilot balloon thin inflation tubing exiting flange -> dangling to viewer's right
  const pilotLineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.22, -0.35, 0.16),
    new THREE.Vector3(0.28, 0.38, 0.96),
    new THREE.Vector3(0.82, 0.36, 1.24),
    new THREE.Vector3(1.22, 0.06, 1.32),
    new THREE.Vector3(1.32, -0.38, 1.26),
  ]);
  const pilotLine = new THREE.Mesh(
    new THREE.TubeGeometry(pilotLineCurve, 28, 0.018, 8, false),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.3 })
  );
  root.add(pilotLine);

  const pilotBalloon = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.095, 0.22, 10, 16),
    new THREE.MeshPhysicalMaterial({
      color: '#0ea5e9',
      roughness: 0.2,
      clearcoat: 0.8,
      transparent: true,
      opacity: 0.88,
    })
  );
  pilotBalloon.position.set(1.34, -0.56, 1.24);
  pilotBalloon.rotation.z = 0.12;
  root.add(pilotBalloon);

  // One-way valve cap on pilot balloon
  const pilotValve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 })
  );
  pilotValve.position.set(1.36, -0.78, 1.24);
  root.add(pilotValve);

  // --- 8. Animated Airflow Particles (Tube Circuit vs Upper Airway Speech Bypass!) ---
  const tubeAirParticles: THREE.Mesh[] = [];
  const upperAirParticles: THREE.Mesh[] = [];

  const airInMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
  const airSpeechMat = new THREE.MeshBasicMaterial({ color: '#34d399' });

  const tubeAirCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.52, 2.05),
    new THREE.Vector3(0, 0.50, 0.92),
    new THREE.Vector3(0, 0.34, 0.28),
    new THREE.Vector3(0, -0.15, 0.03),
    new THREE.Vector3(0, -1.42, 0.0),
    new THREE.Vector3(0.45, -1.9, -0.02),
  ]);

  const speechBypassCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.24, -1.35, 0.02),
    new THREE.Vector3(0.36, -0.55, 0.05), // Passes around deflated cuff!
    new THREE.Vector3(0.32, 0.42, -0.18),
    new THREE.Vector3(0.14, 1.25, 0.02),
    new THREE.Vector3(0.0, 1.85, 0.12), // Passes through vocal cords!
    new THREE.Vector3(0.0, 2.45, 0.12),
  ]);

  for (let i = 0; i < 12; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), airInMat);
    root.add(p);
    tubeAirParticles.push(p);
  }
  for (let i = 0; i < 10; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), airSpeechMat);
    root.add(p);
    upperAirParticles.push(p);
  }

  // Smooth animation state
  let cuffLerp = 1;
  let innerOutLerp = 0;

  const update = (elapsed: number, dt: number, sim: SimState) => {
    cuffLerp = THREE.MathUtils.lerp(cuffLerp, sim.trachCuffInflated ? 1 : 0, Math.min(1, dt * 6));
    innerOutLerp = THREE.MathUtils.lerp(innerOutLerp, sim.trachInnerCannulaOut ? 1 : 0, Math.min(1, dt * 5.5));

    // Cutaway controls neck skin & anterior tracheal/thyroid wall translucency
    neckSkinMat.opacity = THREE.MathUtils.lerp(0.55, 0.04, sim.cutaway);
    neckSkinMat.visible = sim.cutaway < 0.94;
    anteriorMucosaMat.opacity = THREE.MathUtils.lerp(0.95, 0.14, sim.cutaway);
    anteriorCartilageMat.opacity = THREE.MathUtils.lerp(1.0, 0.24, sim.cutaway);

    // Cuff inflation / deflation + pilot balloon fullness
    const cuffRadial = THREE.MathUtils.lerp(0.54, 1.07, cuffLerp);
    cuffMesh.scale.set(cuffRadial, THREE.MathUtils.lerp(0.62, 0.72, cuffLerp), cuffRadial);
    cuffMat.opacity = THREE.MathUtils.lerp(0.32, 0.66, cuffLerp);
    pilotBalloon.scale.set(
      THREE.MathUtils.lerp(0.58, 1.08, cuffLerp),
      1.0,
      THREE.MathUtils.lerp(0.52, 1.08, cuffLerp)
    );

    // Removable inner cannula slides cleanly out along curved arc
    innerCannulaGroup.position.set(0, innerOutLerp * 0.28, innerOutLerp * 0.95);
    innerCannulaGroup.rotation.x = -innerOutLerp * 0.42;

    // Airflow animation
    const showAir = sim.trachAirflow && innerOutLerp < 0.35;
    const breathDir = Math.sin(elapsed * 1.9); // >0 insp, <0 exp

    tubeAirParticles.forEach((p, idx) => {
      p.visible = showAir;
      if (showAir) {
        const flowSpeed = 0.38;
        const rawT = (elapsed * flowSpeed + idx / tubeAirParticles.length) % 1;
        const t = breathDir >= 0 ? rawT : 1 - rawT;
        p.position.copy(tubeAirCurve.getPoint(t));
        p.scale.setScalar(0.65 + Math.sin(t * Math.PI) * 0.55);
      }
    });

    // When cuff is DEFLATED, exhaled airflow bypasses upward through vocal cords!
    const showSpeechAir = showAir && cuffLerp < 0.35;
    vocalCordMat.emissiveIntensity = showSpeechAir ? 0.55 + Math.sin(elapsed * 14) * 0.28 : 0.0;
    upperAirParticles.forEach((p, idx) => {
      p.visible = showSpeechAir;
      if (showSpeechAir) {
        const t = (elapsed * 0.45 + idx / upperAirParticles.length) % 1;
        p.position.copy(speechBypassCurve.getPoint(t));
        // Mirror half the particles to left side of trachea for balanced bilateral cuff bypass
        if (idx % 2 === 1) p.position.x *= -1;
        p.scale.setScalar(0.65 + Math.sin(t * Math.PI) * 0.55);
      }
    });
  };

  return {
    root,
    update,
    dispose: () => disposeObjectTree(root),
  };
}
