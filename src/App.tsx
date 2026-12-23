import React, { useMemo, useState } from 'react';
import {
  Activity,
  GitCompare,
  Menu,
  Stethoscope,
  Wind,
  Utensils,
  CircleDot,
  Syringe,
  X,
} from 'lucide-react';
import { DEVICE_MODULES } from './data/devices';
import {
  AnatomyLandmark,
  DEFAULT_SIM_STATE,
  DeviceId,
  SimState,
} from './types';
import { AnatomyViewport, CameraGoal } from './components/AnatomyViewport';
import { ClinicalPanel, StudyTab } from './components/ClinicalPanel';
import { QuickCompareModal } from './components/QuickCompareModal';

const DEVICE_ICONS: Record<DeviceId, React.ReactNode> = {
  icc: <Activity className="w-4 h-4" />,
  tracheostomy: <Wind className="w-4 h-4" />,
  'ng-tube': <Utensils className="w-4 h-4" />,
  pigtail: <CircleDot className="w-4 h-4" />,
  epidural: <Syringe className="w-4 h-4" />,
};

const VALID_DEVICE_IDS: DeviceId[] = ['icc', 'tracheostomy', 'ng-tube', 'pigtail', 'epidural'];

function getInitialDeviceId(): DeviceId {
  if (typeof window === 'undefined') return 'icc';
  const param = new URLSearchParams(window.location.search).get('device') as DeviceId | null;
  return param && VALID_DEVICE_IDS.includes(param) ? param : 'icc';
}

