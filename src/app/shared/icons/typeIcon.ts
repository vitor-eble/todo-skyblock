import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

import {
  faGem,
  faFire,
  faSkull,
  faFish,
  faWheatAwn,
} from '@fortawesome/free-solid-svg-icons';

export const tipoIcons: Record<string, IconDefinition> = {
  mining: faGem,
  blaze: faFire,
  eman: faSkull,
  fishing: faFish,
  farming: faWheatAwn,
};
