/**
 * Point d'entrée des types partagés de `@studio-printemps/wettigo`.
 *
 * Type sentinelle conservé jusqu'à l'étape 2 (tranche suivante) car nemiscau,
 * ungava et yapeitso l'importent encore depuis la tranche 21.
 */
export type WettigoSocleMarker = {
  readonly version: '0.0.1';
};

export type * from './api';
export type * from './billing';
export type * from './compliance';
export type * from './form';
export type * from './layout-options';
export type * from './organization';
export type * from './page';
export type * from './theme';
export type * from './tiptap';
export type * from './user';
