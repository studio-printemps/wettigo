import { describe, expect, it } from 'vitest';
import {
  bannerImageStyle,
  focalPosition,
  getMovableOverflow,
  normalizeFocal,
  normalizeZoom,
  stepBannerZoom,
} from './bannerImage';

describe('normalizeZoom', () => {
  it('defaults to 100 for null/undefined/NaN', () => {
    expect(normalizeZoom(null)).toBe(100);
    expect(normalizeZoom(undefined)).toBe(100);
    expect(normalizeZoom(NaN)).toBe(100);
  });

  it('clamps below 100', () => {
    expect(normalizeZoom(50)).toBe(100);
  });

  it('clamps above 300', () => {
    expect(normalizeZoom(400)).toBe(300);
    expect(normalizeZoom(500)).toBe(300);
  });

  it('rounds fractional values', () => {
    expect(normalizeZoom(150.7)).toBe(151);
  });

  it('passes through in-range values', () => {
    expect(normalizeZoom(150)).toBe(150);
  });

  it('accepts numeric strings from the API', () => {
    expect(normalizeZoom('150')).toBe(150);
    expect(normalizeZoom('')).toBe(100);
    expect(normalizeZoom('abc')).toBe(100);
  });
});

describe('normalizeFocal', () => {
  it('defaults to 50/50 for null', () => {
    expect(normalizeFocal(null, null)).toEqual({ x: 50, y: 50 });
  });

  it('preserves provided values', () => {
    expect(normalizeFocal(30, 70)).toEqual({ x: 30, y: 70 });
  });

  it('accepts values serialized as strings', () => {
    expect(normalizeFocal('30', '70')).toEqual({ x: 30, y: 70 });
    expect(normalizeFocal('', 'abc')).toEqual({ x: 50, y: 50 });
  });

  it('handles mixed null/number', () => {
    expect(normalizeFocal(null, 70)).toEqual({ x: 50, y: 70 });
    expect(normalizeFocal(30, undefined)).toEqual({ x: 30, y: 50 });
  });
});

describe('focalPosition', () => {
  it('defaults to center', () => {
    expect(focalPosition(null, null)).toBe('50% 50%');
  });

  it('formats provided values', () => {
    expect(focalPosition(30, 70)).toBe('30% 70%');
  });

  it('handles mixed null/number', () => {
    expect(focalPosition(null, 70)).toBe('50% 70%');
  });
});

describe('stepBannerZoom', () => {
  it('starts from 100 when current is null', () => {
    expect(stepBannerZoom(20, null)).toBe(120);
  });

  it('clamps to max when overshooting', () => {
    expect(stepBannerZoom(20, 290)).toBe(300);
  });

  it('clamps to min when undershooting', () => {
    expect(stepBannerZoom(-50, 100)).toBe(100);
  });

  it('steps within range', () => {
    expect(stepBannerZoom(10, 150)).toBe(160);
  });

  it('clamps to min when stepping down past it', () => {
    expect(stepBannerZoom(-10, 105)).toBe(100);
  });
});

describe('bannerImageStyle', () => {
  it('omits transform at 100% zoom', () => {
    expect(bannerImageStyle({ focalX: 30, focalY: 70, zoom: 100 })).toEqual({
      objectPosition: '30% 70%',
      transformOrigin: '30% 70%',
    });
  });

  it('applies scale above baseline', () => {
    expect(bannerImageStyle({ zoom: 150 })).toMatchObject({
      objectPosition: '50% 50%',
      transformOrigin: '50% 50%',
      transform: 'scale(1.5)',
    });
  });

  it('accepts focal point and zoom serialized as strings', () => {
    const style = bannerImageStyle({ focalX: '40', focalY: '60', zoom: '150' });
    expect(style.objectPosition).toBe('40% 60%');
    expect(style.transformOrigin).toBe('40% 60%');
    expect(style.transform).toBe('scale(1.5)');
  });

  it('falls back to 50%/50% when focals null with zoom', () => {
    const style = bannerImageStyle({ focalX: null, focalY: null, zoom: 200 });
    expect(style.objectPosition).toBe('50% 50%');
    expect(style.transformOrigin).toBe('50% 50%');
    expect(style.transform).toBe('scale(2)');
  });

  it('clamps zoom above 300', () => {
    expect(bannerImageStyle({ zoom: 500 }).transform).toBe('scale(3)');
  });

  it('omits transform when zoom is NaN', () => {
    expect(bannerImageStyle({ zoom: NaN }).transform).toBeUndefined();
  });
});

describe('getMovableOverflow', () => {
  it('returns zero for zero inputs', () => {
    expect(getMovableOverflow(0, 0, 0, 0)).toEqual({ x: 0, y: 0 });
  });

  it('returns zero when image fits exactly at zoom 100', () => {
    expect(getMovableOverflow(160, 90, 160, 90)).toEqual({ x: 0, y: 0 });
  });

  it('returns horizontal overflow for wide images', () => {
    const { x, y } = getMovableOverflow(100, 100, 200, 100);
    expect(x).toBeGreaterThan(0);
    expect(y).toBe(0);
  });

  it('returns vertical overflow for tall images', () => {
    const { x, y } = getMovableOverflow(100, 100, 100, 200);
    expect(x).toBe(0);
    expect(y).toBeGreaterThan(0);
  });

  it('opens pan on the matching axis when zoomed in', () => {
    expect(getMovableOverflow(160, 90, 160, 90, 100)).toEqual({ x: 0, y: 0 });
    const zoomed = getMovableOverflow(160, 90, 160, 90, 200);
    expect(zoomed.x).toBeCloseTo(80);
    expect(zoomed.y).toBeCloseTo(45);
  });

  it('scales existing overflow correctly when zoomed', () => {
    expect(getMovableOverflow(100, 100, 200, 100, 200).x).toBeCloseTo(150);
  });
});
