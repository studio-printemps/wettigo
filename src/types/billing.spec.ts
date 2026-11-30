import { describe, expectTypeOf, it } from 'vitest';
import type { Plan, SubscriptionInfo } from './index';

describe('contrat billing', () => {
  it('exige tagline, is_featured et features: Record<string, boolean> sur Plan', () => {
    expectTypeOf<Plan['tagline']>().toEqualTypeOf<string | null>();
    expectTypeOf<Plan['is_featured']>().toEqualTypeOf<boolean>();
    expectTypeOf<Plan['features']>().toEqualTypeOf<Record<string, boolean>>();
  });

  it('expose trial_eligible et discount sur SubscriptionInfo', () => {
    expectTypeOf<SubscriptionInfo['trial_eligible']>().toEqualTypeOf<boolean>();
    expectTypeOf<SubscriptionInfo>().toHaveProperty('discount');
  });
});
