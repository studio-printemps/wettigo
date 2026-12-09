import { describe, expect, it } from 'vitest';
import { DEFAULT_LOGO_FIT, logoImageStyle, normalizeLogoFit } from './logoFit';

describe('normalizeLogoFit', () => {
  it('garde cover et contain', () => {
    expect(normalizeLogoFit('cover')).toBe('cover');
    expect(normalizeLogoFit('contain')).toBe('contain');
  });

  it('retombe sur contain pour une valeur absente ou inconnue', () => {
    expect(DEFAULT_LOGO_FIT).toBe('contain');
    expect(normalizeLogoFit(undefined)).toBe('contain');
    expect(normalizeLogoFit(null)).toBe('contain');
    expect(normalizeLogoFit('fill')).toBe('contain');
  });
});

describe('logoImageStyle', () => {
  it('contain ignore le point focal', () => {
    expect(logoImageStyle({ fit: 'contain', focalX: 10, focalY: 90 })).toEqual({
      objectFit: 'contain',
    });
    expect(logoImageStyle()).toEqual({ objectFit: 'contain' });
  });

  it('cover recadre autour du point focal, centré par défaut', () => {
    expect(logoImageStyle({ fit: 'cover', focalX: 30, focalY: '70' })).toEqual({
      objectFit: 'cover',
      objectPosition: '30% 70%',
    });
    expect(logoImageStyle({ fit: 'cover' })).toEqual({
      objectFit: 'cover',
      objectPosition: '50% 50%',
    });
  });
});
