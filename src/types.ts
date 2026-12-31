export type DisciplineId = 'physio' | 'nursing';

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
  label: string;
  shortLabel: string;
  imageSrc: string;
  /** Optional drop-in MP4/WebM clip path if generated via Veo / external video later */
  videoSrc?: string;
  alt: string;
  caption: string;
}

export interface AnatomyLandmark {
  id: string;
  plateId: string;
  label: string;
  shortTag: string;
  category: LandmarkCategory;
  /** Exact anatomical target dot coordinate (0–100%) on the 16:9 diagram */
  x: number;
  y: number;
  /** Outer-margin callout label anchor (0–100%) so labels never cover the anatomy */
  labelX: number;
  labelY: number;
  /** Which side of (labelX, labelY) the label extends toward ('left' = right-aligned box left of anchor; 'right' = left-aligned box right of anchor) */
  labelAlign: 'left' | 'right';
  /** Target camera zoom when focused (default ~1.85) */
  zoom?: number;
  description: string;
  clinicalPearl?: string;
}

export interface StateCallout {
  title: string;
  detail: string;
  tone: CalloutTone;
}

export interface OperationStep {
  id: string;
  stepNumber: number;
  title: string;
  summary: string;
  physiology: string;
  plateId: string;
  focusX: number;
  focusY: number;
  zoom: number;
  highlightLandmarkIds: string[];
  stateCallout?: StateCallout;
}

export interface ScenarioPreset {
  id: string;
  label: string;
  plateId: string;
  focusX: number;
  focusY: number;
  zoom: number;
  highlightLandmarkIds: string[];
  callout: StateCallout;
  isHazard?: boolean;
}

export interface BedsideCheck {
  title: string;
  detail: string;
}

export interface RedFlagItem {
  title: string;
  presentation: string;
  immediateAction: string;
}

export interface QuizQuestion {
  id: string;
  scenario: string;
  options: string[];
  correctIndex: number;
  rationale: string;
  relatedLandmarkId?: string;
}

export interface ClinicalModule {
  id: ModuleId;
  discipline: DisciplineId;
  badgeText?: string;
  shortName: string;
  fullName: string;
  subtitle: string;
  anatomicalRegion: string;
  whatIsIt: string;
  plates: VisualPlate[];
  quickSpecs: { label: string; value: string }[];
  indicationsTitle?: string;
  indications: string[];
  componentsTitle?: string;
  components: { name: string; role: string }[];
  landmarks: AnatomyLandmark[];
  operationSteps: OperationStep[];
  scenarios: ScenarioPreset[];
  routineChecksTitle?: string;
  routineChecks: BedsideCheck[];
  goldenRules: string[];
  redFlags: RedFlagItem[];
  quiz: QuizQuestion[];
  sources: string[];
}
