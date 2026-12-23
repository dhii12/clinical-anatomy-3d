import * as THREE from 'three';
import { SimState } from '../../types';
import {
  BuiltAnatomyScene,
  createCatheterStripeTexture,
  createOrganicBumpTexture,
  disposeObjectTree,
} from '../materials';

/**
 * Builds the 3D Nasogastric (NG) Tube & Upper GI Tract anatomical scene.
 * Shows sagittal translucent head/nasal cavity (inferior meatus), nasopharynx, epiglottis,
 * anterior trachea (danger fork!) vs posterior esophagus, muscular diaphragm dome,
 * J-shaped stomach with amber gastric acid pool, pH <= 5.5 verification visual,
 * and dynamic switching between Fine-Bore Feeding vs Wide-Bore Dual-Lumen Salem Sump.
 */
export function buildNgTubeScene(): BuiltAnatomyScene {
  const root = new THREE.Group();

  const mucosaBump = createOrganicBumpTexture('mucosa');
  const muscleBump = createOrganicBumpTexture('muscle');
  const ngTex = createCatheterStripeTexture('#fef9c3', '#7c3aed', '#1e293b');
  ngTex.repeat.set(9, 1);

  const headShellMat = new THREE.MeshPhysicalMaterial({
    color: '#cbd5e1',
    transparent: true,
    opacity: 0.24,
    roughness: 0.45,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const mucosaMat = new THREE.MeshPhysicalMaterial({
    color: '#d9787b',
    roughness: 0.36,
    bumpMap: mucosaBump,
    bumpScale: 0.02,
    clearcoat: 0.45,
  });

  const stomachOuterMat = new THREE.MeshPhysicalMaterial({
    color: '#d67477',
    transparent: true,
    opacity: 0.62,
    roughness: 0.34,
    bumpMap: mucosaBump,
    bumpScale: 0.025,
    clearcoat: 0.48,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const tracheaMat = new THREE.MeshPhysicalMaterial({
    color: '#cbd5e1',
    transparent: true,
    opacity: 0.68,
    roughness: 0.35,
    clearcoat: 0.3,
  });

  const diaphragmMat = new THREE.MeshPhysicalMaterial({
    color: '#b45353',
    transparent: true,
    opacity: 0.55,
    roughness: 0.5,
    bumpMap: muscleBump,
    bumpScale: 0.02,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // --- 1. Translucent Sagittal Head, Cranial Base & Nasal Cavity Orientation ---
  const headGroup = new THREE.Group();

  // Cranium dome
  const cranium = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, 28, 22, 0, Math.PI * 1.45),
    headShellMat
  );
  cranium.position.set(-0.22, 2.82, -0.18);
  cranium.rotation.y = -Math.PI * 0.2;
  cranium.scale.set(0.88, 0.92, 1.05);
  headGroup.add(cranium);

  // Nasal bridge & external nose silhouette
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.55, 16), headShellMat);
  nose.position.set(0.25, 2.48, 0.78);
  nose.rotation.x = Math.PI * 0.42;
  nose.rotation.z = -0.25;
  headGroup.add(nose);

  // Cribriform plate caution plate (roof of nasal cavity — NEVER aim upward here!)
  const cribPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.05, 0.48),
    new THREE.MeshBasicMaterial({ color: '#f43f5e', transparent: true, opacity: 0.48 })
  );
  cribPlate.position.set(0.15, 2.74, 0.45);
  headGroup.add(cribPlate);

  // Hard & soft palate separating nasal floor from oral cavity
  const palateCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.42, 2.22, 0.68),
    new THREE.Vector3(0.18, 2.18, 0.35),
    new THREE.Vector3(0.02, 2.02, 0.05),
  ]);
  const palate = new THREE.Mesh(
    new THREE.TubeGeometry(palateCurve, 18, 0.065, 10, false),
    mucosaMat
  );
  headGroup.add(palate);

  // Tongue mass in oral cavity
  const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 14), mucosaMat);
  tongue.position.set(0.16, 1.88, 0.42);
  tongue.scale.set(0.75, 0.52, 1.15);
  headGroup.add(tongue);

  root.add(headGroup);

  // --- 2. Pharynx, Leaf-Shaped Epiglottis, Anterior Trachea & Posterior Esophagus ---
  // Posterior pharyngeal wall
  const pharynx = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.23, 1.15, 20, 1, true, Math.PI * 0.3, Math.PI * 1.4),
    mucosaMat
  );
  pharynx.position.set(0, 1.72, -0.08);
  root.add(pharynx);

  // Leaf-shaped Epiglottis overhanging the anterior glottis
  const epiglottis = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 16, 12),
    new THREE.MeshPhysicalMaterial({ color: '#f4a29e', roughness: 0.32, clearcoat: 0.4 })
  );
  epiglottis.position.set(0.02, 1.44, 0.24);
  epiglottis.scale.set(0.78, 1.25, 0.26);
  epiglottis.rotation.x = -0.58;
  root.add(epiglottis);

  // Anterior Trachea (clearly positioned ANTERIOR to esophagus to show misplacement hazard!)
  const tracheaCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 1.32, 0.32),
    new THREE.Vector3(0.0, 0.45, 0.36),
    new THREE.Vector3(0.0, -0.35, 0.32),
  ]);
  const tracheaTube = new THREE.Mesh(new THREE.TubeGeometry(tracheaCurve, 24, 0.19, 14, false), tracheaMat);
  root.add(tracheaTube);

  // Cartilage rings on anterior trachea
  for (let i = 0; i < 8; i++) {
    const y = 1.18 - i * 0.19;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.2, 0.024, 8, 20),
      new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.35 })
    );
    ring.position.set(0, y, 0.34);
    ring.rotation.x = Math.PI / 2;
    root.add(ring);
  }

  // Bronchial fork at carina + subtle danger halo when pH check overlay is on
  const bronchusR = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.12, 0.72, 14),
    tracheaMat
  );
  bronchusR.position.set(-0.26, -0.62, 0.3);
  bronchusR.rotation.z = -0.65;
  const bronchusL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.12, 0.72, 14),
    tracheaMat
  );
  bronchusL.position.set(0.28, -0.62, 0.3);
  bronchusL.rotation.z = 0.75;
  root.add(bronchusR, bronchusL);

  const airwayDangerHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.26, 0.032, 10, 28),
    new THREE.MeshBasicMaterial({ color: '#f43f5e', transparent: true, opacity: 0.75 })
  );
  airwayDangerHalo.position.set(0.0, 1.25, 0.33);
  airwayDangerHalo.rotation.x = Math.PI / 2;
  root.add(airwayDangerHalo);

  // Posterior Esophagus descending behind trachea through diaphragm into stomach
  const esophCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 1.52, -0.18),
    new THREE.Vector3(0.0, 0.65, -0.25),
    new THREE.Vector3(0.0, -0.15, -0.24),
    new THREE.Vector3(0.08, -0.82, -0.12), // Esophageal hiatus at T10 diaphragm
    new THREE.Vector3(0.24, -1.16, 0.06), // Lower Esophageal Sphincter (cardia)
  ]);
  const esophMatTranslucent = mucosaMat.clone();
  esophMatTranslucent.transparent = true;
  esophMatTranslucent.opacity = 0.62;
  esophMatTranslucent.depthWrite = false;
  const esophagus = new THREE.Mesh(new THREE.TubeGeometry(esophCurve, 40, 0.165, 16, false), esophMatTranslucent);
  root.add(esophagus);

  // --- 3. Muscular Diaphragm Dome (landmark separating thorax from abdomen!) ---
  const diaphragm = new THREE.Mesh(
    new THREE.SphereGeometry(1.55, 32, 14, 0, Math.PI * 2, 0, Math.PI * 0.28),
    diaphragmMat
  );
  diaphragm.position.set(0.1, -2.18, 0.0);
  diaphragm.scale.set(1.05, 0.92, 0.65);
  root.add(diaphragm);

  // --- 4. Sculpted J-Shaped Stomach & Gastric Acid Pool ---
  const stomachGroup = new THREE.Group();

  // Organic J-shaped stomach built from smoothly blended overlapping anatomical chambers
  const fundus = new THREE.Mesh(new THREE.SphereGeometry(0.54, 24, 20), stomachOuterMat);
  fundus.position.set(0.62, -1.25, 0.12);
  fundus.scale.set(1.05, 0.95, 0.82);

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 26, 22), stomachOuterMat);
  body.position.set(0.45, -1.66, 0.16);
  body.scale.set(1.15, 0.98, 0.8);

  const antrumCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.42, -1.78, 0.16),
    new THREE.Vector3(0.08, -2.02, 0.18),
    new THREE.Vector3(-0.42, -1.96, 0.14),
    new THREE.Vector3(-0.78, -1.72, 0.05), // Pylorus -> duodenum
  ]);
  const antrum = new THREE.Mesh(new THREE.TubeGeometry(antrumCurve, 24, 0.34, 16, false), stomachOuterMat);

  stomachGroup.add(fundus, body, antrum);

  // Gastric Acid Pool sitting at dependent floor of stomach (pH 1-5.5!)
  const acidPoolMat = new THREE.MeshPhysicalMaterial({
    color: '#84cc16',
    emissive: '#4d7c0f',
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.62,
    roughness: 0.12,
    clearcoat: 0.9,
  });
  const acidPool = new THREE.Mesh(new THREE.SphereGeometry(0.46, 22, 16), acidPoolMat);
  acidPool.position.set(0.35, -1.86, 0.16);
  acidPool.scale.set(1.32, 0.56, 0.85);
  stomachGroup.add(acidPool);

  // pH <= 5.5 Safe Zone Verification Ring
  const phSafeRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.44, 0.025, 10, 32),
    new THREE.MeshBasicMaterial({ color: '#22c55e', transparent: true, opacity: 0.85 })
  );
  phSafeRing.position.set(0.36, -1.75, 0.22);
  phSafeRing.rotation.x = Math.PI * 0.42;
  stomachGroup.add(phSafeRing);

  root.add(stomachGroup);

  // --- 5. Nasogastric Tube (Fine-Bore Feeding vs Wide-Bore Salem Sump) ---
  const ngCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.38, 2.22, 1.25), // External ENFit / suction hub
    new THREE.Vector3(0.76, 2.34, 0.96), // Secured cleanly at naris
    new THREE.Vector3(0.46, 2.34, 0.72), // Straight horizontally along nasal floor (inferior meatus!)
    new THREE.Vector3(0.08, 2.28, 0.22), // Posterior nasal cavity
    new THREE.Vector3(-0.02, 1.98, -0.14), // Rounding posterior nasopharynx
    new THREE.Vector3(0.0, 1.46, -0.18), // Passing BEHIND epiglottis & anterior trachea
    new THREE.Vector3(0.0, 0.55, -0.24), // Mid-esophagus
    new THREE.Vector3(0.06, -0.62, -0.16), // Distal esophagus crossing diaphragm
    new THREE.Vector3(0.24, -1.18, 0.06), // Crossing Lower Esophageal Sphincter
    new THREE.Vector3(0.46, -1.58, 0.16), // Gastric body
    new THREE.Vector3(0.26, -1.86, 0.18), // Dependent tip immersed in gastric pool
  ]);

  const ngFineMat = new THREE.MeshPhysicalMaterial({
    map: ngTex,
    color: '#fef08a',
    roughness: 0.18,
    clearcoat: 0.9,
  });

  const ngSumpMat = new THREE.MeshPhysicalMaterial({
    map: ngTex,
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.86,
    roughness: 0.14,
    clearcoat: 1.0,
  });

  const fineBoreTube = new THREE.Mesh(new THREE.TubeGeometry(ngCurve, 96, 0.036, 12, false), ngFineMat);
  const wideBoreTube = new THREE.Mesh(new THREE.TubeGeometry(ngCurve, 96, 0.062, 14, false), ngSumpMat);
  wideBoreTube.visible = false;
  root.add(fineBoreTube, wideBoreTube);

  // Purple ENFit Connector (enteral-only safety color!)
  const enfitHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.055, 0.24, 16),
    new THREE.MeshPhysicalMaterial({ color: '#7c3aed', roughness: 0.25, clearcoat: 0.7 })
  );
  enfitHub.position.set(1.48, 2.20, 1.30);
  enfitHub.rotation.z = Math.PI * 0.45;
  enfitHub.rotation.y = -0.35;
  root.add(enfitHub);

  // Salem Sump Blue Air-Vent Pigtail (visible ONLY in Decompression mode!)
  const sumpVentGroup = new THREE.Group();
  const sumpVentCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.16, 2.26, 1.15),
    new THREE.Vector3(1.22, 2.55, 1.34),
    new THREE.Vector3(1.38, 2.78, 1.46),
  ]);
  const sumpVentTube = new THREE.Mesh(
    new THREE.TubeGeometry(sumpVentCurve, 20, 0.034, 10, false),
    new THREE.MeshPhysicalMaterial({ color: '#2563eb', roughness: 0.2, clearcoat: 0.8 })
  );
  const sumpVentCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.042, 0.14, 14),
    new THREE.MeshStandardMaterial({ color: '#3b82f6', roughness: 0.3 })
  );
  sumpVentCap.position.set(1.41, 2.84, 1.48);
  sumpVentCap.rotation.z = -0.5;
  sumpVentGroup.add(sumpVentTube, sumpVentCap);
  sumpVentGroup.visible = false;
  root.add(sumpVentGroup);

  // Nasal securement bridge tape
  const noseTape = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.08, 0.22),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.7 })
  );
  noseTape.position.set(0.58, 2.39, 0.86);
  noseTape.rotation.y = -0.45;
  root.add(noseTape);

  // --- 6. Animated Flow Particles (Downward Feeding vs Upward Sump Aspiration + Air Vent) ---
  const flowParticles: THREE.Mesh[] = [];
  const feedMat = new THREE.MeshBasicMaterial({ color: '#fde047' });
  const drainMat = new THREE.MeshBasicMaterial({ color: '#84cc16' });

  for (let i = 0; i < 16; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), feedMat);
    root.add(p);
    flowParticles.push(p);
  }

  // Luminous bolus tracer bead for step-by-step path tracing
  const pathTracer = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 16, 16),
    new THREE.MeshBasicMaterial({ color: '#14b8a6', transparent: true, opacity: 0.85 })
  );
  root.add(pathTracer);

  // Vent air particles entering the blue sump pigtail in decompression mode
  const ventAirParticles: THREE.Mesh[] = [];
  const ventAirMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
  for (let i = 0; i < 5; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), ventAirMat);
    root.add(p);
    ventAirParticles.push(p);
  }

  const update = (elapsed: number, _dt: number, sim: SimState) => {
    const isFeeding = sim.ngMode === 'feeding';

    // Cutaway adjusts outer head, esophagus, and stomach wall translucency
    headShellMat.opacity = THREE.MathUtils.lerp(0.45, 0.08, sim.cutaway);
    stomachOuterMat.opacity = THREE.MathUtils.lerp(0.86, 0.34, sim.cutaway);
    esophMatTranslucent.opacity = THREE.MathUtils.lerp(0.85, 0.34, sim.cutaway);
    diaphragmMat.opacity = THREE.MathUtils.lerp(0.78, 0.25, sim.cutaway);

    // Toggle fine-bore feeding vs wide-bore Salem Sump
    fineBoreTube.visible = isFeeding;
    wideBoreTube.visible = !isFeeding;
    sumpVentGroup.visible = !isFeeding;

    // pH check & airway caution visual overlays
    phSafeRing.visible = sim.ngShowPhCheck;
    airwayDangerHalo.visible = sim.ngShowPhCheck;
    if (sim.ngShowPhCheck) {
      phSafeRing.scale.setScalar(1 + Math.sin(elapsed * 3.0) * 0.08);
      airwayDangerHalo.scale.setScalar(1 + Math.sin(elapsed * 4.2) * 0.09);
    }

    // Animate particles downward (Feeding) or upward (Gastric Decompression)
    flowParticles.forEach((p, idx) => {
      p.material = isFeeding ? feedMat : drainMat;
      const rawT = (elapsed * 0.28 + idx / flowParticles.length) % 1;
      const t = isFeeding ? rawT : 1 - rawT;
      p.position.copy(ngCurve.getPoint(t));
      p.scale.setScalar(0.75 + Math.sin(t * Math.PI) * 0.35);
    });

    // Sump atmospheric air-vent flow (top down into blue pigtail!)
    ventAirParticles.forEach((p, idx) => {
      p.visible = !isFeeding;
      if (!isFeeding) {
        const t = 1 - ((elapsed * 0.75 + idx / ventAirParticles.length) % 1);
        p.position.copy(sumpVentCurve.getPoint(t));
      }
    });

    // Smooth path tracer bead showing exact anatomical journey
    pathTracer.visible = sim.ngTracePath;
    if (sim.ngTracePath) {
      const t = (elapsed * 0.16) % 1;
      pathTracer.position.copy(ngCurve.getPoint(t));
      pathTracer.scale.setScalar(0.85 + Math.sin(elapsed * 6) * 0.2);
    }
  };

  return {
    root,
    update,
    dispose: () => disposeObjectTree(root),
  };
}
