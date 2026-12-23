import { DeviceId } from '../../types';
import { BuiltAnatomyScene } from '../materials';
import { buildIccScene } from './buildIccScene';
import { buildTracheostomyScene } from './buildTracheostomyScene';
import { buildNgTubeScene } from './buildNgTubeScene';
import { buildPigtailScene } from './buildPigtailScene';
import { buildEpiduralScene } from './buildEpiduralScene';

export function buildDeviceScene(deviceId: DeviceId): BuiltAnatomyScene {
  switch (deviceId) {
    case 'icc':
      return buildIccScene();
    case 'tracheostomy':
      return buildTracheostomyScene();
    case 'ng-tube':
      return buildNgTubeScene();
    case 'pigtail':
      return buildPigtailScene();
    case 'epidural':
      return buildEpiduralScene();
  }
}
