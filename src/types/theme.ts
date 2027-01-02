import type { THEME_DESIGN_OPTIONS, THEME_DESIGN_VERSION, THEME_STYLES } from '../lib/themeDesign';

/** Slugs de mise en page officiels côté eastmain (`App\Enums\Layout`). */
export type Layout =
  | 'default'
  | 'centered'
  | 'split-left'
  | 'split-right'
  | 'motion'
  | 'tract'
  | 'chaine'
  | 'rendez-vous'
  | 'convocation'
  | 'encart'
  | 'survey'
  | 'manifeste'
  | 'diptyque'
  | 'tribune'
  | 'dossier'
  | 'vitrine'
  | 'references'
  | 'donation';

/** Styles de thème qu'ungava sait dessiner (`App\Enums\ThemeStyle`), dérivés de `THEME_STYLES` (`./lib`). */
export type ThemeStyle = (typeof THEME_STYLES)[number];

/** Une valeur permise d'un réglage, dérivée de `THEME_DESIGN_OPTIONS` (`./lib`). */
type ThemeDesignChoice<K extends keyof typeof THEME_DESIGN_OPTIONS> = (typeof THEME_DESIGN_OPTIONS)[K][number];

/** Réglages d'un style : seulement ce que l'organisation a changé, le reste suit le défaut du thème. */
export type ThemeDesignOptions = {
  /** « Haut de page » : la couleur qui remplit l'ouverture. */
  hero?: ThemeDesignChoice<'hero'>;
  /** « Taille des titres » : calme, forte ou très grande. */
  titleSize?: ThemeDesignChoice<'titleSize'>;
  /** « Style du formulaire » : carte, ouvert ou bloc. */
  form?: ThemeDesignChoice<'form'>;
  /** « Bordures » : fines ou épaisses, pour le style « classique ». */
  border?: ThemeDesignChoice<'border'>;
};

/** Le style d'un thème et ses réglages (`App\Rules\ThemeDesign`). */
export type ThemeDesign = {
  version: typeof THEME_DESIGN_VERSION;
  style: ThemeStyle;
  options?: ThemeDesignOptions;
};

/** Thème d'organisation renvoyé par `ThemeResource`. */
export type Theme = {
  id: number;
  organization_id: number;
  name: string;
  css_variables: Record<string, string> | null;
  tailwind_classes: Record<string, Record<string, string>> | null;
  /** `null` ou absent (API d'avant les styles) : le rendu d'origine. */
  design?: ThemeDesign | null;
  prefab_theme_id: number | null;
  created_by: number | null;
  updated_by: number | null;
  created_at: string;
  updated_at: string;
};

/** Charge utile de création d'un thème (`ThemeController::store`). */
export type NewTheme = Pick<Theme, 'name'> &
  Partial<Pick<Theme, 'css_variables' | 'tailwind_classes' | 'design'>>;

/** Charge utile de mise à jour d'un thème (`ThemeController::update`). */
export type UpdateTheme = Partial<NewTheme>;

/** Thème préfabriqué renvoyé par `PrefabThemeResource`. */
export type PrefabTheme = {
  id: number;
  name: string;
  slug: string;
  css_variables: Record<string, string> | null;
  tailwind_classes: Record<string, Record<string, string>> | null;
  /** `null` ou absent (API d'avant les styles) : le rendu d'origine. */
  design?: ThemeDesign | null;
  is_free: boolean;
  stripe_product_id: string | null;
  plan_feature_key: string | null;
  is_accessible: boolean;
  created_at: string;
  updated_at: string;
};
