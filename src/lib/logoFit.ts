/**
 * Cadrage du logo de l'organisation (MAS-334), partagé entre l'aperçu de la
 * marque (`nemiscau`) et le rendu public (`ungava`).
 *
 * - `contain` : le logo entier dans son cadre. Le défaut : c'est le rendu de
 *   toutes les pages publiées avant le réglage.
 * - `cover` : le logo couvre le cadre, rogné au besoin autour du point focal.
 */

import type { LogoFit } from '../types/organization';
import { focalPosition } from './bannerImage';

export const LOGO_FITS: readonly LogoFit[] = ['contain', 'cover'];

export const DEFAULT_LOGO_FIT: LogoFit = 'contain';

/**
 * Le cadre d'un logo en `cover` : trois fois plus large que haut, comme
 * l'aperçu de la marque. En `contain`, le cadre suit la largeur du logo.
 */
export const LOGO_COVER_ASPECT_RATIO = 3;

/** Une valeur inconnue, absente ou d'une ancienne réponse retombe sur `contain`. */
export function normalizeLogoFit(value?: string | null): LogoFit {
  return value === 'cover' ? 'cover' : DEFAULT_LOGO_FIT;
}

export type LogoImageStyleInput = {
  fit?: string | null;
  focalX?: number | string | null;
  focalY?: number | string | null;
};

/**
 * Styles inline de l'image du logo. Le point focal ne compte qu'en `cover` :
 * un logo entier n'a rien à recentrer.
 */
export function logoImageStyle(input: LogoImageStyleInput = {}): Record<string, string> {
  if (normalizeLogoFit(input.fit) === 'contain') {
    return { objectFit: 'contain' };
  }

  return { objectFit: 'cover', objectPosition: focalPosition(input.focalX, input.focalY) };
}
