import { describe, expectTypeOf, it } from 'vitest';
import type { Layout, NewTheme, PrefabTheme, Theme, ThemeDesign, UpdateTheme, Page } from './index';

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

  it('porte le style sur Theme, PrefabTheme, les charges utiles et la copie de la page', () => {
    expectTypeOf<Theme['design']>().toEqualTypeOf<ThemeDesign | null | undefined>();
    expectTypeOf<PrefabTheme['design']>().toEqualTypeOf<Theme['design']>();
    expectTypeOf<NewTheme['design']>().toEqualTypeOf<Theme['design']>();
    expectTypeOf<UpdateTheme['design']>().toEqualTypeOf<Theme['design']>();
    expectTypeOf<Page['theme_snapshot']['design']>().toEqualTypeOf<Theme['design']>();
  });

  it('n’accepte que des styles et des réglages connus', () => {
    expectTypeOf<{ version: 1; style: 'tapage' }>().toExtend<ThemeDesign>();
    expectTypeOf<{ version: 1; style: 'fanions' }>().not.toExtend<ThemeDesign>();
    expectTypeOf<{ version: 1; style: 'tapage'; options: { hero: 'rouge' } }>().not.toExtend<ThemeDesign>();
  });
});