export function App() {
  const [activeDeviceId, setActiveDeviceId] = useState<DeviceId>(getInitialDeviceId);
  const [activeTab, setActiveTab] = useState<StudyTab>('overview');
  const [sim, setSim] = useState<SimState>(DEFAULT_SIM_STATE);
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);
  const [cameraGoal, setCameraGoal] = useState<CameraGoal | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [compareOpen, setCompareOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeDevice = useMemo(
    () => DEVICE_MODULES.find((d) => d.id === activeDeviceId) ?? DEVICE_MODULES[0],
    [activeDeviceId]
  );

  const totalQuestions = useMemo(
    () => DEVICE_MODULES.reduce((sum, d) => sum + d.quiz.length, 0),
    []
  );

  const totalCorrect = useMemo(
    () =>
      DEVICE_MODULES.reduce(
        (sum, d) =>
          sum + d.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length,
        0
      ),
    [quizAnswers]
  );

  const highlightedLandmarkIds = useMemo(() => {
    if (activeStepIndex !== null) {
      return activeDevice.operationSteps[activeStepIndex]?.highlightLandmarkIds ?? [];
    }
    return [];
  }, [activeDevice, activeStepIndex]);

  const handleSelectDevice = (id: DeviceId) => {
    setActiveDeviceId(id);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('device', id);
      window.history.replaceState({}, '', url.toString());
    }
    setSelectedLandmarkId(null);
    setActiveStepIndex(null);
    setCameraGoal(null);
    // Reset hazard demos gently when switching modules
    setSim((prev) => ({
      ...prev,
      iccClamped: false,
    }));
    setMobileNavOpen(false);
  };

  const handleUpdateSim = (patch: Partial<SimState>) => {
    setSim((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectLandmark = (landmark: AnatomyLandmark | null) => {
    if (!landmark) {
      setSelectedLandmarkId(null);
      return;
    }
    setSelectedLandmarkId(landmark.id);
    setCameraGoal({
      position: landmark.cameraPos,
      target: landmark.cameraTarget,
      nonce: Date.now(),
    });
  };

  const handleSelectStep = (idx: number) => {
    const step = activeDevice.operationSteps[idx];
    if (!step) return;
    setActiveStepIndex(idx);
    setSelectedLandmarkId(step.highlightLandmarkIds[0] ?? null);
    if (step.simOverrides) {
      setSim((prev) => ({ ...prev, ...step.simOverrides }));
    }
    setCameraGoal({
      position: step.cameraPos,
      target: step.cameraTarget,
      nonce: Date.now(),
    });
  };

  const handleResetView = () => {
    setSelectedLandmarkId(null);
    setActiveStepIndex(null);
    setCameraGoal({
      position: activeDevice.defaultCameraPos,
      target: activeDevice.defaultCameraTarget,
      nonce: Date.now(),
    });
  };

  const handleAnswerQuiz = (questionId: string, optionIndex: number) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleResetDeviceQuiz = () => {
    setQuizAnswers((prev) => {
      const next = { ...prev };
      activeDevice.quiz.forEach((q) => {
        delete next[q.id];
      });
      return next;
    });
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#cbd5e1]">
      {/* Brand Header */}
      <div className="px-4 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-[#0f766e] text-white flex items-center justify-center shrink-0">
            <Stethoscope className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-[#0f172a] leading-tight">
              Clinical Anatomy 3D
            </h1>
            <p className="text-[11px] text-[#64748b]">Tubes, Drains &amp; Catheters</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden p-1 text-[#475569] hover:text-[#0f172a] cursor-pointer"
          aria-label="Close navigation menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 5 Device Modules List */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Clinical device modules">
        {DEVICE_MODULES.map((mod) => {
          const isActive = mod.id === activeDevice.id;
          const modCorrect = mod.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
          const modAnswered = mod.quiz.filter((q) => quizAnswers[q.id] !== undefined).length;

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => handleSelectDevice(mod.id)}
              className={`w-full text-left px-3 py-2.5 rounded-md border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-teal-50/80 border-[#0f766e] text-[#0f172a]'
                  : 'bg-transparent border-transparent text-[#334155] hover:bg-[#f8fafc] hover:border-[#e2e8f0]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={isActive ? 'text-[#0f766e]' : 'text-[#64748b]'}>
                    {DEVICE_ICONS[mod.id]}
                  </span>
                  <span className="text-xs font-semibold truncate">{mod.shortName}</span>
                </div>
                {modAnswered > 0 && (
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded border shrink-0 ${
                      modCorrect === mod.quiz.length
                        ? 'bg-teal-100 text-[#0f766e] border-teal-300'
                        : 'bg-[#f1f5f9] text-[#475569] border-[#cbd5e1]'
                    }`}
                  >
                    {modCorrect}/{mod.quiz.length}
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[#64748b] mt-1 pl-6 truncate">
                {mod.anatomicalRegion}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer Quick Compare + Overall Quiz Progress */}
      <div className="p-3 border-t border-[#e2e8f0] space-y-2.5 bg-[#f8fafc]">
        <button
          type="button"
          onClick={() => {
            setCompareOpen(true);
            setMobileNavOpen(false);
          }}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md border border-[#cbd5e1] bg-white hover:bg-[#f1f5f9] text-xs font-semibold text-[#0f172a] transition-colors cursor-pointer"
        >
          <GitCompare className="w-3.5 h-3.5 text-[#0f766e]" />
          Compare All 5 Devices
        </button>

        <div className="px-1">
          <div className="flex items-center justify-between text-[11px] text-[#475569] mb-1">
            <span>Clinical Check Progress</span>
            <span className="font-mono font-semibold text-[#0f766e]">
              {totalCorrect}/{totalQuestions}
            </span>
          </div>
          <div className="h-1.5 bg-[#e2e8f0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0f766e] transition-all duration-200"
              style={{ width: `${Math.round((totalCorrect / totalQuestions) * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-[#64748b] mt-2 leading-snug">
            Educational reference only. Always verify local hospital clinical guidelines before procedures.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col lg:flex-row bg-[#f1f5f9]">
      {/* Mobile Header Bar */}
      <header className="lg:hidden flex items-center justify-between px-3.5 py-2.5 bg-white border-b border-[#cbd5e1] shrink-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="p-1.5 rounded-md border border-[#cbd5e1] text-[#0f172a] cursor-pointer"
            aria-label="Open device selector"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div>
            <div className="text-xs font-bold text-[#0f172a]">{activeDevice.shortName}</div>
            <div className="text-[10px] text-[#64748b]">{activeDevice.anatomicalRegion}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setCompareOpen(true)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#cbd5e1] text-xs font-medium text-[#0f172a] bg-[#f8fafc] cursor-pointer"
        >
          <GitCompare className="w-3.5 h-3.5 text-[#0f766e]" />
          Compare
        </button>
      </header>

      {/* Mobile Slide-Over Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 max-w-[82vw] h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-slate-900/50"
            onClick={() => setMobileNavOpen(false)}
          />
        </div>
      )}

      {/* Desktop Fixed Left Sidebar (248px) */}
      <aside className="hidden lg:block w-[248px] shrink-0 h-full">
        {sidebarContent}
      </aside>

      {/* Main Workspace: 3D Anatomical Viewport + Clinical Study Panel */}
      <main className="flex-1 flex flex-col lg:flex-row min-w-0 min-h-0 overflow-hidden">
        {/* Interactive 3D Viewport (~58% width on desktop, top half on mobile) */}
        <section className="h-[48vh] lg:h-full lg:flex-[1.35] min-w-0 min-h-0">
          <AnatomyViewport
            device={activeDevice}
            sim={sim}
            onUpdateSim={handleUpdateSim}
            selectedLandmarkId={selectedLandmarkId}
            highlightedLandmarkIds={highlightedLandmarkIds}
            onSelectLandmark={handleSelectLandmark}
            cameraGoal={cameraGoal}
            onResetView={handleResetView}
            activeStepIndex={activeStepIndex}
            onSelectStep={handleSelectStep}
          />
        </section>

        {/* Clinical Explanation & Interactive Study Panel (~42% width on desktop) */}
        <section className="flex-1 lg:flex-[1] min-w-0 min-h-0 h-full overflow-hidden">
          <ClinicalPanel
            device={activeDevice}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            selectedLandmarkId={selectedLandmarkId}
            onSelectLandmark={(lm) => handleSelectLandmark(lm)}
            activeStepIndex={activeStepIndex}
            onSelectStep={handleSelectStep}
            quizAnswers={quizAnswers}
            onAnswerQuiz={handleAnswerQuiz}
            onResetDeviceQuiz={handleResetDeviceQuiz}
          />
        </section>
      </main>

      {/* Side-by-side Comparison Reference Modal */}
      <QuickCompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        onJumpToDevice={handleSelectDevice}
      />
    </div>
  );
}

export default App;
