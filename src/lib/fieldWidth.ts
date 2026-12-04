import type { FieldWidth } from '../types';

/**
 * Grille de 12 colonnes partagée entre l'aperçu (`nemiscau`) et le rendu
 * public (`ungava`). La bascule est une container query (`@lg/form-grid`,
 * seuil 32rem / 512px) et non un breakpoint de viewport : le même viewport
 * héberge un rail étroit (diptyque, 22rem) et une carte large (motion), et en
 * embed c'est le conteneur du site hôte qui décide. Le conteneur est nommé
 * `form-grid` pour ne pas être confondu avec le `@container/field-group` de
 * shadcn, que les groupes imbriqués des champs `checkbox` redéclarent.
 *
 * Seuil `@lg` atteint par centered, references, vitrine, chaine (`max-w-xl`),
 * tribune, manifeste, motion et l'embed ; les rails de 22–24rem (diptyque,
 * convocation, encart, tract…) restent en une colonne.
 */
export const FORM_GRID_CLASS = '@container/form-grid grid grid-cols-12 gap-3';

/**
 * Classes littérales, jamais interpolées : Tailwind ne voit pas une classe
 * construite à l'exécution.
 */
const WIDTH_CLASSES: Record<FieldWidth, string> = {
  full: 'col-span-12',
  three_quarters: 'col-span-12 @lg/form-grid:col-span-9',
  two_thirds: 'col-span-12 @lg/form-grid:col-span-8',
  half: 'col-span-12 @lg/form-grid:col-span-6',
  third: 'col-span-12 @lg/form-grid:col-span-4',
  quarter: 'col-span-12 @lg/form-grid:col-span-3',
};

export const fieldWidthClass = (width?: FieldWidth): string =>
  WIDTH_CLASSES[width ?? 'full'] ?? WIDTH_CLASSES.full;
