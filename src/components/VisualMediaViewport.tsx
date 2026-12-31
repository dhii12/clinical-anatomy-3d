import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Info,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  AnatomyLandmark,
  CalloutTone,
  ClinicalModule,
  ScenarioPreset,
  StateCallout,
} from '../types';

export interface CameraFocusGoal {
  plateId: string;
  focusX: number;
  focusY: number;
  zoom: number;
  nonce: number;
}

interface VisualMediaViewportProps {
  module: ClinicalModule;
  activePlateId: string;
  onChangePlate: (plateId: string) => void;
  selectedLandmarkId: string | null;
  highlightedLandmarkIds: string[];
  onSelectLandmark: (landmark: AnatomyLandmark | null) => void;
  cameraGoal: CameraFocusGoal | null;
  onResetView: () => void;
  activeStepIndex: number | null;
  onSelectStep: (idx: number) => void;
  activeScenarioId: string | null;
  onSelectScenario: (scenario: ScenarioPreset) => void;
  activeCallout: StateCallout | null;
  onDismissCallout: () => void;
  isTourPlaying: boolean;
  onToggleTourPlay: () => void;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function clampPan(pan: number, zoom: number): number {
  if (zoom <= 1.001) return 0;
  const maxPan = 50 * (1 - 1 / zoom);
  return clamp(pan, -maxPan, maxPan);
}

const CALLOUT_STYLES: Record<
  CalloutTone,
  { wrap: string; icon: React.ReactNode; titleColor: string }
> = {
  info: {
    wrap: 'bg-slate-900/92 border-sky-400/50 text-slate-100',
    icon: <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />,
    titleColor: 'text-sky-300',
  },
  warning: {
    wrap: 'bg-amber-950/92 border-amber-400/60 text-amber-50',
    icon: <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />,
    titleColor: 'text-amber-300',
  },
  danger: {
    wrap: 'bg-rose-950/95 border-rose-500/80 text-rose-50 shadow-rose-950/60',
    icon: <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5 animate-pulse" />,
    titleColor: 'text-rose-300',
  },
  success: {
    wrap: 'bg-emerald-950/92 border-emerald-400/60 text-emerald-50',
    icon: <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />,
    titleColor: 'text-emerald-300',
  },
};

export const VisualMediaViewport: React.FC<VisualMediaViewportProps> = ({
  module,
  activePlateId,
  onChangePlate,
  selectedLandmarkId,
  highlightedLandmarkIds,
  onSelectLandmark,
  cameraGoal,
  onResetView,
  activeStepIndex,
  onSelectStep,
  activeScenarioId,
  onSelectScenario,
  activeCallout,
  onDismissCallout,
  isTourPlaying,
  onToggleTourPlay,
}) => {
  const isPhysio = module.discipline === 'physio';
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: 640,
    height: 360,
  });

  const [zoom, setZoom] = useState<number>(1);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);
  const [showPins, setShowPins] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hoveredLandmarkId, setHoveredLandmarkId] = useState<string | null>(null);
  const [tourProgress, setTourProgress] = useState<number>(0);

  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    startPanX: number;
    startPanY: number;
  } | null>(null);

  const activePlate = useMemo(
    () => module.plates.find((p) => p.id === activePlateId) ?? module.plates[0],
    [module.plates, activePlateId]
  );

  // Preserve global 1..N numbering matching ClinicalPanel
  const visibleLandmarks = useMemo(
    () =>
      module.landmarks
        .map((lm, globalIndex) => ({ lm, number: globalIndex + 1 }))
        .filter(({ lm }) => lm.plateId === activePlate.id),
    [module.landmarks, activePlate.id]
  );

  const selectedLandmark = useMemo(
    () => module.landmarks.find((l) => l.id === selectedLandmarkId) ?? null,
    [module.landmarks, selectedLandmarkId]
  );

  // Measure available canvas box and compute exact 16:9 stage fit (prevents any pin drift)
  useEffect(() => {
    const el = canvasWrapRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const padX = 16;
      const padY = 14;
      const availW = Math.max(240, rect.width - padX);
      const availH = Math.max(140, rect.height - padY);
      const ratio = 16 / 9;

      let width = availW;
      let height = width / ratio;
      if (height > availH) {
        height = availH;
        width = height * ratio;
      }
      setStageSize({ width: Math.floor(width), height: Math.floor(height) });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset zoom/pan gently when switching module
  useEffect(() => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
  }, [module.id]);

  // Animate camera to cameraGoal whenever set
  useEffect(() => {
    if (!cameraGoal) return;
    const targetZoom = clamp(cameraGoal.zoom, 1, 2.75);
    const desiredPanX = 50 - cameraGoal.focusX;
    const desiredPanY = 50 - cameraGoal.focusY;
    setZoom(targetZoom);
    setPanX(clampPan(desiredPanX, targetZoom));
    setPanY(clampPan(desiredPanY, targetZoom));
  }, [cameraGoal]);

  // Guided Tour progress bar animation (6.5s per step)
  useEffect(() => {
    if (!isTourPlaying) {
      setTourProgress(0);
      return;
    }
    const DURATION_MS = 6500;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / DURATION_MS) * 100);
      setTourProgress(pct);
      if (elapsed < DURATION_MS) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isTourPlaying, activeStepIndex, module.id]);

  const adjustZoom = useCallback((delta: number) => {
    setZoom((prev) => {
      const next = clamp(Number((prev + delta).toFixed(2)), 1, 2.75);
      setPanX((px) => clampPan(px, next));
      setPanY((py) => clampPan(py, next));
      return next;
    });
  }, []);

  const handleFitView = useCallback(() => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
    onResetView();
  }, [onResetView]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && Math.abs(e.deltaY) < 4) return;
    e.preventDefault();
    const step = e.deltaY < 0 ? 0.2 : -0.2;
    adjustZoom(step);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1.01) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startPanX: panX,
      startPanY: panY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dxPx = e.clientX - dragStartRef.current.clientX;
    const dyPx = e.clientY - dragStartRef.current.clientY;
    const deltaPctX = (dxPx / stageSize.width) * 100 / zoom;
    const deltaPctY = (dyPx / stageSize.height) * 100 / zoom;
    setPanX(clampPan(dragStartRef.current.startPanX + deltaPctX, zoom));
    setPanY(clampPan(dragStartRef.current.startPanY + deltaPctY, zoom));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const activeStep =
    activeStepIndex !== null ? module.operationSteps[activeStepIndex] ?? null : null;

  const handleStepDelta = (delta: number) => {
    const total = module.operationSteps.length;
    if (total === 0) return;
    if (activeStepIndex === null) {
      onSelectStep(delta > 0 ? 0 : total - 1);
    } else {
      onSelectStep((activeStepIndex + delta + total) % total);
    }
  };

  const accentPillActive = isPhysio
    ? 'bg-indigo-600 text-white border-indigo-400 shadow-xs'
    : 'bg-teal-600 text-white border-teal-400 shadow-xs';

  const accentTourBtn = isPhysio
    ? 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-400'
    : 'bg-teal-600 hover:bg-teal-500 text-white border-teal-400';

  const accentProgress = isPhysio ? 'bg-indigo-400' : 'bg-teal-400';

  return (
    <div className="flex flex-col h-full w-full bg-[#0b1220] text-slate-100 select-none overflow-hidden">
      {/* TOP BAR: Plate Switcher + View Tools */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#0f172a] border-b border-slate-800 shrink-0 flex-wrap">
        {/* Multi-Plate Switcher */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {module.plates.map((plate) => {
            const isActive = plate.id === activePlate.id;
            return (
              <button
                key={plate.id}
                type="button"
                onClick={() => {
                  onChangePlate(plate.id);
                  setZoom(1);
                  setPanX(0);
                  setPanY(0);
                }}
                className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer ${
                  isActive
                    ? accentPillActive
                    : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {plate.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Camera & Pin Controls */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowPins((s) => !s)}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-medium transition-colors cursor-pointer ${
              showPins
                ? 'bg-slate-800 border-slate-600 text-slate-100'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
            title={showPins ? 'Hide interactive landmark pins' : 'Show interactive landmark pins'}
          >
            {showPins ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{showPins ? 'Pins On' : 'Pins Off'}</span>
          </button>

          <div className="inline-flex items-center rounded-md border border-slate-700 bg-slate-800/80 overflow-hidden">
            <button
              type="button"
              onClick={() => adjustZoom(-0.3)}
              disabled={zoom <= 1}
              className="p-1 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-35 cursor-pointer"
              aria-label="Zoom out"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[10px] text-slate-300 px-1.5 min-w-[38px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => adjustZoom(0.3)}
              disabled={zoom >= 2.75}
              className="p-1 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-35 cursor-pointer"
              aria-label="Zoom in"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleFitView}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-[11px] font-medium text-slate-200 cursor-pointer"
            title="Fit full illustration"
          >
            <Maximize2 className="w-3 h-3" />
            <span className="hidden sm:inline">Fit</span>
          </button>
        </div>
      </div>

      {/* MAIN INTERACTIVE MEDIA CANVAS */}
      <div
        ref={canvasWrapRef}
        onWheel={handleWheel}
        className="relative flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#132036_0%,#0b1220_75%)]"
      >
        {/* Exact 16:9 Coordinate-Locked Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            width: `${stageSize.width}px`,
            height: `${stageSize.height}px`,
          }}
          className={`relative rounded-lg overflow-hidden border border-slate-700/80 shadow-2xl bg-[#0f172a] ${
            zoom > 1.01 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
          }`}
        >
          {/* Transformed Image + Coordinate-Locked Pins (keyed by plateId so plate swaps never drag stale pan/zoom) */}
          <div
            key={activePlate.id}
            className="relative w-full h-full will-change-transform"
            style={{
              transform: `scale(${zoom}) translate3d(${panX}%, ${panY}%, 0)`,
              transformOrigin: '50% 50%',
              transition: isDragging
                ? 'none'
                : 'transform 540ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {activePlate.videoSrc ? (
              <video
                key={activePlate.videoSrc}
                src={activePlate.videoSrc}
                poster={activePlate.imageSrc}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover pointer-events-none"
              />
            ) : (
              <img
                key={activePlate.imageSrc}
                src={activePlate.imageSrc}
                alt={activePlate.alt}
                draggable={false}
                className="w-full h-full object-cover pointer-events-none"
              />
            )}

            {/* Subtle Focus Glow Halo behind active selected landmark */}
            {showPins &&
              selectedLandmark &&
              selectedLandmark.plateId === activePlate.id && (
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/50 animate-ping"
                  style={{
                    left: `${selectedLandmark.x}%`,
                    top: `${selectedLandmark.y}%`,
                    width: `${34 / Math.sqrt(zoom)}px`,
                    height: `${34 / Math.sqrt(zoom)}px`,
                    animationDuration: '2.2s',
                  }}
                />
              )}

            {/* Interactive Anatomical Hotspot Pins */}
            {showPins &&
              visibleLandmarks.map(({ lm, number }) => {
                const isSelected = lm.id === selectedLandmarkId;
                const isHighlighted = highlightedLandmarkIds.includes(lm.id);
                const isHovered = lm.id === hoveredLandmarkId;

                const pinBg =
                  lm.category === 'safety'
                    ? 'bg-rose-600 border-rose-200'
                    : lm.category === 'device'
                    ? isPhysio
                      ? 'bg-indigo-600 border-indigo-200'
                      : 'bg-sky-600 border-sky-200'
                    : 'bg-teal-600 border-teal-200';

                const pinScale = 1 / Math.pow(zoom, 0.55);

                return (
                  <div
                    key={lm.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${lm.x}%`,
                      top: `${lm.y}%`,
                      zIndex: isSelected ? 35 : isHovered ? 30 : isHighlighted ? 25 : 15,
                    }}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectLandmark(lm);
                      }}
                      onMouseEnter={() => setHoveredLandmarkId(lm.id)}
                      onMouseLeave={() => setHoveredLandmarkId(null)}
                      style={{ transform: `scale(${pinScale})` }}
                      className={`group relative flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-white shadow-lg transition-all cursor-pointer ${pinBg} ${
                        isSelected
                          ? 'ring-2 ring-white ring-offset-1 ring-offset-slate-900 scale-110'
                          : isHighlighted
                          ? 'ring-2 ring-amber-300/90'
                          : 'opacity-92 hover:opacity-100'
                      }`}
                      aria-label={`Inspect ${lm.label}`}
                    >
                      <span className="font-mono text-[10px] font-bold leading-none w-3.5 h-3.5 rounded-full bg-black/25 inline-flex items-center justify-center">
                        {number}
                      </span>
                      <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap pr-0.5">
                        {lm.shortTag}
                      </span>
                    </button>
                  </div>
                );
              })}
          </div>

          {/* Subtle Plate Title Badge (hidden when clinical callout is open to avoid overlap) */}
          {!activeCallout && (
            <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded bg-slate-950/75 border border-slate-700/80 text-[10px] font-medium text-slate-200 backdrop-blur-xs">
                {activePlate.label}
              </span>
              {zoom > 1.05 && (
                <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-slate-950/70 border border-slate-700/70 text-[10px] text-slate-400">
                  Drag to pan
                </span>
              )}
            </div>
          )}

          {/* Active Clinical Callout / Hazard Overlay (top-right inside plate) */}
          {activeCallout && (
            <div
              className={`absolute top-2.5 right-2.5 z-30 max-w-[290px] sm:max-w-[330px] rounded-lg border px-3 py-2 shadow-xl backdrop-blur-md ${
                CALLOUT_STYLES[activeCallout.tone].wrap
              }`}
            >
              <div className="flex items-start gap-2">
                {CALLOUT_STYLES[activeCallout.tone].icon}
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-[11px] font-bold leading-snug ${
                      CALLOUT_STYLES[activeCallout.tone].titleColor
                    }`}
                  >
                    {activeCallout.title}
                  </div>
                  <p className="text-[11px] leading-snug opacity-95 mt-0.5">
                    {activeCallout.detail}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onDismissCallout}
                  className="p-0.5 text-slate-300/75 hover:text-white cursor-pointer shrink-0"
                  aria-label="Dismiss clinical callout"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Selected Landmark Clinical Pearl Popover (bottom-left inside plate) */}
          {selectedLandmark && selectedLandmark.plateId === activePlate.id && (
            <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:right-auto sm:max-w-[350px] z-30 rounded-lg bg-slate-950/92 border border-slate-600/80 p-2.5 shadow-2xl backdrop-blur-md">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                      selectedLandmark.category === 'safety'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : selectedLandmark.category === 'device'
                        ? isPhysio
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                          : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                        : 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                    }`}
                  >
                    {selectedLandmark.category === 'safety'
                      ? 'Clinical Safety'
                      : selectedLandmark.category === 'device'
                      ? isPhysio
                        ? 'Rehab Focus'
                        : 'Device Feature'
                      : 'Anatomy'}
                  </span>
                  <h4 className="text-xs font-bold text-white leading-snug">
                    {selectedLandmark.label}
                  </h4>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {zoom > 1.05 && (
                    <button
                      type="button"
                      onClick={handleFitView}
                      className="p-1 rounded text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
                      title="Reset zoom"
                      aria-label="Reset zoom"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectLandmark(null)}
                    className="p-1 rounded text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
                    aria-label="Close landmark details"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-[11px] text-slate-200 mt-1.5 leading-relaxed">
                {selectedLandmark.description}
              </p>

              {selectedLandmark.clinicalPearl && (
                <div className="mt-2 pt-2 border-t border-slate-700/80 text-[11px] text-amber-200 leading-relaxed flex items-start gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-amber-300">Pearl: </strong>
                    {selectedLandmark.clinicalPearl}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM STUDIO DOCK: Animated Guided Tour + Quick Clinical Scenarios */}
      <div className="bg-[#0f172a] border-t border-slate-800 px-3 py-2.5 space-y-2 shrink-0">
        {/* Progress hairline while tour is auto-playing */}
        {isTourPlaying && (
          <div className="h-0.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full ${accentProgress} transition-none`}
              style={{ width: `${tourProgress}%` }}
            />
          </div>
        )}

        {/* Row 1: Guided Motion Tour Controls */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 min-w-0">
            <button
              type="button"
              onClick={onToggleTourPlay}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer shrink-0 ${accentTourBtn}`}
            >
              {isTourPlaying ? (
                <>
                  <Pause className="w-3 h-3" />
                  <span>Pause Tour</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" />
                  <span>Play Guided Tour</span>
                </>
              )}
            </button>

            <div className="inline-flex items-center rounded-md border border-slate-700 bg-slate-800/80 overflow-hidden shrink-0">
              <button
                type="button"
                onClick={() => handleStepDelta(-1)}
                className="p-1 text-slate-300 hover:text-white hover:bg-slate-700 cursor-pointer"
                aria-label="Previous guided stage"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <div className="flex items-center gap-0.5 px-1">
                {module.operationSteps.map((st, idx) => {
                  const isCurrent = activeStepIndex === idx;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => onSelectStep(idx)}
                      className={`w-5 h-5 rounded font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                        isCurrent
                          ? isPhysio
                            ? 'bg-indigo-500 text-white'
                            : 'bg-teal-500 text-white'
                          : 'text-slate-400 hover:bg-slate-700 hover:text-white'
                      }`}
                      title={`Stage ${st.stepNumber}: ${st.title}`}
                    >
                      {st.stepNumber}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => handleStepDelta(1)}
                className="p-1 text-slate-300 hover:text-white hover:bg-slate-700 cursor-pointer"
                aria-label="Next guided stage"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {activeStep && (
              <span className="hidden xl:inline-block text-[11px] text-slate-300 truncate max-w-[260px]">
                <span className="text-slate-500 mr-1">Stage {activeStep.stepNumber}:</span>
                {activeStep.title}
              </span>
            )}
          </div>

          {/* Row 1 Right / Row 2: Quick Clinical Focus Presets */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {module.scenarios.map((sc) => {
              const isSelected = activeScenarioId === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => onSelectScenario(sc)}
                  className={`px-2 py-1 rounded-md border text-[11px] font-medium transition-colors cursor-pointer ${
                    sc.isHazard
                      ? isSelected
                        ? 'bg-rose-600 border-rose-400 text-white'
                        : 'bg-rose-950/60 border-rose-700/80 text-rose-200 hover:bg-rose-900/70'
                      : isSelected
                      ? accentPillActive
                      : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {sc.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Concise Plate Caption */}
        <p className="text-[11px] text-slate-400 leading-snug hidden sm:block">
          {activePlate.caption}
        </p>
      </div>
    </div>
  );
};
