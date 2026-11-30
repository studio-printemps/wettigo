import { describe, expectTypeOf, it } from 'vitest';
import type {
  CandidateLayoutOptions,
  EventMode,
  PropositionLayoutOptions,
  TiptapDocument,
} from './index';

describe('contrat layout-options', () => {
  it('tranche conclusion à TiptapDocument | null | undefined sur PropositionLayoutOptions', () => {
    expectTypeOf<PropositionLayoutOptions['conclusion']>().toEqualTypeOf<
      TiptapDocument | null | undefined
    >();
    expectTypeOf<EventMode>().toEqualTypeOf<'in_person' | 'virtual' | 'hybrid'>();
    expectTypeOf<CandidateLayoutOptions>().toHaveProperty('engagements');
  });
});
