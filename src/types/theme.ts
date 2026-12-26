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
  | 'references';

/** Styles de thème qu'ungava sait dessiner (`App\Enums\ThemeStyle`). */
export type ThemeStyle =
  | 'tapage'
  | 'talon'
  | 'tete-affiche'
  | 'plein-cadre'
  | 'courtepointe'
  | 'decompte'
  | 'registre'
  | 'ralliement'
  | 'intercalaire'
  | 'terminus'
  | 'affiche-entiere'
  | 'classique';

/** Réglages d'un style : seulement ce que l'organisation a changé, le reste suit le défaut du thème. */
export type ThemeDesignOptions = {
  /** « Haut de page » : la couleur qui remplit l'ouverture. */
  hero?: 'background' | 'primary' | 'accent';
  /** « Taille des titres » : calme, forte ou très grande. */
  titleSize?: 'calm' | 'strong' | 'xl';
  /** « Style du formulaire » : carte, ouvert ou bloc. */
  form?: 'card' | 'open' | 'block';
  /** « Bordures » : fines ou épaisses, pour le style « classique ». */
  border?: 'thin' | 'thick';
};

/** Le style d'un thème et ses réglages (`App\Rules\ThemeDesign`). */
export type ThemeDesign = {
  version: 1;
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
