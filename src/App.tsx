import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  CircleDot,
  Dumbbell,
  Footprints,
  GitCompare,
  Layers,
  Menu,
  Stethoscope,
  Syringe,
  Utensils,
  Wind,
  X,
} from 'lucide-react';
import { ALL_MODULES, getModuleById, getModulesByDiscipline } from './data';
import {
  AnatomyLandmark,
  DisciplineId,
  ModuleId,
  ScenarioPreset,
  StateCallout,
} from './types';
import { CameraFocusGoal, VisualMediaViewport } from './components/VisualMediaViewport';
import { ClinicalPanel, StudyTab } from './components/ClinicalPanel';
import { QuickCompareModal } from './components/QuickCompareModal';

const MODULE_ICONS: Record<ModuleId, React.ReactNode> = {
  'achilles-tendinosis': <Footprints className="w-4 h-4" />,
  icc: <Activity className="w-4 h-4" />,
  tracheostomy: <Wind className="w-4 h-4" />,
  'ng-tube': <Utensils className="w-4 h-4" />,
  pigtail: <CircleDot className="w-4 h-4" />,
  epidural: <Syringe className="w-4 h-4" />,
};

function getInitialModuleId(): ModuleId {
  if (typeof window === 'undefined') return 'achilles-tendinosis';
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('module') ?? params.get('device');
  const match = getModuleById(requested);
  return match ? match.id : 'achilles-tendinosis';
}

