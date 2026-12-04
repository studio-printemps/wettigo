import { describe, expect, it } from 'vitest';
import type { FieldWidth } from '../types';
import { FORM_GRID_CLASS, fieldWidthClass } from './fieldWidth';

describe('fieldWidthClass', () => {
  it('pose la grille sur un conteneur nommé, distinct de celui de shadcn', () => {
    expect(FORM_GRID_CLASS).toBe('@container/form-grid grid grid-cols-12 gap-3');
  });

  it.each<[FieldWidth, string]>([
    ['full', 'col-span-12'],
    ['three_quarters', 'col-span-12 @lg/form-grid:col-span-9'],
    ['two_thirds', 'col-span-12 @lg/form-grid:col-span-8'],
    ['half', 'col-span-12 @lg/form-grid:col-span-6'],
    ['third', 'col-span-12 @lg/form-grid:col-span-4'],
    ['quarter', 'col-span-12 @lg/form-grid:col-span-3'],
  ])('%s → %s', (width, classes) => {
    expect(fieldWidthClass(width)).toBe(classes);
  });

  it('sans largeur, ou avec une valeur inconnue venue de l’API, retombe sur la pleine largeur', () => {
    expect(fieldWidthClass(undefined)).toBe('col-span-12');
    expect(fieldWidthClass('banana' as FieldWidth)).toBe('col-span-12');
  });
});
