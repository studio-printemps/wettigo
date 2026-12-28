import { describe, expect, it } from 'vitest';
import { IDENTITY_FIELD_TYPES, columnOf, isIdentityFieldType } from './identityColumn';

describe('columnOf', () => {
  it.each(IDENTITY_FIELD_TYPES)('le type %s dit sa colonne', (type) => {
    expect(columnOf({ type })).toBe(type);
  });

  it('lit l’ancien maps_to quand le champ est un texte', () => {
    expect(columnOf({ type: 'text', maps_to: 'postal_code' })).toBe('postal_code');
    expect(columnOf({ type: 'paragraph', maps_to: 'first_name' })).toBe('first_name');
  });

  it('le type l’emporte sur un maps_to qui le contredit', () => {
    expect(columnOf({ type: 'email', maps_to: 'phone' })).toBe('email');
  });

  it('un champ ordinaire n’a pas de colonne, même avec un format courriel', () => {
    expect(columnOf({ type: 'text' })).toBeNull();
    expect(columnOf({ type: 'select', maps_to: null })).toBeNull();
    expect(columnOf({ type: 'text', maps_to: 'inconnu' })).toBeNull();
  });
});

describe('isIdentityFieldType', () => {
  it('reconnaît les cinq types et rien d’autre', () => {
    expect(IDENTITY_FIELD_TYPES).toHaveLength(5);
    expect(isIdentityFieldType('email')).toBe(true);
    expect(isIdentityFieldType('text')).toBe(false);
    expect(isIdentityFieldType(undefined)).toBe(false);
  });
});
