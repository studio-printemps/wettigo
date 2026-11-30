import { describe, expectTypeOf, it } from 'vitest';
import type { APIResource } from './index';

describe('contrat api', () => {
  it('enveloppe la ressource dans { data: T }', () => {
    expectTypeOf<APIResource<{ id: number }>>().toEqualTypeOf<{ data: { id: number } }>();
  });
});
