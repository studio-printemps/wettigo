import { describe, expectTypeOf, it } from 'vitest';
import type { Layout, NewTheme, PrefabTheme, Theme } from './index';

describe('contrat theme', () => {
  it('exclut donation de Layout (17 valeurs eastmain)', () => {
    expectTypeOf<'donation'>().not.toExtend<Layout>();
    expectTypeOf<'tract'>().toExtend<Layout>();
  });

  it('n’expose pas layout sur Theme, NewTheme et PrefabTheme', () => {
    expectTypeOf<'layout'>().not.toExtend<keyof Theme>();
    expectTypeOf<'layout'>().not.toExtend<keyof NewTheme>();
    expectTypeOf<'layout'>().not.toExtend<keyof PrefabTheme>();
  });
});
