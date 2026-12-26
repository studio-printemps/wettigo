import { describe, expect, it } from 'vitest';
import cases from '../contract/theme-design-cases.json';
import {
  checkThemeDesign,
  isThemeDesign,
  THEME_DESIGN_OPTIONS,
  THEME_DESIGN_VERSION,
  THEME_STYLES,
  type ThemeDesignCase,
} from './themeDesign';

const all = cases.cases as ThemeDesignCase[];
const valid = all.filter((c) => c.valid);
const invalid = all.filter((c): c is Extract<ThemeDesignCase, { valid: false }> => !c.valid);

describe('le fichier de cas partagé', () => {
  it('donne à chaque cas un nom unique', () => {
    const names = all.map((c) => c.name);

    expect(new Set(names).size).toBe(names.length);
  });

  it('couvre chaque style, chaque réglage et chaque valeur de réglage', () => {
    const designs = valid.map((c) => c.design as { style?: string; options?: Record<string, string> | null });

    for (const style of THEME_STYLES) {
      expect(designs.some((d) => d.style === style), `style ${style}`).toBe(true);
    }

    for (const [name, values] of Object.entries(THEME_DESIGN_OPTIONS)) {
      for (const value of values) {
        expect(designs.some((d) => d.options?.[name] === value), `${name} = ${value}`).toBe(true);
      }
    }
  });

  it('couvre chaque sorte de refus, avec sa raison', () => {
    expect(new Set(invalid.map((c) => c.error))).toEqual(new Set(['invalid', 'version', 'style', 'option']));

    for (const c of invalid) {
      expect(c.reason, c.name).not.toBe('');
    }
  });
});

describe('checkThemeDesign', () => {
  it.each(valid.map((c) => [c.name, c.design] as const))('accepte : %s', (_name, design) => {
    expect(checkThemeDesign(design)).toEqual({ valid: true });
    expect(isThemeDesign(design)).toBe(true);
  });

  it.each(invalid.map((c) => [c.name, c.design, c.error] as const))('refuse : %s', (_name, design, error) => {
    expect(checkThemeDesign(design)).toEqual({ valid: false, error });
    expect(isThemeDesign(design)).toBe(false);
  });

  it('refuse null et undefined : l\'appelant les traite avant (un thème sans style est valide)', () => {
    expect(checkThemeDesign(null)).toEqual({ valid: false, error: 'invalid' });
    expect(checkThemeDesign(undefined)).toEqual({ valid: false, error: 'invalid' });
  });

  it('ne se laisse pas prendre par les clés de Object.prototype', () => {
    const design = { version: THEME_DESIGN_VERSION, style: 'tapage', options: { constructor: 'x', toString: 'y' } };

    expect(checkThemeDesign(design)).toEqual({ valid: false, error: 'option' });
    expect(checkThemeDesign(JSON.parse('{"version":1,"style":"tapage","options":{"__proto__":"x"}}'))).toEqual({
      valid: false,
      error: 'option',
    });
  });
});
