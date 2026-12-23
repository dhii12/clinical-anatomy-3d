import React from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Lock,
  Unlock,
  Wind,
  Droplets,
  ShieldAlert,
  Play,
  Pause,
} from 'lucide-react';
import { DeviceId, SimState } from '../types';

interface SimulationBarProps {
  deviceId: DeviceId;
  sim: SimState;
  onUpdateSim: (patch: Partial<SimState>) => void;
  activeStepIndex: number | null;
  totalSteps: number;
  onSelectStep: (idx: number) => void;
}

export const SimulationBar: React.FC<SimulationBarProps> = ({
  deviceId,
  sim,
  onUpdateSim,
  activeStepIndex,
  totalSteps,
  onSelectStep,
}) => {
  const btnBase =
    'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer border whitespace-nowrap';
  const btnInactive = 'bg-slate-800/90 text-slate-200 border-slate-700 hover:bg-slate-700';
  const btnActive = 'bg-[#0f766e] text-white border-[#14b8a6]';
  const btnDanger = 'bg-[#e11d48] text-white border-[#fb7185]';

  const handleStepDelta = (delta: number) => {
    if (activeStepIndex === null) {
      onSelectStep(0);
      return;
    }
    const next = (activeStepIndex + delta + totalSteps) % totalSteps;
    onSelectStep(next);
  };

  return (
    <div className="bg-slate-900/95 border-t border-slate-800 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
      {/* Device-specific live physiological controls */}
      <div className="flex flex-wrap items-center gap-1.5">
        {deviceId === 'icc' && (
          <>
            <div className="inline-flex rounded-md overflow-hidden border border-slate-700">
              <button
                type="button"
                onClick={() => onUpdateSim({ iccPathology: 'pneumothorax' })}
                className={`px-2.5 py-1.5 text-xs font-medium cursor-pointer flex items-center gap-1 ${
                  sim.iccPathology === 'pneumothorax'
                    ? 'bg-[#0f766e] text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Wind className="w-3.5 h-3.5" />
                Pneumothorax (Air)
              </button>
              <button
                type="button"
                onClick={() => onUpdateSim({ iccPathology: 'effusion' })}
                className={`px-2.5 py-1.5 text-xs font-medium cursor-pointer flex items-center gap-1 border-l border-slate-700 ${
                  sim.iccPathology === 'effusion'
                    ? 'bg-[#0f766e] text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Droplets className="w-3.5 h-3.5" />
                Effusion (Fluid)
              </button>
            </div>

            <button
              type="button"
              onClick={() => onUpdateSim({ iccBreathing: !sim.iccBreathing })}
              className={`${btnBase} ${sim.iccBreathing ? btnActive : btnInactive}`}
            >
              {sim.iccBreathing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              Breathing &amp; Tidaling
            </button>

            <button
              type="button"
              onClick={() => onUpdateSim({ iccSafeTriangle: !sim.iccSafeTriangle })}
              className={`${btnBase} ${sim.iccSafeTriangle ? btnActive : btnInactive}`}
            >
              Safe Triangle
            </button>

            <button
              type="button"
              onClick={() => onUpdateSim({ iccClamped: !sim.iccClamped })}
              className={`${btnBase} ${sim.iccClamped ? btnDanger : btnInactive}`}
              title="Demonstrate why clamping a bubbling chest drain causes tension pneumothorax"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              {sim.iccClamped ? 'Clamped (Hazard!)' : 'Clamp Hazard Demo'}
            </button>
          </>
        )}

        {deviceId === 'tracheostomy' && (
          <>
            <div className="inline-flex rounded-md overflow-hidden border border-slate-700">
              <button
                type="button"
                onClick={() => onUpdateSim({ trachCuffInflated: true })}
                className={`px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                  sim.trachCuffInflated
                    ? 'bg-[#0f766e] text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Cuff Inflated (Sealed)
              </button>
              <button
                type="button"
                onClick={() => onUpdateSim({ trachCuffInflated: false })}
                className={`px-2.5 py-1.5 text-xs font-medium cursor-pointer border-l border-slate-700 ${
                  !sim.trachCuffInflated
                    ? 'bg-[#0f766e] text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Cuff Deflated (Speech)
              </button>
            </div>

            <button
              type="button"
              onClick={() => onUpdateSim({ trachInnerCannulaOut: !sim.trachInnerCannulaOut })}
              className={`${btnBase} ${sim.trachInnerCannulaOut ? btnActive : btnInactive}`}
            >
              {sim.trachInnerCannulaOut ? 'Reinsert Inner Cannula' : 'Slide Out Inner Cannula'}
            </button>

            <button
              type="button"
              onClick={() => onUpdateSim({ trachAirflow: !sim.trachAirflow })}
              className={`${btnBase} ${sim.trachAirflow ? btnActive : btnInactive}`}
            >
              <Wind className="w-3.5 h-3.5" />
              Airflow
            </button>
          </>
        )}

        {deviceId === 'ng-tube' && (
          <>
            <div className="inline-flex rounded-md overflow-hidden border border-slate-700">
              <button
                type="button"
                onClick={() => onUpdateSim({ ngMode: 'feeding' })}
                className={`px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                  sim.ngMode === 'feeding'
                    ? 'bg-[#0f766e] text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Fine-Bore Feeding
              </button>
              <button
                type="button"
                onClick={() => onUpdateSim({ ngMode: 'decompression' })}
                className={`px-2.5 py-1.5 text-xs font-medium cursor-pointer border-l border-slate-700 ${
                  sim.ngMode === 'decompression'
                    ? 'bg-[#0f766e] text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Salem Sump (Drain)
              </button>
            </div>

            <button
              type="button"
              onClick={() => onUpdateSim({ ngTracePath: !sim.ngTracePath })}
              className={`${btnBase} ${sim.ngTracePath ? btnActive : btnInactive}`}
            >
              Trace Insertion Path
            </button>

            <button
              type="button"
              onClick={() => onUpdateSim({ ngShowPhCheck: !sim.ngShowPhCheck })}
              className={`${btnBase} ${sim.ngShowPhCheck ? btnActive : btnInactive}`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              pH &amp; Airway Zones
            </button>
          </>
        )}

        {deviceId === 'pigtail' && (
          <>
            <div className="inline-flex rounded-md overflow-hidden border border-slate-700">
              <button
                type="button"
                onClick={() => onUpdateSim({ pigtailLocked: true })}
                className={`px-2.5 py-1.5 text-xs font-medium cursor-pointer flex items-center gap-1 ${
                  sim.pigtailLocked
                    ? 'bg-[#0f766e] text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                Loop Locked (In Situ)
              </button>
              <button
                type="button"
                onClick={() => onUpdateSim({ pigtailLocked: false })}
                className={`px-2.5 py-1.5 text-xs font-medium cursor-pointer flex items-center gap-1 border-l border-slate-700 ${
                  !sim.pigtailLocked
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Unlock className="w-3.5 h-3.5" />
                String Unlocked (Safe Removal)
              </button>
            </div>

            <button
              type="button"
              onClick={() => onUpdateSim({ pigtailTapOpen: !sim.pigtailTapOpen })}
              className={`${btnBase} ${sim.pigtailTapOpen ? btnActive : btnInactive}`}
            >
              <Droplets className="w-3.5 h-3.5" />
              3-Way Tap: {sim.pigtailTapOpen ? 'Open to Bag' : 'Closed to Patient'}
            </button>
          </>
        )}

        {deviceId === 'epidural' && (
          <>
            <div className="inline-flex rounded-md overflow-hidden border border-slate-700">
              {(
                [
                  [0, 'Anatomy'],
                  [1, 'Lig. Flavum'],
                  [2, 'Loss of Resist.'],
                  [3, 'Yellow Catheter'],
                ] as const
              ).map(([phase, label], idx) => (
                <button
                  key={phase}
                  type="button"
                  onClick={() => onUpdateSim({ epiduralPhase: phase })}
                  className={`px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                    idx > 0 ? 'border-l border-slate-700' : ''
                  } ${
                    sim.epiduralPhase === phase
                      ? 'bg-[#0f766e] text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onUpdateSim({ epiduralBoneCutaway: !sim.epiduralBoneCutaway })}
              className={`${btnBase} ${sim.epiduralBoneCutaway ? btnActive : btnInactive}`}
            >
              Lamina Cutaway
            </button>
          </>
        )}
      </div>

      {/* Step-by-step guided tour stepper */}
      <div className="flex items-center gap-1.5 ml-auto">
        <span className="text-[11px] font-mono text-slate-400 mr-1">
          {activeStepIndex !== null ? `Step ${activeStepIndex + 1}/${totalSteps}` : 'Guided Tour'}
        </span>
        <button
          type="button"
          onClick={() => handleStepDelta(-1)}
          className="p-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 cursor-pointer"
          aria-label="Previous step"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => handleStepDelta(1)}
          className="px-2.5 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-100 hover:bg-slate-700 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
        >
          {activeStepIndex === null ? 'Start Tour' : 'Next'}
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
