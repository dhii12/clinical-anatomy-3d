import React from 'react';
import {
  AlertOctagon,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Crosshair,
  HelpCircle,
  Pause,
  Play,
  PlayCircle,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { AnatomyLandmark, ClinicalModule } from '../types';

export type StudyTab = 'overview' | 'operate' | 'safety' | 'quiz';

interface ClinicalPanelProps {
  module: ClinicalModule;
  activeTab: StudyTab;
  onChangeTab: (tab: StudyTab) => void;
  selectedLandmarkId: string | null;
  onSelectLandmark: (landmark: AnatomyLandmark) => void;
  activeStepIndex: number | null;
  onSelectStep: (idx: number) => void;
  isTourPlaying: boolean;
  onToggleTourPlay: () => void;
  quizAnswers: Record<string, number>;
  onAnswerQuiz: (questionId: string, optionIndex: number) => void;
  onResetModuleQuiz: () => void;
}

export const ClinicalPanel: React.FC<ClinicalPanelProps> = ({
  module,
  activeTab,
  onChangeTab,
  selectedLandmarkId,
  onSelectLandmark,
  activeStepIndex,
  onSelectStep,
  isTourPlaying,
  onToggleTourPlay,
  quizAnswers,
  onAnswerQuiz,
  onResetModuleQuiz,
}) => {
  const isPhysio = module.discipline === 'physio';
  const answeredCount = module.quiz.filter((q) => quizAnswers[q.id] !== undefined).length;
  const correctCount = module.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

  const plateShortLabelMap = React.useMemo(() => {
    const map: Record<string, string> = {};
    module.plates.forEach((p) => {
      map[p.id] = p.shortLabel;
    });
    return map;
  }, [module.plates]);

  const accentText = isPhysio ? 'text-[#4338ca]' : 'text-[#0f766e]';
  const accentSoftBg = isPhysio
    ? 'bg-indigo-50/75 border-[#4f46e5]'
    : 'bg-teal-50/75 border-[#0f766e]';
  const accentBadge = isPhysio
    ? 'bg-indigo-50 text-[#4338ca] border-indigo-200'
    : 'bg-teal-50 text-[#0f766e] border-teal-200';
  const accentSolidBg = isPhysio ? 'bg-[#4f46e5] text-white' : 'bg-[#0f766e] text-white';

  const tabs: { id: StudyTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'overview', label: 'Anatomy', icon: <BookOpen className="w-3.5 h-3.5 shrink-0" /> },
    {
      id: 'operate',
      label: 'Steps',
      icon: <PlayCircle className="w-3.5 h-3.5 shrink-0" />,
    },
    { id: 'safety', label: 'Key Points', icon: <ShieldAlert className="w-3.5 h-3.5 shrink-0" /> },
    {
      id: 'quiz',
      label: 'Check',
      icon: <HelpCircle className="w-3.5 h-3.5 shrink-0" />,
      badge: answeredCount > 0 ? `${correctCount}/${module.quiz.length}` : undefined,
    },
  ];

  return (
    <div className="flex flex-col h-full bg-[#f8fafc] border-l border-[#cbd5e1]">
      {/* Compact Clinical Header */}
      <div className="px-5 pt-4 pb-3 bg-white border-b border-[#e2e8f0]">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${accentBadge}`}
              >
                {isPhysio ? 'Physiotherapy' : 'Nursing'}
              </span>
              <span className="text-[11px] text-[#64748b] font-medium">
                {module.anatomicalRegion}
              </span>
            </div>
            <h2 className="text-lg font-bold text-[#0f172a] leading-snug">{module.fullName}</h2>
            <p className="text-xs text-[#475569] mt-0.5">{module.subtitle}</p>
          </div>
        </div>

        {/* Clean 4-Tab Bar */}
        <div className="flex items-center gap-1 mt-3.5 p-1 bg-[#f1f5f9] rounded-lg border border-[#e2e8f0]">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1 py-1.5 px-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? `bg-white ${accentText} border border-[#cbd5e1] shadow-xs`
                    : 'text-[#475569] hover:text-[#0f172a]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`font-mono text-[10px] px-1 py-0.2 rounded border shrink-0 ${accentBadge}`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Independently Scrollable Tab Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        {/* TAB 1: OVERVIEW & ANATOMY */}
        {activeTab === 'overview' && (
          <>
            <section>
              <h3 className="text-sm font-semibold text-[#0f172a] mb-1.5">What is it?</h3>
              <p className="text-sm text-[#334155] leading-relaxed">{module.whatIsIt}</p>
            </section>

            {/* Quick Clinical Specs Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {module.quickSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="bg-white border border-[#e2e8f0] rounded-lg px-3 py-2.5"
                >
                  <div className="text-[11px] font-medium text-[#64748b]">{spec.label}</div>
                  <div className="text-xs font-semibold text-[#0f172a] mt-0.5 leading-snug">
                    {spec.value}
                  </div>
                </div>
              ))}
            </section>

            {/* Interactive Visual Landmarks List */}
            <section>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-[#0f172a]">
                  Interactive Visual Landmarks
                </h3>
                <span className="text-[11px] text-[#64748b]">Click to zoom on plate</span>
              </div>
              <div className="space-y-2">
                {module.landmarks.map((lm, index) => {
                  const isSelected = lm.id === selectedLandmarkId;
                  const dotColor =
                    lm.category === 'safety'
                      ? 'bg-rose-600'
                      : lm.category === 'device'
                      ? isPhysio
                        ? 'bg-indigo-600'
                        : 'bg-sky-600'
                      : 'bg-teal-600';

                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => onSelectLandmark(lm)}
                      className={`w-full text-left rounded-lg border px-3 py-2.5 transition-colors cursor-pointer ${
                        isSelected
                          ? accentSoftBg
                          : 'bg-white border-[#e2e8f0] hover:border-[#94a3b8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-5 h-5 rounded text-[11px] font-mono font-semibold text-white inline-flex items-center justify-center shrink-0 ${dotColor}`}
                          >
                            {index + 1}
                          </span>
                          <span className="text-xs font-semibold text-[#0f172a] truncate">
                            {lm.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[10px] font-medium text-[#64748b] bg-[#f1f5f9] border border-[#e2e8f0] rounded px-1.5 py-0.5">
                            {plateShortLabelMap[lm.plateId]}
                          </span>
                          <Crosshair className="w-3.5 h-3.5 text-[#64748b]" />
                        </div>
                      </div>
                      <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                        {lm.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Primary Indications / Risk Factors */}
            <section>
              <h3 className="text-sm font-semibold text-[#0f172a] mb-2">
                {module.indicationsTitle ?? 'Primary Indications'}
              </h3>
              <ul className="bg-white border border-[#e2e8f0] rounded-lg divide-y divide-[#f1f5f9]">
                {module.indications.map((ind) => (
                  <li
                    key={ind}
                    className="px-3 py-2 text-xs text-[#334155] leading-relaxed flex gap-2"
                  >
                    <span className={`${accentText} font-bold`}>·</span>
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Key Structures / Device Parts */}
            <section>
              <h3 className="text-sm font-semibold text-[#0f172a] mb-2">
                {module.componentsTitle ?? 'Key Device Components'}
              </h3>
              <div className="space-y-2">
                {module.components.map((comp) => (
                  <div
                    key={comp.name}
                    className="bg-white border border-[#e2e8f0] rounded-lg px-3 py-2.5"
                  >
                    <div className="text-xs font-semibold text-[#0f172a]">{comp.name}</div>
                    <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">{comp.role}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* TAB 2: HOW IT OPERATES / PATHOLOGY & REHAB WALKTHROUGH */}
        {activeTab === 'operate' && (
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2 bg-white border border-[#e2e8f0] rounded-lg px-3.5 py-2.5">
              <p className="text-xs text-[#475569] leading-snug">
                Click any stage to switch plates and zoom directly onto that clinical focus, or auto-play the guided walkthrough.
              </p>
              <button
                type="button"
                onClick={onToggleTourPlay}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold shrink-0 cursor-pointer transition-opacity hover:opacity-90 ${accentSolidBg}`}
              >
                {isTourPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play Tour</span>
                  </>
                )}
              </button>
            </div>

            {module.operationSteps.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onSelectStep(idx)}
                  className={`w-full text-left rounded-lg border p-3.5 transition-colors cursor-pointer ${
                    isActive
                      ? accentSoftBg
                      : 'bg-white border-[#e2e8f0] hover:border-[#94a3b8]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`w-6 h-6 rounded-md font-mono text-xs font-semibold inline-flex items-center justify-center shrink-0 mt-0.5 ${
                        isActive
                          ? accentSolidBg
                          : 'bg-[#f1f5f9] text-[#334155] border border-[#cbd5e1]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[#0f172a] leading-snug">
                          {step.title}
                        </h4>
                        <span className="text-[10px] font-medium text-[#64748b] bg-[#f1f5f9] border border-[#e2e8f0] rounded px-1.5 py-0.5 shrink-0">
                          {plateShortLabelMap[step.plateId]}
                        </span>
                      </div>
                      <p className="text-xs text-[#334155] mt-1 leading-relaxed">{step.summary}</p>
                      <div className="mt-2 pt-2 border-t border-[#e2e8f0] text-xs text-[#475569] leading-relaxed">
                        <span className={`font-semibold ${accentText}`}>
                          {isPhysio ? 'Clinical Physiology & Loading: ' : 'Mechanism & Physiology: '}
                        </span>
                        {step.physiology}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </section>
        )}

        {/* TAB 3: KEY CLINICAL POINTS & SAFETY */}
        {activeTab === 'safety' && (
          <>
            {/* Golden Rules */}
            <section>
              <div className="flex items-center gap-1.5 mb-2">
                <ClipboardCheck className={`w-4 h-4 ${accentText}`} />
                <h3 className="text-sm font-semibold text-[#0f172a]">
                  Golden Rules to Remember
                </h3>
              </div>
              <div className="bg-white border border-[#e2e8f0] rounded-lg divide-y divide-[#f1f5f9]">
                {module.goldenRules.map((rule, i) => (
                  <div key={rule} className="px-3.5 py-2.5 flex items-start gap-2.5">
                    <span
                      className={`font-mono text-[11px] font-semibold border rounded px-1.5 py-0.5 shrink-0 ${accentBadge}`}
                    >
                      0{i + 1}
                    </span>
                    <p className="text-xs text-[#1e293b] leading-relaxed">{rule}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Routine Monitoring / Physio Assessment */}
            <section>
              <h3 className="text-sm font-semibold text-[#0f172a] mb-2">
                {module.routineChecksTitle ?? 'Routine Bedside Monitoring'}
              </h3>
              <div className="space-y-2">
                {module.routineChecks.map((check) => (
                  <div
                    key={check.title}
                    className="bg-white border border-[#e2e8f0] rounded-lg px-3.5 py-2.5"
                  >
                    <div className="text-xs font-semibold text-[#0f172a]">{check.title}</div>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">{check.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Red Flags & Immediate Escalation */}
            <section>
              <div className="flex items-center gap-1.5 mb-2">
                <AlertOctagon className="w-4 h-4 text-[#e11d48]" />
                <h3 className="text-sm font-semibold text-[#9f1239]">
                  Red Flags &amp; Immediate Actions
                </h3>
              </div>
              <div className="space-y-2.5">
                {module.redFlags.map((flag) => (
                  <div
                    key={flag.title}
                    className="bg-rose-50/70 border border-rose-200 rounded-lg p-3.5"
                  >
                    <h4 className="text-xs font-bold text-[#9f1239]">{flag.title}</h4>
                    <p className="text-xs text-[#334155] mt-1 leading-relaxed">
                      <strong className="text-[#0f172a]">Recognise: </strong>
                      {flag.presentation}
                    </p>
                    <p className="text-xs text-[#881337] mt-1.5 pt-1.5 border-t border-rose-200/80 leading-relaxed">
                      <strong>Act now: </strong>
                      {flag.immediateAction}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Clinical References & Educational Notice */}
            <section className="bg-white border border-[#e2e8f0] rounded-lg p-3.5 space-y-2">
              <h3 className="text-xs font-semibold text-[#0f172a]">
                Evidence Base &amp; Clinical References
              </h3>
              <ul className="space-y-1 text-[11px] text-[#475569] leading-snug">
                {module.sources.map((src) => (
                  <li key={src} className="flex gap-1.5">
                    <span className="text-[#94a3b8]">•</span>
                    <span>{src}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[10px] text-[#64748b] pt-2 border-t border-[#f1f5f9] leading-relaxed">
                Educational study resource only — does not substitute for clinical judgement, local hospital protocols, or individualised patient assessment.
              </p>
            </section>
          </>
        )}

        {/* TAB 4: CLINICAL CHECK (QUIZ) */}
        {activeTab === 'quiz' && (
          <section className="space-y-4">
            <div className="flex items-center justify-between bg-white border border-[#e2e8f0] rounded-lg px-3.5 py-2.5">
              <div>
                <div className="text-xs font-semibold text-[#0f172a]">
                  {isPhysio
                    ? 'Physiotherapy Clinical Reasoning Check'
                    : 'Bedside Clinical Reasoning Check'}
                </div>
                <div className="text-[11px] text-[#64748b] mt-0.5">
                  Score:{' '}
                  <span className={`font-mono font-semibold ${accentText}`}>
                    {correctCount}/{module.quiz.length}
                  </span>{' '}
                  answered ({answeredCount} completed)
                </div>
              </div>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={onResetModuleQuiz}
                  className="text-xs font-medium text-[#475569] hover:text-[#0f172a] border border-[#cbd5e1] rounded px-2.5 py-1 bg-[#f8fafc] cursor-pointer"
                >
                  Retry
                </button>
              )}
            </div>

            {module.quiz.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              const relatedLm = q.relatedLandmarkId
                ? module.landmarks.find((l) => l.id === q.relatedLandmarkId)
                : undefined;

              return (
                <div
                  key={q.id}
                  className="bg-white border border-[#e2e8f0] rounded-lg p-3.5 space-y-2.5"
                >
                  <div className="flex items-start gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold border rounded px-1.5 py-0.5 shrink-0 ${accentBadge}`}
                    >
                      Q{qIdx + 1}
                    </span>
                    <p className="text-xs font-medium text-[#0f172a] leading-relaxed">
                      {q.scenario}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const isThisSelected = chosen === optIdx;
                      const isCorrectOpt = optIdx === q.correctIndex;
                      let optionStyle =
                        'bg-[#f8fafc] border-[#e2e8f0] text-[#334155] hover:border-[#94a3b8]';
                      if (answered) {
                        if (isCorrectOpt) {
                          optionStyle = isPhysio
                            ? 'bg-indigo-50 border-[#4f46e5] text-[#0f172a] font-medium'
                            : 'bg-teal-50 border-[#0f766e] text-[#0f172a] font-medium';
                        } else if (isThisSelected && !isCorrectOpt) {
                          optionStyle = 'bg-rose-50 border-[#e11d48] text-[#9f1239]';
                        } else {
                          optionStyle = 'bg-[#f8fafc] border-[#e2e8f0] text-[#94a3b8]';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onAnswerQuiz(q.id, optIdx)}
                          className={`w-full text-left px-3 py-2 rounded-md border text-xs leading-snug flex items-start gap-2 transition-colors cursor-pointer ${optionStyle}`}
                        >
                          <span className="font-mono text-[11px] font-semibold shrink-0 mt-0.5">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span className="flex-1">{opt}</span>
                          {answered && isCorrectOpt && (
                            <CheckCircle2 className={`w-4 h-4 ${accentText} shrink-0`} />
                          )}
                          {answered && isThisSelected && !isCorrectOpt && (
                            <XCircle className="w-4 h-4 text-[#e11d48] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <div className="mt-2 pt-2.5 border-t border-[#e2e8f0] space-y-2">
                      <p className="text-xs text-[#334155] leading-relaxed">
                        <strong className="text-[#0f172a]">Rationale: </strong>
                        {q.rationale}
                      </p>
                      {relatedLm && (
                        <button
                          type="button"
                          onClick={() => onSelectLandmark(relatedLm)}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium ${accentText} hover:underline cursor-pointer`}
                        >
                          <Crosshair className="w-3.5 h-3.5" />
                          Zoom to {relatedLm.label} on plate
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
};