export function App() {
  const initialModule = useMemo(() => {
    const id = getInitialModuleId();
    return getModuleById(id) ?? ALL_MODULES[0];
  }, []);

  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineId>(
    initialModule.discipline
  );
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

  const disciplineModules = useMemo(
    () => getModulesByDiscipline(activeDiscipline),
    [activeDiscipline]
  );

  const isPhysio = activeModule.discipline === 'physio';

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

  // Auto-advance guided storyboard tour every 6.5s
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
    setActiveDiscipline(mod.discipline);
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
      url.searchParams.set('module', mod.id);
      url.searchParams.delete('device');
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleSwitchDiscipline = (discipline: DisciplineId) => {
    setActiveDiscipline(discipline);
    const list = getModulesByDiscipline(discipline);
    if (list.length > 0 && activeModule.discipline !== discipline) {
      handleSelectModule(list[0].id);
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
      zoom: landmark.zoom ?? 1.9,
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
          <div
            className={`w-8 h-8 rounded-md text-white flex items-center justify-center shrink-0 transition-colors ${
              isPhysio ? 'bg-[#4f46e5]' : 'bg-[#0f766e]'
            }`}
          >
            {isPhysio ? (
              <Dumbbell className="w-4 h-4" />
            ) : (
              <Stethoscope className="w-4 h-4" />
            )}
          </div>
          <div>
            <h1 className="text-sm font-bold text-[#0f172a] leading-tight">
              Clinical Visual Atlas
            </h1>
            <p className="text-[11px] text-[#64748b]">Photorealistic Anatomy Guide</p>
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

      {/* Discipline Switcher: Physiotherapy vs Nursing */}
      <div className="px-3 pt-3 pb-2 border-b border-[#f1f5f9]">
        <div className="grid grid-cols-2 gap-1 p-1 bg-[#f1f5f9] rounded-lg border border-[#e2e8f0]">
          <button
            type="button"
            onClick={() => handleSwitchDiscipline('physio')}
            className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              activeDiscipline === 'physio'
                ? 'bg-white text-[#4338ca] border border-[#c7d2fe] shadow-xs'
                : 'text-[#475569] hover:text-[#0f172a]'
            }`}
          >
            <Dumbbell className="w-3.5 h-3.5" />
            <span>Physio</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchDiscipline('nursing')}
            className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              activeDiscipline === 'nursing'
                ? 'bg-white text-[#0f766e] border border-[#99f6e4] shadow-xs'
                : 'text-[#475569] hover:text-[#0f172a]'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Nursing</span>
          </button>
        </div>
      </div>

      {/* Modules List for Active Discipline */}
      <nav
        className="flex-1 overflow-y-auto p-3 space-y-1.5"
        aria-label="Clinical modules"
      >
        <div className="px-1 pb-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
          <span>
            {activeDiscipline === 'physio' ? 'Physiotherapy Modules' : 'Nursing Procedures'}
          </span>
          <span className="font-mono">{disciplineModules.length}</span>
        </div>

        {disciplineModules.map((mod) => {
          const isActive = mod.id === activeModule.id;
          const modCorrect = mod.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
          const modAnswered = mod.quiz.filter((q) => quizAnswers[q.id] !== undefined).length;
          const modIsPhysio = mod.discipline === 'physio';

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => handleSelectModule(mod.id)}
              className={`w-full text-left px-3 py-2.5 rounded-md border transition-colors cursor-pointer ${
                isActive
                  ? modIsPhysio
                    ? 'bg-indigo-50/85 border-[#4f46e5] text-[#0f172a]'
                    : 'bg-teal-50/85 border-[#0f766e] text-[#0f172a]'
                  : 'bg-transparent border-transparent text-[#334155] hover:bg-[#f8fafc] hover:border-[#e2e8f0]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={
                      isActive
                        ? modIsPhysio
                          ? 'text-[#4338ca]'
                          : 'text-[#0f766e]'
                        : 'text-[#64748b]'
                    }
                  >
                    {MODULE_ICONS[mod.id]}
                  </span>
                  <span className="text-xs font-semibold truncate">{mod.shortName}</span>
                </div>
                {modAnswered > 0 ? (
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded border shrink-0 ${
                      modCorrect === mod.quiz.length
                        ? modIsPhysio
                          ? 'bg-indigo-100 text-[#4338ca] border-indigo-300'
                          : 'bg-teal-100 text-[#0f766e] border-teal-300'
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
                {mod.anatomicalRegion}
              </div>
            </button>
          );
        })}

        {activeDiscipline === 'physio' && (
          <div className="mt-3 mx-0.5 rounded-lg bg-indigo-50/60 border border-indigo-200/80 p-3 space-y-1.5">
            <div className="text-[11px] font-semibold text-[#3730a3]">
              Physio Visual Tester
            </div>
            <p className="text-[11px] text-[#475569] leading-relaxed">
              Uses 3 high-resolution anatomical &amp; rehab plates with zoom-locked landmarks and an animated guided tour instead of blocky 3D meshes.
            </p>
            <button
              type="button"
              onClick={() => handleSwitchDiscipline('nursing')}
              className="text-[11px] font-semibold text-[#4338ca] hover:underline cursor-pointer"
            >
              View 5 upgraded Nursing modules →
            </button>
          </div>
        )}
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
          <GitCompare
            className={`w-3.5 h-3.5 ${isPhysio ? 'text-[#4f46e5]' : 'text-[#0f766e]'}`}
          />
          Compare All 6 Modules
        </button>

        <div className="px-1">
          <div className="flex items-center justify-between text-[11px] text-[#475569] mb-1">
            <span>Clinical Check Progress</span>
            <span
              className={`font-mono font-semibold ${
                isPhysio ? 'text-[#4338ca]' : 'text-[#0f766e]'
              }`}
            >
              {totalCorrect}/{totalQuestions}
            </span>
          </div>
          <div className="h-1.5 bg-[#e2e8f0] rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-200 ${
                isPhysio ? 'bg-[#4f46e5]' : 'bg-[#0f766e]'
              }`}
              style={{ width: `${Math.round((totalCorrect / totalQuestions) * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-[#64748b] mt-2 leading-snug">
            Educational reference only. Verify local hospital &amp; clinical practice guidelines before patient care.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col lg:flex-row bg-[#f1f5f9]">
      {/* Mobile Header Bar */}
      <header className="lg:hidden flex items-center justify-between px-3.5 py-2.5 bg-white border-b border-[#cbd5e1] shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="p-1.5 rounded-md border border-[#cbd5e1] text-[#0f172a] cursor-pointer shrink-0"
            aria-label="Open module selector"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#0f172a] truncate">
              {activeModule.shortName}
            </div>
            <div className="text-[10px] text-[#64748b] truncate">
              {isPhysio ? 'Physiotherapy' : 'Nursing'} · {activeModule.anatomicalRegion}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setCompareOpen(true)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#cbd5e1] text-xs font-medium text-[#0f172a] bg-[#f8fafc] cursor-pointer shrink-0"
        >
          <GitCompare
            className={`w-3.5 h-3.5 ${isPhysio ? 'text-[#4f46e5]' : 'text-[#0f766e]'}`}
          />
          Compare
        </button>
      </header>

      {/* Mobile Slide-Over Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-68 max-w-[84vw] h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-slate-900/50"
            onClick={() => setMobileNavOpen(false)}
          />
        </div>
      )}

      {/* Desktop Fixed Left Sidebar (256px) */}
      <aside className="hidden lg:block w-[256px] shrink-0 h-full">
        {sidebarContent}
      </aside>

      {/* Main Workspace: Photorealistic Visual Studio + Clinical Study Panel */}
      <main className="flex-1 flex flex-col lg:flex-row min-w-0 min-h-0 overflow-hidden">
        {/* Interactive Photorealistic Viewport (~58% width on desktop, top half on mobile) */}
        <section className="h-[48vh] lg:h-full lg:flex-[1.35] min-w-0 min-h-0">
          <VisualMediaViewport
            module={activeModule}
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

        {/* Clinical Explanation & Interactive Study Panel (~42% width on desktop) */}
        <section className="flex-1 lg:flex-[1] min-w-0 min-h-0 h-full overflow-hidden">
          <ClinicalPanel
            module={activeModule}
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

      {/* Side-by-side Comparison Reference Modal */}
      <QuickCompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        onJumpToModule={handleSelectModule}
      />
    </div>
  );
}

export default App;
