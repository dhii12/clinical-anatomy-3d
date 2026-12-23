import React from 'react';
import {
  AlertOctagon,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Crosshair,
  HelpCircle,
  PlayCircle,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { AnatomyLandmark, DeviceModule } from '../types';

export type StudyTab = 'overview' | 'operate' | 'safety' | 'quiz';

interface ClinicalPanelProps {
  device: DeviceModule;
  activeTab: StudyTab;
  onChangeTab: (tab: StudyTab) => void;
  selectedLandmarkId: string | null;
  onSelectLandmark: (landmark: AnatomyLandmark) => void;
  activeStepIndex: number | null;
  onSelectStep: (idx: number) => void;
  quizAnswers: Record<string, number>;
  onAnswerQuiz: (questionId: string, optionIndex: number) => void;
  onResetDeviceQuiz: () => void;
}

export const ClinicalPanel: React.FC<ClinicalPanelProps> = ({
  device,
  activeTab,
  onChangeTab,
  selectedLandmarkId,
  onSelectLandmark,
  activeStepIndex,
  onSelectStep,
  quizAnswers,
  onAnswerQuiz,
  onResetDeviceQuiz,
}) => {
  const answeredCount = device.quiz.filter((q) => quizAnswers[q.id] !== undefined).length;
  const correctCount = device.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

  const tabs: { id: StudyTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'overview', label: 'Anatomy', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'operate', label: 'How It Works', icon: <PlayCircle className="w-3.5 h-3.5" /> },
    { id: 'safety', label: 'Key Points', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
    {
      id: 'quiz',
      label: 'Check',
      icon: <HelpCircle className="w-3.5 h-3.5" />,
      badge: answeredCount > 0 ? `${correctCount}/${device.quiz.length}` : undefined,
    },
  ];

  return (
    <div className="flex flex-col h-full bg-[#f8fafc] border-l border-[#cbd5e1]">
      {/* Compact Clinical Header */}
      <div className="px-5 pt-4 pb-3 bg-white border-b border-[#e2e8f0]">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#0f172a] leading-snug">{device.fullName}</h2>
            <p className="text-xs text-[#475569] mt-0.5">{device.subtitle}</p>
          </div>
        </div>

        {/* Clean 4-Tab Bar */}
        <div className="grid grid-cols-4 gap-1 mt-3.5 p-1 bg-[#f1f5f9] rounded-lg border border-[#e2e8f0]">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0f766e] border border-[#cbd5e1] shadow-xs'
                    : 'text-[#475569] hover:text-[#0f172a]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="font-mono text-[10px] px-1 py-0.2 rounded bg-teal-50 text-[#0f766e] border border-teal-200">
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
              <p className="text-sm text-[#334155] leading-relaxed">{device.whatIsIt}</p>
            </section>

            {/* Quick Clinical Specs Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {device.quickSpecs.map((spec) => (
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

            {/* Interactive 3D Landmarks List */}
            <section>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-[#0f172a]">
                  Interactive 3D Landmarks
                </h3>
                <span className="text-[11px] text-[#64748b]">Click to focus in 3D</span>
              </div>
              <div className="space-y-2">
                {device.landmarks.map((lm, index) => {
                  const isSelected = lm.id === selectedLandmarkId;
                  const dotColor =
                    lm.category === 'safety'
                      ? 'bg-rose-600'
                      : lm.category === 'device'
                      ? 'bg-sky-600'
                      : 'bg-teal-600';

                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => onSelectLandmark(lm)}
                      className={`w-full text-left rounded-lg border px-3 py-2.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-teal-50/70 border-[#0f766e]'
                          : 'bg-white border-[#e2e8f0] hover:border-[#94a3b8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-5 h-5 rounded text-[11px] font-mono font-semibold text-white inline-flex items-center justify-center shrink-0 ${dotColor}`}
                          >
                            {index + 1}
                          </span>
                          <span className="text-xs font-semibold text-[#0f172a]">{lm.label}</span>
                        </div>
                        <Crosshair className="w-3.5 h-3.5 text-[#64748b] shrink-0" />
                      </div>
                      <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                        {lm.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Primary Clinical Indications */}
            <section>
              <h3 className="text-sm font-semibold text-[#0f172a] mb-2">Primary Indications</h3>
              <ul className="bg-white border border-[#e2e8f0] rounded-lg divide-y divide-[#f1f5f9]">
                {device.indications.map((ind) => (
                  <li key={ind} className="px-3 py-2 text-xs text-[#334155] leading-relaxed flex gap-2">
                    <span className="text-[#0f766e] font-bold">·</span>
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Key Device Parts */}
            <section>
              <h3 className="text-sm font-semibold text-[#0f172a] mb-2">Key Device Components</h3>
              <div className="space-y-2">
                {device.components.map((comp) => (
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

        {/* TAB 2: HOW IT OPERATES (Synced 3D Step-by-Step Walkthrough) */}
        {activeTab === 'operate' && (
          <section className="space-y-3">
            <div className="bg-white border border-[#e2e8f0] rounded-lg px-3.5 py-2.5 text-xs text-[#475569]">
              Select any stage below to move the 3D camera directly to that anatomical view and activate the matching live simulation.
            </div>

            {device.operationSteps.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onSelectStep(idx)}
                  className={`w-full text-left rounded-lg border p-3.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-teal-50/75 border-[#0f766e]'
                      : 'bg-white border-[#e2e8f0] hover:border-[#94a3b8]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`w-6 h-6 rounded-md font-mono text-xs font-semibold inline-flex items-center justify-center shrink-0 mt-0.5 ${
                        isActive
                          ? 'bg-[#0f766e] text-white'
                          : 'bg-[#f1f5f9] text-[#334155] border border-[#cbd5e1]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-[#0f172a] leading-snug">
                        {step.title}
                      </h4>
                      <p className="text-xs text-[#334155] mt-1 leading-relaxed">{step.summary}</p>
                      <div className="mt-2 pt-2 border-t border-[#e2e8f0] text-xs text-[#475569] leading-relaxed">
                        <span className="font-semibold text-[#0f766e]">Mechanism &amp; Physiology: </span>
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
                <ClipboardCheck className="w-4 h-4 text-[#0f766e]" />
                <h3 className="text-sm font-semibold text-[#0f172a]">
                  Golden Rules to Remember
                </h3>
              </div>
              <div className="bg-white border border-[#e2e8f0] rounded-lg divide-y divide-[#f1f5f9]">
                {device.goldenRules.map((rule, i) => (
                  <div key={rule} className="px-3.5 py-2.5 flex items-start gap-2.5">
                    <span className="font-mono text-[11px] font-semibold text-[#0f766e] bg-teal-50 border border-teal-200 rounded px-1.5 py-0.5 shrink-0">
                      0{i + 1}
                    </span>
                    <p className="text-xs text-[#1e293b] leading-relaxed">{rule}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Routine Bedside Checks */}
            <section>
              <h3 className="text-sm font-semibold text-[#0f172a] mb-2">
                Routine Bedside Monitoring
              </h3>
              <div className="space-y-2">
                {device.routineChecks.map((check) => (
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
                {device.redFlags.map((flag) => (
                  <div
                    key={flag.title}
                    className="bg-rose-50/70 border border-rose-200 rounded-lg p-3.5"
                  >
                    <h4 className="text-xs font-bold text-[#9f1239]">{flag.title}</h4>
                    <p className="text-xs text-[#334155] mt-1 leading-relaxed">
                      <strong className="text-[#0f172a]">Recognize: </strong>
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
          </>
        )}

        {/* TAB 4: CLINICAL CHECK (QUIZ) */}
        {activeTab === 'quiz' && (
          <section className="space-y-4">
            <div className="flex items-center justify-between bg-white border border-[#e2e8f0] rounded-lg px-3.5 py-2.5">
              <div>
                <div className="text-xs font-semibold text-[#0f172a]">
                  Bedside Clinical Reasoning Check
                </div>
                <div className="text-[11px] text-[#64748b] mt-0.5">
                  Score: <span className="font-mono font-semibold text-[#0f766e]">{correctCount}/{device.quiz.length}</span> answered ({answeredCount} completed)
                </div>
              </div>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={onResetDeviceQuiz}
                  className="text-xs font-medium text-[#475569] hover:text-[#0f172a] border border-[#cbd5e1] rounded px-2.5 py-1 bg-[#f8fafc] cursor-pointer"
                >
                  Retry
                </button>
              )}
            </div>

            {device.quiz.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              const relatedLm = q.relatedLandmarkId
                ? device.landmarks.find((l) => l.id === q.relatedLandmarkId)
                : undefined;

              return (
                <div
                  key={q.id}
                  className="bg-white border border-[#e2e8f0] rounded-lg p-3.5 space-y-2.5"
                >
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#0f766e] bg-teal-50 border border-teal-200 rounded px-1.5 py-0.5 shrink-0">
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
                          optionStyle = 'bg-teal-50 border-[#0f766e] text-[#0f172a] font-medium';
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
                            <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0" />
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
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0f766e] hover:text-[#0d645d] cursor-pointer"
                        >
                          <Crosshair className="w-3.5 h-3.5" />
                          Inspect {relatedLm.label} in 3D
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
