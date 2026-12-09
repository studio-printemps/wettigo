import type { OrganizationCompliance } from './compliance';
import type { Invitation, User } from './user';

type RequiredKeys<T, K extends keyof T> = T & {
  [P in K]-?: T[P];
};

/** Paramètres visuels de marque partagés (`OrganizationResource::brandWithTheme`). */
export type Themable = {
  accent?: string;
  background?: string;
  primary?: string;
  radius?: number;
};

/** Version complète de `Themable`. */
export type OrganizationTheme = Required<Themable>;

/**
 * Cadrage du logo dans son cadre : `contain` (le logo entier, le défaut) ou
 * `cover` (le logo couvre le cadre, rogné au besoin autour du point focal).
 */
export type LogoFit = 'contain' | 'cover';

/** Bloc `brand` d'une organisation (`OrganizationResource` et `PublicPageResource`). */
export type OrganizationBrand = Themable & {
  logo_url?: string;
  css_variables?: Record<string, string>;
  logo_focal_point_x?: number;
  logo_focal_point_y?: number;
  logo_fit?: LogoFit;
};

/** Localisation d'une organisation (`OrganizationResource`). */
export type OrganizationLocalization = {
  country: string;
  state: string;
};

/** Profil d'une organisation (`OrganizationResource` / `StoreOrganizationRequest`). */
export type OrganizationProfile = {
  size: string;
  sector: string;
  website: string;
  phone: string;
  goals?: string[];
  first_goal?: string;
};

/** Réglages de sécurité d'une organisation (`OrganizationResource`). */
export type OrganizationSecurity = {
  two_factor_required?: boolean;
};

/** Rôle d'un membre dans une organisation (`RoleType` côté eastmain). */
export type RoleType = 'owner' | 'admin' | 'editor' | 'viewer';

/** Organisation renvoyée par `OrganizationResource`. */
export type Organization = {
  id: number;
  name: string;
  slug: string;
  base_domain: string;
  owner_id?: number;
  brand?: OrganizationBrand;
  brand_theme_id?: number | null;
  default_theme_id?: number | null;
  logo_media_id?: number | null;
  logo_url?: string | null;
  logo_focal_point_x?: number | null;
  logo_focal_point_y?: number | null;
  logo_fit?: LogoFit;
  compliance?: OrganizationCompliance;
  security?: OrganizationSecurity;
  embed_domains?: string[];
  contacts_default_for_new_pages?: boolean;
  localization?: OrganizationLocalization;
  profile?: OrganizationProfile;
  onboarding?: {
    needs_brand: boolean;
    needs_compliance: boolean;
  };
  draft_pages_count?: number;
  published_pages_count?: number;
  parent_id?: number | null;
  is_child?: boolean;
  children_count?: number;

  owner: User;
  parent?: Organization | null;
  children?: Organization[];
  members: OrganizationMember[];
  invitations: Invitation[];

  role?: RoleType;

  updated_by?: number | null;
  created_at: string;
  updated_at: string;
};

/** Charge utile de création d'une organisation (`StoreOrganizationRequest`). */
export type NewOrganization = Omit<
  Organization,
  'id' | 'slug' | 'base_domain' | 'owner' | 'members' | 'invitations' | 'created_at' | 'updated_at'
> & {
  owner?: User;
  members?: OrganizationMember[];
  invitations?: Invitation[];
};

/** Organisation avec sous-objets de réglages garantis présents pour édition. */
export type EditableOrganization = RequiredKeys<
  Organization,
  'localization' | 'compliance' | 'brand' | 'security'
>;

/** Pivot `organization_user` côté eastmain (`2026_02_21_000002_create_organization_user_table`). */
export type OrganizationUser = {
  id: number;
  user_id: number;
  organization_id: number;
  role_type: RoleType;
  created_at: string;
  updated_at: string;
  created_by: number;
  updated_by: number;

  user?: User;
  organization?: Organization;
  creator?: User;
  updator?: User;
};

/** Membre d'organisation avec son pivot `OrganizationUser`. */
export type OrganizationMember = User & { pivot: OrganizationUser };
