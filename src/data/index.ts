import { ClinicalModule, DisciplineId, ModuleId } from '../types';
import { PHYSIO_MODULES } from './physioModules';
import { NURSING_MODULES } from './devices';

export { PHYSIO_MODULES } from './physioModules';
export { NURSING_MODULES } from './devices';

export const ALL_MODULES: ClinicalModule[] = [
  ...PHYSIO_MODULES,
  ...NURSING_MODULES,
];

export const VALID_MODULE_IDS: ModuleId[] = ALL_MODULES.map((m) => m.id);

export function getModulesByDiscipline(discipline: DisciplineId): ClinicalModule[] {
  return ALL_MODULES.filter((m) => m.discipline === discipline);
}

export function getModuleById(id: string | null | undefined): ClinicalModule | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}
