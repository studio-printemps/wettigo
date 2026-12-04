import { describe, expect, it } from 'vitest';
import { CANDIDATE_ICONS } from './icons';

describe('CANDIDATE_ICONS', () => {
  it('contient des clés kebab-case uniques et non vides', () => {
    expect(CANDIDATE_ICONS.length).toBe(52);
    expect(new Set(CANDIDATE_ICONS).size).toBe(CANDIDATE_ICONS.length);
    for (const key of CANDIDATE_ICONS) {
      expect(key).toMatch(/^[a-z0-9-]+$/);
    }
  });
});
