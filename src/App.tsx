import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  CircleDot,
  GitCompare,
  Layers,
  Menu,
  Stethoscope,
  Syringe,
  Utensils,
  Wind,
  X,
} from 'lucide-react';
import { ALL_MODULES, getModuleById } from './data';
import {
  AnatomyLandmark,
  LanguageMode,
  ModuleId,
  resolveText,
  ScenarioPreset,
  StateCallout,
} from './types';
import { CameraFocusGoal, VisualMediaViewport } from './components/VisualMediaViewport';
import { ClinicalPanel, StudyTab } from './components/ClinicalPanel';
import { QuickCompareModal } from './components/QuickCompareModal';

const MODULE_ICONS: Partial<Record<ModuleId, React.ReactNode>> = {
  icc: <Activity className="w-4 h-4" />,
  tracheostomy: <Wind className="w-4 h-4" />,
  'ng-tube': <Utensils className="w-4 h-4" />,
  pigtail: <CircleDot className="w-4 h-4" />,
  epidural: <Syringe className="w-4 h-4" />,
};

function getInitialModuleId(): ModuleId {
  if (typeof window === 'undefined') return 'icc';
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('module') ?? params.get('device');
  const match = getModuleById(requested);
  return match ? match.id : 'icc';
}

function getInitialLanguageMode(): LanguageMode {
  if (typeof window === 'undefined') return 'plain';
  const stored = window.localStorage.getItem('nursing-atlas-lang');
  return stored === 'clinical' ? 'clinical' : 'plain';
}

