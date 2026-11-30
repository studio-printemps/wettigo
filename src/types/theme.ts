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

/** Thème d'organisation renvoyé par `ThemeResource`. */
export type Theme = {
  id: number;
  organization_id: number;
  name: string;
  css_variables: Record<string, string> | null;
  tailwind_classes: Record<string, Record<string, string>> | null;
  prefab_theme_id: number | null;
  created_by: number | null;
  updated_by: number | null;
  created_at: string;
  updated_at: string;
};

/** Charge utile de création d'un thème (`ThemeController::store`). */
export type NewTheme = Pick<Theme, 'name'> &
  Partial<Pick<Theme, 'css_variables' | 'tailwind_classes'>>;

/** Charge utile de mise à jour d'un thème (`ThemeController::update`). */
export type UpdateTheme = Partial<NewTheme>;

/** Thème préfabriqué renvoyé par `PrefabThemeResource`. */
export type PrefabTheme = {
  id: number;
  name: string;
  slug: string;
  css_variables: Record<string, string> | null;
  tailwind_classes: Record<string, Record<string, string>> | null;
  is_free: boolean;
  stripe_product_id: string | null;
  plan_feature_key: string | null;
  is_accessible: boolean;
  created_at: string;
  updated_at: string;
};
