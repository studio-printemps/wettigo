import type { Organization, RoleType } from './organization';

/** Langue d'interface d'un utilisateur (`UserResource`). */
export type UserLanguage = 'fr' | 'en';

/** Préférence de thème d'affichage (`UserResource`). */
export type UserColorMode = 'dark' | 'light' | 'system';

/** Préférences utilisateur (`UserResource`). */
export type UserPreferences = {
  language?: UserLanguage;
  color_mode?: UserColorMode;
  analytics_consent?: boolean;
};

/** État d'interface persisté côté utilisateur (`UserResource`). */
export type UiState = {
  tutorial_completed?: boolean;
  first_steps_dismissed?: boolean;
};

/** Utilisateur renvoyé par `UserResource`. */
export type User = {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  created_at: string;
  avatar_url: string | null;
  preferences?: UserPreferences | null;
  ui_state?: UiState | null;
  two_factor_enabled?: boolean;
  two_factor_confirmed_at?: string | null;
  two_factor_setup_required?: boolean;

  organizations?: Organization[];
};

/** Invitation d'accès à une organisation (`InvitationResource`). */
export type Invitation = {
  id: number;
  token: string;
  email: string;
  role_type: RoleType;
  expires_at: string;
  accepted_at: string;
  created_at: string;
  sent_at?: string | null;
  organization?: Organization;
  invited_by?: User;
};

/** Charge utile de création d'invitation (`InvitationController::store`). */
export type NewInvitationPayload = {
  email: string;
  role_type: RoleType;
};
