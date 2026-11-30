import { describe, expectTypeOf, it } from 'vitest';
import type { WettigoSocleMarker } from './index';

describe('wettigo socle', () => {
  it('expose le type sentinelle WettigoSocleMarker', () => {
    expectTypeOf<WettigoSocleMarker>().toEqualTypeOf<{ readonly version: '0.0.1' }>();
  });
});
