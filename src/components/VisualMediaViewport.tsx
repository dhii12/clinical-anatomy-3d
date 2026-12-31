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

const SVG_W = 1000;
const SVG_H = 562.5; // Exact 16:9 diagram coordinate space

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
    wrap: 'bg-sky-950/75 border-sky-500/45 text-slate-100',
    icon: <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />,
    titleColor: 'text-sky-300',
  },
  warning: {
    wrap: 'bg-amber-950/75 border-amber-500/50 text-amber-50',
    icon: <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />,
    titleColor: 'text-amber-300',
  },
  danger: {
    wrap: 'bg-rose-950/85 border-rose-500/70 text-rose-50',
    icon: <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5 animate-pulse" />,
    titleColor: 'text-rose-300',
  },
  success: {
    wrap: 'bg-emerald-950/75 border-emerald-500/50 text-emerald-50',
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
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hoveredLandmarkId, setHoveredLandmarkId] = useState<string | null>(null);
  const [tourProgress, setTourProgress] = useState<number>(0);
  const [imgStatus, setImgStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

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

  useEffect(() => {
    setImgStatus('loading');
  }, [activePlate.imageSrc]);

  // Measure available canvas box and compute exact 16:9 stage fit
  useEffect(() => {
    const el = canvasWrapRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const padX = 16;
      const padY = 12;
      const availW = Math.max(240, rect.width - padX);
      const availH = Math.max(135, rect.height - padY);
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

  useEffect(() => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
  }, [module.id]);

  useEffect(() => {
    if (!cameraGoal) return;
    const targetZoom = clamp(cameraGoal.zoom, 1, 2.75);
    const desiredPanX = 50 - cameraGoal.focusX;
    const desiredPanY = 50 - cameraGoal.focusY;
    setZoom(targetZoom);
    setPanX(clampPan(desiredPanX, targetZoom));
    setPanY(clampPan(desiredPanY, targetZoom));
  }, [cameraGoal]);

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
    if ((e.target as HTMLElement).closest('button, [data-interactive-label="true"]')) return;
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
    const deltaPctX = ((dxPx / stageSize.width) * 100) / zoom;
    const deltaPctY = ((dyPx / stageSize.height) * 100) / zoom;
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

  const getCategoryAccent = (category: AnatomyLandmark['category']) => {
    if (category === 'safety') {
      return {
        stroke: '#fb7185',
        fill: '#e11d48',
        border: '#fb7185',
      };
    }
    if (category === 'device') {
      return isPhysio
        ? {
            stroke: '#818cf8',
            fill: '#4f46e5',
            border: '#818cf8',
          }
        : {
            stroke: '#38bdf8',
            fill: '#0284c7',
            border: '#38bdf8',
          };
    }
    return {
      stroke: '#2dd4bf',
      fill: '#0d9488',
      border: '#2dd4bf',
    };
  };

  const activeSelectedOnPlate =
    selectedLandmark && selectedLandmark.plateId === activePlate.id ? selectedLandmark : null;

  return (
    <div className="flex flex-col h-full w-full bg-[#0b1220] text-slate-100 select-none overflow-hidden">
      {/* TOP BAR: Multi-Diagram Switcher + View Tools */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#0f172a] border-b border-slate-800 shrink-0 flex-wrap">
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

        {/* Camera & Label Controls */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowLabels((s) => !s)}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-medium cursor-pointer ${
              showLabels
                ? 'bg-slate-800 border-slate-600 text-slate-100'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
            title={showLabels ? 'Hide diagram labels' : 'Show diagram labels'}
          >
            {showLabels ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{showLabels ? 'Labels On' : 'Labels Off'}</span>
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
            title="Fit full diagram"
          >
            <Maximize2 className="w-3 h-3" />
            <span className="hidden sm:inline">Fit</span>
          </button>
        </div>
      </div>

      {/* MAIN DIAGRAM CANVAS — 100% UNOBSTRUCTED (ZERO POPUPS OR BANNERS OVER THE ART!) */}
      <div
        ref={canvasWrapRef}
        onWheel={handleWheel}
        className="relative flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#132036_0%,#0b1220_75%)]"
      >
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
          {/* Transformed Diagram + Proportional SVG Leader Lines & Margin Callouts */}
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
                alt=""
                aria-label={activePlate.alt}
                draggable={false}
                onLoad={() => setImgStatus('loaded')}
                onError={() => setImgStatus('error')}
                className={`w-full h-full object-cover pointer-events-none transition-opacity duration-200 ${
                  imgStatus === 'error' ? 'opacity-0' : 'opacity-100'
                }`}
              />
            )}

            {imgStatus === 'error' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 text-center px-6">
                <AlertTriangle className="w-7 h-7 text-amber-400 mb-2" />
                <div className="text-sm font-semibold text-white">
                  Diagram image could not be loaded
                </div>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">
                  Refresh the hosted link or ensure the local preview server is running to load all medical diagrams.
                </p>
              </div>
            )}

            {/* PROPORTIONAL SVG ANNOTATIONS — SCALES CLEANLY AT ANY SCREEN WIDTH, NEVER CLIPS! */}
            {showLabels && imgStatus !== 'error' && (
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                className="absolute inset-0 w-full h-full z-10 pointer-events-none"
                preserveAspectRatio="xMidYMid meet"
              >
                {visibleLandmarks.map(({ lm, number }) => {
                  const isSelected = lm.id === selectedLandmarkId;
                  const isHighlighted = highlightedLandmarkIds.includes(lm.id);
                  const isHovered = lm.id === hoveredLandmarkId;
                  const active = isSelected || isHovered || isHighlighted;
                  const accent = getCategoryAccent(lm.category);

                  // Target pinpoint dot on the anatomy
                  const x1 = (lm.x / 100) * SVG_W;
                  const y1 = (lm.y / 100) * SVG_H;

                  // Proportional SVG label pill (fixed relative to 1000x562.5 artboard -> zero edge clipping on any screen!)
                  const pillH = 26;
                  const badgeR = 9;
                  const textLen = lm.shortTag.length;
                  const pillW = Math.round(clamp(textLen * 7.2 + 38, 96, 224));

                  const isLeftMargin = lm.labelAlign === 'left';
                  const rawAnchorX = (lm.labelX / 100) * SVG_W;
                  const rawCenterY = (lm.labelY / 100) * SVG_H;

                  const boxX = isLeftMargin
                    ? clamp(rawAnchorX - pillW, 10, SVG_W - pillW - 10)
                    : clamp(rawAnchorX, 10, SVG_W - pillW - 10);
                  const boxY = clamp(rawCenterY - pillH / 2, 10, SVG_H - pillH - 10);

                  // Leader line attaches cleanly to the edge of the pill facing the anatomy
                  const anchorX = isLeftMargin ? boxX + pillW : boxX;
                  const anchorY = boxY + pillH / 2;

                  const dx = x1 - anchorX;
                  let points = `${x1},${y1} ${anchorX},${anchorY}`;
                  if (isLeftMargin && dx > 24) {
                    const elbowX = anchorX + Math.min(22, dx * 0.25);
                    points = `${x1},${y1} ${elbowX},${anchorY} ${anchorX},${anchorY}`;
                  } else if (!isLeftMargin && dx < -24) {
                    const elbowX = anchorX + Math.max(-22, dx * 0.25);
                    points = `${x1},${y1} ${elbowX},${anchorY} ${anchorX},${anchorY}`;
                  }

                  const invScale = 1 / Math.pow(zoom, 0.4);
                  const lineStroke = active ? '#ffffff' : accent.stroke;

                  // Badge circle & label text coordinates inside pill
                  const badgeCx = isLeftMargin ? boxX + pillW - 14 : boxX + 14;
                  const badgeCy = boxY + pillH / 2;
                  const textX = isLeftMargin ? boxX + pillW - 28 : boxX + 28;
                  const textAnchor = isLeftMargin ? 'end' : 'start';

                  return (
                    <g key={lm.id}>
                      {/* Contrast dark halo under leader line */}
                      <polyline
                        points={points}
                        fill="none"
                        stroke="rgba(2, 6, 23, 0.88)"
                        strokeWidth={3.8 * invScale}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Primary crisp leader line */}
                      <polyline
                        points={points}
                        fill="none"
                        stroke={lineStroke}
                        strokeOpacity={active ? 0.98 : 0.82}
                        strokeWidth={(active ? 2.1 : 1.5) * invScale}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Tiny pinpoint target dot on the anatomy (never obscures tissue!) */}
                      <g
                        data-interactive-label="true"
                        className="pointer-events-auto cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectLandmark(lm);
                        }}
                        onMouseEnter={() => setHoveredLandmarkId(lm.id)}
                        onMouseLeave={() => setHoveredLandmarkId(null)}
                      >
                        <circle cx={x1} cy={y1} r={16 * invScale} fill="transparent" />
                        <circle
                          cx={x1}
                          cy={y1}
                          r={(active ? 9 : 6.8) * invScale}
                          fill={accent.fill}
                          fillOpacity={active ? 0.35 : 0.22}
                          stroke={active ? '#ffffff' : accent.stroke}
                          strokeWidth={1.3 * invScale}
                        />
                        <circle
                          cx={x1}
                          cy={y1}
                          r={(active ? 4 : 3.1) * invScale}
                          fill="#ffffff"
                          stroke={accent.fill}
                          strokeWidth={1.5 * invScale}
                        />
                      </g>

                      {/* Outer-margin clickable textbook callout pill */}
                      <g
                        data-interactive-label="true"
                        className="pointer-events-auto cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectLandmark(lm);
                        }}
                        onMouseEnter={() => setHoveredLandmarkId(lm.id)}
                        onMouseLeave={() => setHoveredLandmarkId(null)}
                      >
                        <rect
                          x={boxX}
                          y={boxY}
                          width={pillW}
                          height={pillH}
                          rx={6}
                          fill={active ? 'rgba(15, 23, 42, 0.96)' : 'rgba(2, 6, 23, 0.88)'}
                          stroke={active ? '#ffffff' : accent.border}
                          strokeOpacity={active ? 1 : 0.72}
                          strokeWidth={active ? 1.8 : 1.1}
                        />
                        {/* Accent edge bar facing the leader line */}
                        <rect
                          x={isLeftMargin ? boxX + pillW - 3 : boxX}
                          y={boxY + 2}
                          width={3}
                          height={pillH - 4}
                          rx={1.5}
                          fill={accent.fill}
                        />
                        {/* Number badge */}
                        <circle cx={badgeCx} cy={badgeCy} r={badgeR} fill={accent.fill} />
                        <text
                          x={badgeCx}
                          y={badgeCy + 0.5}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#ffffff"
                          fontSize={10.5}
                          fontWeight={700}
                          fontFamily="JetBrains Mono, ui-monospace, monospace"
                        >
                          {number}
                        </text>
                        {/* Crisp proportional label text */}
                        <text
                          x={textX}
                          y={badgeCy + 0.5}
                          textAnchor={textAnchor}
                          dominantBaseline="central"
                          fill={active ? '#ffffff' : '#f1f5f9'}
                          fontSize={12.5}
                          fontWeight={600}
                          fontFamily="Inter, system-ui, sans-serif"
                        >
                          {lm.shortTag}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>
        </div>
      </div>

      {/* DEDICATED OFF-IMAGE EXPLANATION / ALERT STRIP (NEVER COVERS THE DIAGRAM!) */}
      {(activeSelectedOnPlate || activeCallout) && (
        <div className="bg-[#0d1628] border-t border-slate-800 px-3 py-2 shrink-0 space-y-2">
          {/* Active Clinical / Red-Flag Callout */}
          {activeCallout && (
            <div
              className={`rounded-lg border px-3 py-2 ${CALLOUT_STYLES[activeCallout.tone].wrap}`}
            >
              <div className="flex items-start gap-2">
                {CALLOUT_STYLES[activeCallout.tone].icon}
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-xs font-bold leading-snug ${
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
                  aria-label="Dismiss callout"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Selected Landmark Plain-English Card */}
          {activeSelectedOnPlate && (
            <div className="rounded-lg bg-slate-900/95 border border-slate-700/90 px-3 py-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                      activeSelectedOnPlate.category === 'safety'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : activeSelectedOnPlate.category === 'device'
                        ? isPhysio
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                          : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                        : 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                    }`}
                  >
                    {activeSelectedOnPlate.category === 'safety'
                      ? 'Key Safety Point'
                      : activeSelectedOnPlate.category === 'device'
                      ? isPhysio
                        ? 'Rehab Focus'
                        : 'Device Part'
                      : 'Body Part'}
                  </span>
                  <h4 className="text-xs font-bold text-white leading-snug">
                    {activeSelectedOnPlate.label}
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
              <p className="text-[11px] text-slate-200 mt-1 leading-relaxed">
                {activeSelectedOnPlate.description}
              </p>
              {activeSelectedOnPlate.clinicalPearl && (
                <div className="mt-1.5 pt-1.5 border-t border-slate-800 text-[11px] text-amber-200 leading-snug flex items-start gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-amber-300">Takeaway: </strong>
                    {activeSelectedOnPlate.clinicalPearl}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* BOTTOM STUDIO DOCK: Guided Tour + Quick Focus Presets + Caption */}
      <div className="bg-[#0f172a] border-t border-slate-800 px-3 py-2 space-y-2 shrink-0">
        {isTourPlaying && (
          <div className="h-0.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full ${accentProgress} transition-none`}
              style={{ width: `${tourProgress}%` }}
            />
          </div>
        )}

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 min-w-0">
            <button
              type="button"
              onClick={onToggleTourPlay}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer shrink-0 ${accentTourBtn}`}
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
                      className={`w-5 h-5 rounded font-mono text-[10px] font-bold cursor-pointer ${
                        isCurrent
                          ? isPhysio
                            ? 'bg-indigo-500 text-white'
                            : 'bg-teal-500 text-white'
                          : 'text-slate-400 hover:bg-slate-700 hover:text-white'
                      }`}
                      title={`Step ${st.stepNumber}: ${st.title}`}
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
              <span className="hidden xl:inline-block text-[11px] text-slate-300 truncate max-w-[230px]">
                <span className="text-slate-500 mr-1">Step {activeStep.stepNumber}:</span>
                {activeStep.title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {module.scenarios.map((sc) => {
              const isSelected = activeScenarioId === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => onSelectScenario(sc)}
                  className={`px-2 py-1 rounded-md border text-[11px] font-medium cursor-pointer ${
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

        <p className="text-[11px] text-slate-400 leading-snug hidden sm:block">
          <span className="text-slate-300 font-medium">{activePlate.label}:</span>{' '}
          {activePlate.caption}
        </p>
      </div>
    </div>
  );
};
