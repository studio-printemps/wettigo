import type { FormDisplay, Layout } from '../types';

/**
 * Affichage des sections que propose un layout quand le formulaire n'en fixe
 * pas (`settings.display`). Partagé entre `nemiscau` (éditeur) et `ungava`
 * (rendu public) pour que « selon la mise en page » annonce ce qui sera rendu.
 */
export const layoutDefaultDisplay = (
  layout: Layout | 'donation' | null | undefined
): FormDisplay => (layout === 'survey' ? 'stepped' : 'stacked');
