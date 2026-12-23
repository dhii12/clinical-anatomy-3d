import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  AlertTriangle,
  Eye,
  EyeOff,
  RotateCcw,
  X,
  Sparkles,
  Move3d,
} from 'lucide-react';
import { AnatomyLandmark, DeviceModule, SimState, Vec3 } from '../types';
import { buildDeviceScene } from '../scene/builders';
import { BuiltAnatomyScene, createMedicalStudioEnv } from '../scene/materials';
import { SimulationBar } from './SimulationBar';

export interface CameraGoal {
  position: Vec3;
  target: Vec3;
  nonce: number;
}

interface AnatomyViewportProps {
  device: DeviceModule;
  sim: SimState;
  onUpdateSim: (patch: Partial<SimState>) => void;
  selectedLandmarkId: string | null;
  highlightedLandmarkIds: string[];
  onSelectLandmark: (landmark: AnatomyLandmark | null) => void;
  cameraGoal: CameraGoal | null;
  onResetView: () => void;
  activeStepIndex: number | null;
  onSelectStep: (idx: number) => void;
}

export const AnatomyViewport: React.FC<AnatomyViewportProps> = ({
  device,
  sim,
  onUpdateSim,
  selectedLandmarkId,
  highlightedLandmarkIds,
  onSelectLandmark,
  cameraGoal,
  onResetView,
  activeStepIndex,
  onSelectStep,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pinDomRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const simRef = useRef<SimState>(sim);
  simRef.current = sim;

  const landmarksRef = useRef<AnatomyLandmark[]>(device.landmarks);
  landmarksRef.current = device.landmarks;

  const [showLabels, setShowLabels] = useState(true);
  const showLabelsRef = useRef(showLabels);
  showLabelsRef.current = showLabels;

  // Imperative camera animation ref
  const cameraLerpRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...device.defaultCameraPos),
    target: new THREE.Vector3(...device.defaultCameraTarget),
  });

  // Trigger smooth camera fly-to whenever cameraGoal updates
  useEffect(() => {
    if (!cameraGoal) return;
    cameraLerpRef.current.pos.set(...cameraGoal.position);
    cameraLerpRef.current.target.set(...cameraGoal.target);
    cameraLerpRef.current.active = true;
  }, [cameraGoal]);

  // Persistent Three.js renderer + camera + controls + scene swap per device
  const threeStateRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    renderer: THREE.WebGLRenderer;
    built: BuiltAnatomyScene | null;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0f172a');

    // Subtle medical studio PMREM reflection environment
    const envTex = createMedicalStudioEnv(renderer);
    scene.environment = envTex;

    // 3-point surgical studio lighting
    const hemiLight = new THREE.HemisphereLight('#f8fafc', '#1e293b', 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fffbf5', 1.45);
    keyLight.position.set(5.5, 7.5, 6.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#38bdf8', 0.85);
    rimLight.position.set(-6.0, 4.0, -5.0);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#f1f5f9', 0.45);
    fillLight.position.set(-3.0, -4.0, 5.0);
    scene.add(fillLight);

    // Subtle anatomical studio reference grid floor far below models
    const gridHelper = new THREE.GridHelper(12, 24, '#1e293b', '#172033');
    gridHelper.position.y = -2.75;
    scene.add(gridHelper);

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
    camera.position.set(...device.defaultCameraPos);

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(...device.defaultCameraTarget);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.0;
    controls.maxDistance = 12.5;
    controls.maxPolarAngle = Math.PI * 0.92;
    controls.update();

    // Immediately yield camera control if user drags or zooms manually
    const onControlStart = () => {
      cameraLerpRef.current.active = false;
    };
    controls.addEventListener('start', onControlStart);

    // Build initial device scene
    const initialBuilt = buildDeviceScene(device.id);
    scene.add(initialBuilt.root);

    threeStateRef.current = {
      scene,
      camera,
      controls,
      renderer,
      built: initialBuilt,
    };

    // Retina / HiDPI ResizeObserver synchronization (per 3d-retina-resolution skill)
    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      // Smooth camera fly-to interpolation
      if (cameraLerpRef.current.active) {
        const alpha = Math.min(1, dt * 5.2);
        camera.position.lerp(cameraLerpRef.current.pos, alpha);
        controls.target.lerp(cameraLerpRef.current.target, alpha);
        if (
          camera.position.distanceTo(cameraLerpRef.current.pos) < 0.025 &&
          controls.target.distanceTo(cameraLerpRef.current.target) < 0.025
        ) {
          cameraLerpRef.current.active = false;
        }
      }

      controls.update();

      if (threeStateRef.current?.built) {
        threeStateRef.current.built.update(elapsed, dt, simRef.current);
      }

      renderer.render(scene, camera);

      // Update 3D -> 2D screen-projected anatomical landmark pins directly via DOM transforms (zero React re-renders per frame!)
      if (showLabelsRef.current) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        const list = landmarksRef.current;
        for (let i = 0; i < list.length; i++) {
          const lm = list[i];
          const el = pinDomRefs.current[lm.id];
          if (!el) continue;
          projVec.set(lm.position[0], lm.position[1], lm.position[2]);
          projVec.project(camera);

          const inFront = projVec.z >= -1 && projVec.z <= 1;
          const sx = (projVec.x * 0.5 + 0.5) * w;
          const sy = (-projVec.y * 0.5 + 0.5) * h;
          const inBounds = sx >= 24 && sx <= w - 24 && sy >= 56 && sy <= h - 22;

          if (inFront && inBounds) {
            el.style.opacity = '1';
            el.style.pointerEvents = 'auto';
            el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
          } else {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
          }
        }
      }
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      if (threeStateRef.current?.built) {
        scene.remove(threeStateRef.current.built.root);
        threeStateRef.current.built.dispose();
      }
      envTex.dispose();
      renderer.dispose();
      threeStateRef.current = null;
    };
    // Mount once; device switches swap the subtree cleanly below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap 3D anatomical scene cleanly when active device changes
  useEffect(() => {
    const state = threeStateRef.current;
    if (!state) return;

    if (state.built) {
      state.scene.remove(state.built.root);
      state.built.dispose();
    }
    const nextBuilt = buildDeviceScene(device.id);
    state.scene.add(nextBuilt.root);
    state.built = nextBuilt;

    // Snap camera cleanly to new device hero viewpoint
    cameraLerpRef.current.active = false;
    state.camera.position.set(...device.defaultCameraPos);
    state.controls.target.set(...device.defaultCameraTarget);
    state.controls.update();
  }, [device.id, device.defaultCameraPos, device.defaultCameraTarget]);

  const selectedLandmark =
    device.landmarks.find((l) => l.id === selectedLandmarkId) ?? null;

  // Dynamic live clinical status alert badge inside viewport
  const statusBanner = (() => {
    if (device.id === 'icc' && sim.iccClamped) {
      return {
        tone: 'danger' as const,
        text: 'DANGER: Tube Clamped — Pleural pressure rising (Tension Pneumothorax risk!)',
      };
    }
    if (device.id === 'tracheostomy' && !sim.trachCuffInflated) {
      return {
        tone: 'info' as const,
        text: 'Cuff Deflated — Exhaled air passes upward through vocal cords (Speech / Weaning)',
      };
    }
    if (device.id === 'pigtail' && !sim.pigtailLocked) {
      return {
        tone: 'warn' as const,
        text: 'Locking String Released — Coil straightened for Seldinger insertion or safe removal',
      };
    }
    if (device.id === 'epidural' && sim.epiduralPhase === 2) {
      return {
        tone: 'info' as const,
        text: 'Loss of Resistance — Needle tip inside Epidural Space (OUTSIDE dura mater)',
      };
    }
    if (device.id === 'epidural' && sim.epiduralPhase === 3) {
      return {
        tone: 'info' as const,
        text: 'ISO Yellow Epidural Catheter — Local anesthetic bathing spinal nerve roots',
      };
    }
    return null;
  })();

  return (
    <div className="flex flex-col h-full bg-[#0f172a] select-none">
      {/* Main 3D Canvas Stage */}
      <div ref={containerRef} className="relative flex-1 min-h-[340px] overflow-hidden">
        <canvas
          ref={canvasRef}
          className="block w-full h-full cursor-grab active:cursor-grabbing"
          aria-label={`Interactive 3D anatomical model for ${device.fullName}`}
        />

        {/* Top Stacked Overlay: Toolbar Row + Dynamic Clinical Status Banner (never overlap) */}
        <div className="absolute top-3 left-3 right-3 flex flex-col gap-2 pointer-events-none z-20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="pointer-events-auto flex items-center gap-2 bg-slate-900/92 border border-slate-700/90 rounded-md px-2.5 py-1.5">
              <Move3d className="w-3.5 h-3.5 text-[#14b8a6] shrink-0" />
              <span className="text-xs font-medium text-slate-100">{device.anatomicalRegion}</span>
              <span className="hidden xl:inline text-[11px] text-slate-400 border-l border-slate-700 pl-2">
                Drag to orbit · Scroll to zoom
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-2 bg-slate-900/92 border border-slate-700/90 rounded-md px-2.5 py-1.5">
              <label className="flex items-center gap-2 text-xs text-slate-200">
                <span className="text-[11px] text-slate-300 font-medium">Cutaway</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={sim.cutaway}
                  onChange={(e) => onUpdateSim({ cutaway: parseFloat(e.target.value) })}
                  className="clinical-slider w-20"
                  aria-label="Adjust tissue cutaway opacity"
                />
              </label>

              <div className="w-px h-4 bg-slate-700" />

              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  showLabels
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Toggle 3D anatomical pins"
              >
                {showLabels ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">Pins</span>
              </button>

              <button
                type="button"
                onClick={onResetView}
                className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer transition-colors"
                title="Reset camera angle"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>

          {/* Dynamic Clinical State Banner flows cleanly below toolbar */}
          {statusBanner && (
            <div className="flex justify-start">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium border ${
                  statusBanner.tone === 'danger'
                    ? 'bg-rose-950/95 border-rose-500 text-rose-100'
                    : statusBanner.tone === 'warn'
                    ? 'bg-amber-950/95 border-amber-500 text-amber-100'
                    : 'bg-slate-900/95 border-teal-500/80 text-teal-100'
                }`}
              >
                {statusBanner.tone === 'danger' ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                )}
                <span>{statusBanner.text}</span>
              </div>
            </div>
          )}
        </div>

        {/* 3D Screen-Projected Anatomical Landmark Pins */}
        {showLabels &&
          device.landmarks.map((lm, index) => {
            const isSelected = lm.id === selectedLandmarkId;
            const isHighlighted = highlightedLandmarkIds.includes(lm.id);
            const dotColor =
              lm.category === 'safety'
                ? 'bg-rose-500'
                : lm.category === 'device'
                ? 'bg-sky-400'
                : 'bg-teal-400';

            return (
              <button
                key={lm.id}
                ref={(el) => {
                  pinDomRefs.current[lm.id] = el;
                }}
                type="button"
                onClick={() => onSelectLandmark(isSelected ? null : lm)}
                style={{ opacity: 0, position: 'absolute', top: 0, left: 0 }}
                className={`group flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#0f766e] text-white border-teal-300 z-15'
                    : isHighlighted
                    ? 'bg-slate-900/95 text-white border-teal-400 z-10'
                    : 'bg-slate-900/85 text-slate-100 border-slate-600/90 hover:border-slate-300 z-5'
                }`}
              >
                <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
                <span className="font-mono text-[10px] opacity-75">{index + 1}</span>
                <span>{lm.shortTag}</span>
              </button>
            );
          })}

        {/* Compact Pin Category Legend (bottom-right) */}
        {showLabels && (
          <div className="absolute bottom-3 right-3 hidden sm:flex items-center gap-3 bg-slate-900/90 border border-slate-700/90 rounded-md px-2.5 py-1.5 text-[11px] text-slate-300 pointer-events-none">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-400" />
              Anatomy
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              Device
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              Safety
            </span>
          </div>
        )}

        {/* Selected Landmark Detail Popover Card (bottom-left, compact, non-blocking) */}
        {selectedLandmark && (
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-md bg-slate-900/96 border border-slate-700 rounded-lg p-3.5 text-slate-100 z-30">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2">
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold ${
                    selectedLandmark.category === 'safety'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : selectedLandmark.category === 'device'
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                      : 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                  }`}
                >
                  {selectedLandmark.category}
                </span>
                <h4 className="text-sm font-semibold text-white leading-tight">
                  {selectedLandmark.label}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => onSelectLandmark(null)}
                className="p-1 text-slate-400 hover:text-white rounded cursor-pointer"
                aria-label="Close landmark callout"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{selectedLandmark.description}</p>
            {selectedLandmark.clinicalPearl && (
              <div className="mt-2 pt-2 border-t border-slate-800 text-xs text-teal-300 leading-relaxed">
                <strong className="font-semibold text-teal-200">Clinical pearl: </strong>
                {selectedLandmark.clinicalPearl}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Interactive Simulation & Guided Step Control Bar */}
      <SimulationBar
        deviceId={device.id}
        sim={sim}
        onUpdateSim={onUpdateSim}
        activeStepIndex={activeStepIndex}
        totalSteps={device.operationSteps.length}
        onSelectStep={onSelectStep}
      />
    </div>
  );
};
