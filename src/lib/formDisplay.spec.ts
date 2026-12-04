import { describe, expect, it } from 'vitest';
import { layoutDefaultDisplay } from './formDisplay';

describe('layoutDefaultDisplay', () => {
  it('propose stepped pour survey et stacked pour tous les autres layouts', () => {
    expect(layoutDefaultDisplay('survey')).toBe('stepped');
    expect(layoutDefaultDisplay('tract')).toBe('stacked');
    expect(layoutDefaultDisplay('donation')).toBe('stacked');
    expect(layoutDefaultDisplay(null)).toBe('stacked');
    expect(layoutDefaultDisplay(undefined)).toBe('stacked');
  });
});
