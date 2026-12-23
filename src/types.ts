export type DeviceId = 'icc' | 'tracheostomy' | 'ng-tube' | 'pigtail' | 'epidural';

export type Vec3 = [number, number, number];

export type LandmarkCategory = 'anatomy' | 'device' | 'safety';

export interface AnatomyLandmark {
  id: string;
  label: string;
  shortTag: string;
  category: LandmarkCategory;
  position: Vec3;
  cameraPos: Vec3;
  cameraTarget: Vec3;
  description: string;
  clinicalPearl?: string;
}

export interface SimState {
  // Universal
  cutaway: number; // 0 (solid superficial tissues) to 1 (fully translucent / cutaway)

  // ICC
  iccPathology: 'pneumothorax' | 'effusion';
  iccBreathing: boolean;
  iccSafeTriangle: boolean;
  iccClamped: boolean;

  // Tracheostomy
  trachCuffInflated: boolean;
  trachInnerCannulaOut: boolean;
  trachAirflow: boolean;

  // NG Tube
  ngMode: 'feeding' | 'decompression';
  ngTracePath: boolean;
  ngShowPhCheck: boolean;

  // Pigtail
  pigtailLocked: boolean;
  pigtailTapOpen: boolean;

  // Epidural
  epiduralPhase: 0 | 1 | 2 | 3; // 0: anatomy, 1: needle in lig. flavum, 2: loss of resistance, 3: catheter & infusion
  epiduralBoneCutaway: boolean;
}

export const DEFAULT_SIM_STATE: SimState = {
  cutaway: 0.45,

  iccPathology: 'pneumothorax',
  iccBreathing: true,
  iccSafeTriangle: true,
  iccClamped: false,

  trachCuffInflated: true,
  trachInnerCannulaOut: false,
  trachAirflow: true,

  ngMode: 'feeding',
  ngTracePath: true,
  ngShowPhCheck: true,

  pigtailLocked: true,
  pigtailTapOpen: true,

  epiduralPhase: 3,
  epiduralBoneCutaway: true,
};

export interface OperationStep {
  id: string;
  stepNumber: number;
  title: string;
  summary: string;
  physiology: string;
  cameraPos: Vec3;
  cameraTarget: Vec3;
  highlightLandmarkIds: string[];
  simOverrides?: Partial<SimState>;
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

export interface DeviceModule {
  id: DeviceId;
  shortName: string;
  fullName: string;
  subtitle: string;
  anatomicalRegion: string;
  defaultCameraPos: Vec3;
  defaultCameraTarget: Vec3;
  whatIsIt: string;
  quickSpecs: { label: string; value: string }[];
  indications: string[];
  components: { name: string; role: string }[];
  landmarks: AnatomyLandmark[];
  operationSteps: OperationStep[];
  routineChecks: BedsideCheck[];
  goldenRules: string[];
  redFlags: RedFlagItem[];
  quiz: QuizQuestion[];
}
