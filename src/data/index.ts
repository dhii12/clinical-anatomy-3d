import { ClinicalModule, ModuleId } from '../types';
import { NURSING_MODULES } from './devices';

export { NURSING_MODULES } from './devices';

export const ALL_MODULES: ClinicalModule[] = [...NURSING_MODULES];

export const VALID_MODULE_IDS: ModuleId[] = ALL_MODULES.map((m) => m.id);

export function getModuleById(id: string | null | undefined): ClinicalModule | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}
