export type DisciplineId = 'physio' | 'nursing';

export type LanguageMode = 'plain' | 'clinical';

export type LocalizedText = string | { plain: string; clinical: string };

export function resolveText(text: LocalizedText, mode: LanguageMode): string {
  return typeof text === 'string' ? text : text[mode];
}

export type ModuleId =
  | 'achilles-tendinosis'
  | 'icc'
  | 'tracheostomy'
  | 'ng-tube'
  | 'pigtail'
  | 'epidural';

export type LandmarkCategory = 'anatomy' | 'device' | 'safety';

export type CalloutTone = 'info' | 'warning' | 'danger' | 'success';

export interface VisualPlate {
  id: string;
  label: LocalizedText;
  shortLabel: LocalizedText;
  imageSrc: string;
  /** Optional drop-in MP4/WebM clip path if generated via Veo / external video later */
  videoSrc?: string;
  alt: string;
  caption: LocalizedText;
}

export interface AnatomyLandmark {
  id: string;
  plateId: string;
  label: LocalizedText;
  shortTag: LocalizedText;
  category: LandmarkCategory;
  /** Exact anatomical target dot coordinate (0–100%) on the 16:9 diagram */
  x: number;
  y: number;
  /** Outer-margin callout label anchor (0–100%) so labels never cover the anatomy */
  labelX: number;
  labelY: number;
  /** Which side of (labelX, labelY) the label extends toward ('left' = box extends left; 'right' = box extends right) */
  labelAlign: 'left' | 'right';
  /** Target camera zoom when focused (default ~1.85) */
  zoom?: number;
  description: LocalizedText;
  clinicalPearl?: LocalizedText;
}

export interface StateCallout {
  title: LocalizedText;
  detail: LocalizedText;
  tone: CalloutTone;
}

export interface OperationStep {
  id: string;
  stepNumber: number;
  title: LocalizedText;
  summary: LocalizedText;
  physiology: LocalizedText;
  plateId: string;
  focusX: number;
  focusY: number;
  zoom: number;
  highlightLandmarkIds: string[];
  stateCallout?: StateCallout;
}

export interface ScenarioPreset {
  id: string;
  label: LocalizedText;
  plateId: string;
  focusX: number;
  focusY: number;
  zoom: number;
  highlightLandmarkIds: string[];
  callout: StateCallout;
  isHazard?: boolean;
}

export interface BedsideCheck {
  title: LocalizedText;
  detail: LocalizedText;
}

export interface RedFlagItem {
  title: LocalizedText;
  presentation: LocalizedText;
  immediateAction: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  scenario: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  rationale: LocalizedText;
  relatedLandmarkId?: string;
}

export interface ClinicalModule {
  id: ModuleId;
  discipline: DisciplineId;
  badgeText?: string;
  shortName: LocalizedText;
  fullName: LocalizedText;
  subtitle: LocalizedText;
  anatomicalRegion: LocalizedText;
  whatIsIt: LocalizedText;
  plates: VisualPlate[];
  quickSpecs: { label: LocalizedText; value: LocalizedText }[];
  indicationsTitle?: LocalizedText;
  indications: LocalizedText[];
  componentsTitle?: LocalizedText;
  components: { name: LocalizedText; role: LocalizedText }[];
  landmarks: AnatomyLandmark[];
  operationSteps: OperationStep[];
  scenarios: ScenarioPreset[];
  routineChecksTitle?: LocalizedText;
  routineChecks: BedsideCheck[];
  goldenRules: LocalizedText[];
  redFlags: RedFlagItem[];
  quiz: QuizQuestion[];
  sources: string[];
}
