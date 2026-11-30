import { describe, expectTypeOf, it } from 'vitest';
import type { TiptapDocument, TiptapNode } from './index';

describe('contrat tiptap', () => {
  it('exige type: "doc" sur TiptapDocument et type: string sur TiptapNode', () => {
    expectTypeOf<TiptapDocument['type']>().toEqualTypeOf<'doc'>();
    expectTypeOf<TiptapNode['type']>().toEqualTypeOf<string>();
  });
});
