import { describe, expectTypeOf, it } from 'vitest';
import type {
  Layout,
  NewTheme,
  PrefabTheme,
  Theme,
  ThemeDesign,
  ThemeDesignOptions,
  ThemeStyle,
  UpdateTheme,
  Page,
} from './index';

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

  it('accepte « classique » et ses bordures, refuse les autres', () => {
    expectTypeOf<{ version: 1; style: 'classique' }>().toExtend<ThemeDesign>();
    expectTypeOf<{ version: 1; style: 'classique'; options: { border: 'thin' } }>().toExtend<ThemeDesign>();
    expectTypeOf<{ version: 1; style: 'classique'; options: { border: 'thick' } }>().toExtend<ThemeDesign>();
    expectTypeOf<{ version: 1; style: 'classique'; options: { border: 'doubles' } }>().not.toExtend<ThemeDesign>();
    expectTypeOf<{ version: 2; style: 'classique' }>().not.toExtend<ThemeDesign>();

    // @ts-expect-error « doubles » n'est pas une bordure.
    const refuse: ThemeDesign = { version: 1, style: 'classique', options: { border: 'doubles' } };
    const accepte: ThemeDesign = { version: 1, style: 'classique', options: { border: 'thick' } };

    expectTypeOf(refuse).toEqualTypeOf<ThemeDesign>();
    expectTypeOf(accepte.options?.border).toEqualTypeOf<'thin' | 'thick' | undefined>();
  });

  it('garde la forme des types dérivés des constantes de ./lib', () => {
    expectTypeOf<ThemeStyle>().toEqualTypeOf<
      | 'tapage'
      | 'talon'
      | 'tete-affiche'
      | 'plein-cadre'
      | 'courtepointe'
      | 'decompte'
      | 'registre'
      | 'ralliement'
      | 'intercalaire'
      | 'terminus'
      | 'affiche-entiere'
      | 'classique'
      | 'depliant'
      | 'manchette'
      | 'isoloir'
      | 'marquise'
      | 'babillard'
      | 'macaron'
      | 'accroche-porte'
      | 'surimpression'
    >();
    expectTypeOf<ThemeDesignOptions>().toEqualTypeOf<{
      hero?: 'background' | 'primary' | 'accent';
      titleSize?: 'calm' | 'strong' | 'xl';
      form?: 'card' | 'open' | 'block';
      border?: 'thin' | 'thick';
    }>();
    expectTypeOf<ThemeDesign['version']>().toEqualTypeOf<1>();
  });
});