export function App() {
  const initialModule = useMemo(() => {
    const id = getInitialModuleId();
    return getModuleById(id) ?? ALL_MODULES[0];
  }, []);

  const [languageMode, setLanguageMode] = useState<LanguageMode>(getInitialLanguageMode);
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>(initialModule.id);
  const [activePlateId, setActivePlateId] = useState<string>(initialModule.plates[0].id);
  const [activeTab, setActiveTab] = useState<StudyTab>('overview');
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [activeCallout, setActiveCallout] = useState<StateCallout | null>(null);
  const [cameraGoal, setCameraGoal] = useState<CameraFocusGoal | null>(null);
  const [isTourPlaying, setIsTourPlaying] = useState<boolean>(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [compareOpen, setCompareOpen] = useState<boolean>(false);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const activeModule = useMemo(
    () => getModuleById(activeModuleId) ?? ALL_MODULES[0],
    [activeModuleId]
  );

  const totalQuestions = useMemo(
    () => ALL_MODULES.reduce((sum, m) => sum + m.quiz.length, 0),
    []
  );

  const totalCorrect = useMemo(
    () =>
      ALL_MODULES.reduce(
        (sum, m) =>
          sum + m.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length,
        0
      ),
    [quizAnswers]
  );

  const highlightedLandmarkIds = useMemo(() => {
    if (activeStepIndex !== null) {
      return activeModule.operationSteps[activeStepIndex]?.highlightLandmarkIds ?? [];
    }
    if (activeScenarioId !== null) {
      return (
        activeModule.scenarios.find((s) => s.id === activeScenarioId)?.highlightLandmarkIds ?? []
      );
    }
    return [];
  }, [activeModule, activeStepIndex, activeScenarioId]);

  const applyStepFocus = useCallback(
    (idx: number) => {
      const step = activeModule.operationSteps[idx];
      if (!step) return;
      setActiveStepIndex(idx);
      setActiveScenarioId(null);
      setActivePlateId(step.plateId);
      setSelectedLandmarkId(step.highlightLandmarkIds[0] ?? null);
      setActiveCallout(step.stateCallout ?? null);
      setCameraGoal({
        plateId: step.plateId,
        focusX: step.focusX,
        focusY: step.focusY,
        zoom: step.zoom,
        nonce: Date.now(),
      });
    },
    [activeModule]
  );

  useEffect(() => {
    if (!isTourPlaying) return;
    const total = activeModule.operationSteps.length;
    if (total === 0) return;

    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        const nextIdx = prev === null ? 0 : (prev + 1) % total;
        const step = activeModule.operationSteps[nextIdx];
        if (step) {
          setActiveScenarioId(null);
          setActivePlateId(step.plateId);
          setSelectedLandmarkId(step.highlightLandmarkIds[0] ?? null);
          setActiveCallout(step.stateCallout ?? null);
          setCameraGoal({
            plateId: step.plateId,
            focusX: step.focusX,
            focusY: step.focusY,
            zoom: step.zoom,
            nonce: Date.now(),
          });
        }
        return nextIdx;
      });
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isTourPlaying, activeModule]);

  const handleSelectModule = (id: ModuleId) => {
    const mod = getModuleById(id);
    if (!mod) return;
    setActiveModuleId(mod.id);
    setActivePlateId(mod.plates[0].id);
    setSelectedLandmarkId(null);
    setActiveStepIndex(null);
    setActiveScenarioId(null);
    setActiveCallout(null);
    setCameraGoal(null);
    setIsTourPlaying(false);
    setMobileNavOpen(false);

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('device', mod.id);
      url.searchParams.delete('module');
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleChangePlate = (plateId: string) => {
    setIsTourPlaying(false);
    setActivePlateId(plateId);
    setActiveScenarioId(null);
    setActiveCallout(null);
    setSelectedLandmarkId((prev) => {
      if (!prev) return null;
      const lm = activeModule.landmarks.find((l) => l.id === prev);
      return lm && lm.plateId === plateId ? prev : null;
    });
  };

  const handleSelectLandmark = (landmark: AnatomyLandmark | null) => {
    setIsTourPlaying(false);
    if (!landmark) {
      setSelectedLandmarkId(null);
      return;
    }
    setSelectedLandmarkId(landmark.id);
    setActivePlateId(landmark.plateId);
    setActiveStepIndex(null);
    setActiveScenarioId(null);
    setCameraGoal({
      plateId: landmark.plateId,
      focusX: landmark.x,
      focusY: landmark.y,
      zoom: landmark.zoom ?? 1.85,
      nonce: Date.now(),
    });
  };

  const handleSelectStep = (idx: number) => {
    setIsTourPlaying(false);
    applyStepFocus(idx);
  };

  const handleSelectScenario = (scenario: ScenarioPreset) => {
    setIsTourPlaying(false);
    setActiveScenarioId(scenario.id);
    setActiveStepIndex(null);
    setActivePlateId(scenario.plateId);
    setSelectedLandmarkId(null);
    setActiveCallout(scenario.callout);
    setCameraGoal({
      plateId: scenario.plateId,
      focusX: scenario.focusX,
      focusY: scenario.focusY,
      zoom: scenario.zoom,
      nonce: Date.now(),
    });
  };

  const handleToggleTourPlay = () => {
    if (isTourPlaying) {
      setIsTourPlaying(false);
    } else {
      const startIdx = activeStepIndex !== null ? activeStepIndex : 0;
      applyStepFocus(startIdx);
      setIsTourPlaying(true);
    }
  };

  const handleResetView = () => {
    setIsTourPlaying(false);
    setSelectedLandmarkId(null);
    setActiveStepIndex(null);
    setActiveScenarioId(null);
    setActiveCallout(null);
    setCameraGoal({
      plateId: activePlateId,
      focusX: 50,
      focusY: 50,
      zoom: 1,
      nonce: Date.now(),
    });
  };

  const handleChangeLanguageMode = (mode: LanguageMode) => {
    setLanguageMode(mode);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('nursing-atlas-lang', mode);
    }
  };

  const handleAnswerQuiz = (questionId: string, optionIndex: number) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleResetModuleQuiz = () => {
    setQuizAnswers((prev) => {
      const next = { ...prev };
      activeModule.quiz.forEach((q) => {
        delete next[q.id];
      });
      return next;
    });
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#cbd5e1]">
      {/* Brand Header */}
      <div className="px-4 py-3.5 border-b border-[#e2e8f0] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-[#0f766e] text-white flex items-center justify-center shrink-0">
            <Stethoscope className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-[#0f172a] leading-tight">
              Nursing Visual Atlas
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

      {/* 5 Nursing Procedures List */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1.5" aria-label="Nursing procedures">
        <div className="px-1 pb-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
          <span>Procedures</span>
          <span className="font-mono">{ALL_MODULES.length}</span>
        </div>

        {ALL_MODULES.map((mod) => {
          const isActive = mod.id === activeModule.id;
          const modCorrect = mod.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
          const modAnswered = mod.quiz.filter((q) => quizAnswers[q.id] !== undefined).length;

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => handleSelectModule(mod.id)}
              className={`w-full text-left px-3 py-2.5 rounded-md border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-teal-50/85 border-[#0f766e] text-[#0f172a]'
                  : 'bg-transparent border-transparent text-[#334155] hover:bg-[#f8fafc] hover:border-[#e2e8f0]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={isActive ? 'text-[#0f766e]' : 'text-[#64748b]'}>
                    {MODULE_ICONS[mod.id]}
                  </span>
                  <span className="text-xs font-semibold truncate">
                    {resolveText(mod.shortName, languageMode)}
                  </span>
                </div>
                {modAnswered > 0 ? (
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded border shrink-0 ${
                      modCorrect === mod.quiz.length
                        ? 'bg-teal-100 text-[#0f766e] border-teal-300'
                        : 'bg-[#f1f5f9] text-[#475569] border-[#cbd5e1]'
                    }`}
                  >
                    {modCorrect}/{mod.quiz.length}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-0.5 text-[10px] text-[#64748b] shrink-0">
                    <Layers className="w-3 h-3" />
                    {mod.plates.length}
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[#64748b] mt-1 pl-6 truncate">
                {resolveText(mod.anatomicalRegion, languageMode)}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer Quick Compare + Quiz Progress */}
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
            Educational reference only. Always verify local hospital guidelines before clinical care.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col lg:flex-row bg-[#f1f5f9]">
      <header className="lg:hidden flex items-center justify-between px-3.5 py-2.5 bg-white border-b border-[#cbd5e1] shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="p-1.5 rounded-md border border-[#cbd5e1] text-[#0f172a] cursor-pointer shrink-0"
            aria-label="Open procedure selector"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#0f172a] truncate">
              {resolveText(activeModule.shortName, languageMode)}
            </div>
            <div className="text-[10px] text-[#64748b] truncate">
              {resolveText(activeModule.anatomicalRegion, languageMode)}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setCompareOpen(true)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#cbd5e1] text-xs font-medium text-[#0f172a] bg-[#f8fafc] cursor-pointer shrink-0"
        >
          <GitCompare className="w-3.5 h-3.5 text-[#0f766e]" />
          Compare
        </button>
      </header>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-68 max-w-[84vw] h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-slate-900/50"
            onClick={() => setMobileNavOpen(false)}
          />
        </div>
      )}

      <aside className="hidden lg:block w-[248px] shrink-0 h-full">
        {sidebarContent}
      </aside>

      <main className="flex-1 flex flex-col lg:flex-row min-w-0 min-h-0 overflow-hidden">
        <section className="h-[52vh] lg:h-full lg:flex-[1.35] min-w-0 min-h-0">
          <VisualMediaViewport
            module={activeModule}
            languageMode={languageMode}
            activePlateId={activePlateId}
            onChangePlate={handleChangePlate}
            selectedLandmarkId={selectedLandmarkId}
            highlightedLandmarkIds={highlightedLandmarkIds}
            onSelectLandmark={handleSelectLandmark}
            cameraGoal={cameraGoal}
            onResetView={handleResetView}
            activeStepIndex={activeStepIndex}
            onSelectStep={handleSelectStep}
            activeScenarioId={activeScenarioId}
            onSelectScenario={handleSelectScenario}
            activeCallout={activeCallout}
            onDismissCallout={() => setActiveCallout(null)}
            isTourPlaying={isTourPlaying}
            onToggleTourPlay={handleToggleTourPlay}
          />
        </section>

        <section className="flex-1 lg:flex-[1] min-w-0 min-h-0 h-full overflow-hidden">
          <ClinicalPanel
            module={activeModule}
            languageMode={languageMode}
            onChangeLanguageMode={handleChangeLanguageMode}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            selectedLandmarkId={selectedLandmarkId}
            onSelectLandmark={(lm) => handleSelectLandmark(lm)}
            activeStepIndex={activeStepIndex}
            onSelectStep={handleSelectStep}
            isTourPlaying={isTourPlaying}
            onToggleTourPlay={handleToggleTourPlay}
            quizAnswers={quizAnswers}
            onAnswerQuiz={handleAnswerQuiz}
            onResetModuleQuiz={handleResetModuleQuiz}
          />
        </section>
      </main>

      <QuickCompareModal
        open={compareOpen}
        languageMode={languageMode}
        onClose={() => setCompareOpen(false)}
        onJumpToModule={handleSelectModule}
      />
    </div>
  );
}

export default App;
