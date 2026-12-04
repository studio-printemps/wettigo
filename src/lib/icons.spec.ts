import { describe, expect, it } from 'vitest';
import { CANDIDATE_ICONS } from './icons';

const EXPECTED_ICON_KEYS = [
  'home',
  'building',
  'building-2',
  'map-pin',
  'bus',
  'bike',
  'car',
  'train-front',
  'tree-deciduous',
  'tree-pine',
  'leaf',
  'sprout',
  'flower-2',
  'recycle',
  'sun',
  'droplet',
  'wind',
  'mountain',
  'globe',
  'heart',
  'heart-handshake',
  'handshake',
  'users',
  'user',
  'baby',
  'graduation-cap',
  'book-open',
  'stethoscope',
  'shield',
  'scale',
  'gavel',
  'vote',
  'megaphone',
  'flag',
  'coins',
  'piggy-bank',
  'wallet',
  'briefcase',
  'hammer',
  'wrench',
  'lightbulb',
  'zap',
  'accessibility',
  'utensils',
  'palette',
  'music',
  'dumbbell',
  'calendar',
  'clock',
  'star',
  'target',
  'trophy',
].sort();

describe('CANDIDATE_ICONS', () => {
  it('fige les 52 clés kebab-case uniques attendues', () => {
    expect(new Set(CANDIDATE_ICONS).size).toBe(CANDIDATE_ICONS.length);
    for (const key of CANDIDATE_ICONS) {
      expect(key).toMatch(/^[a-z0-9-]+$/);
    }
    expect([...CANDIDATE_ICONS].sort()).toEqual(EXPECTED_ICON_KEYS);
  });
});
