import type { TiptapDocument } from './tiptap';

/** Opérateur de condition de visibilité (`SubmissionDataValidator`). */
export type ConditionOperator =
  | 'equals'
  | 'not_equals'
  | 'contains'
  | 'not_contains'
  | 'is_empty'
  | 'is_not_empty';

/** Règle de visibilité d'un champ ou d'une section (`SubmissionDataValidator`). */
export type ConditionRule = {
  field_id: string;
  operator: ConditionOperator;
  value?: string | boolean;
};

/** Condition de visibilité complète (`VisibilityCondition`). */
export type VisibilityCondition = {
  match: 'all' | 'any';
  rules: ConditionRule[];
};

/** Largeur d'un champ dans la grille du formulaire. */
export type FieldWidth = 'full' | 'three_quarters' | 'two_thirds' | 'half' | 'third' | 'quarter';

/** Base commune aux sections et champs de formulaire. */
export type FormElement = {
  id: string;
  visible_when?: VisibilityCondition;
  width?: FieldWidth;
};

/**
 * Annotation sémantique d'un champ texte vers les colonnes du contact/soumission.
 *
 * @deprecated Hérité : la colonne se dit désormais par le **type** du champ
 * (`IdentityField`). `maps_to` reste accepté en lecture le temps de la transition ;
 * `columnOf` (`@studio-printemps/wettigo/lib`) lit le type d'abord, puis lui.
 */
export type SemanticField = 'first_name' | 'last_name' | 'email' | 'phone' | 'postal_code';

/** Base d'une question de formulaire (`description` peut être `string` sur d'anciens formulaires). */
export type QuestionElement = FormElement & {
  description?: string | TiptapDocument | null;
};

/** Format restreint d'un champ texte court (`SubmissionDataValidator`). */
export type TextFormat = 'number' | 'email' | 'url';

/** Champ texte court ou paragraphe. */
export type TextField = QuestionElement & {
  type: 'text' | 'paragraph';
  label: string;
  required?: boolean;
  default_value?: string;
  /** @deprecated Dire la colonne par le type du champ (`IdentityField`). */
  maps_to?: SemanticField;
  format?: TextFormat | null;
  min_length?: number | null;
  max_length?: number | null;
};

/** Les types de champ d'identité : chacun remplit une colonne du même nom de la soumission ou du contact. */
export type IdentityFieldType = 'first_name' | 'last_name' | 'email' | 'phone' | 'postal_code';

/**
 * Champ d'identité (prénom, nom, courriel, téléphone, code postal). Le type porte la colonne et la
 * validation (courriel, téléphone, code postal), si bien qu'il n'a ni `format` ni `maps_to`.
 * Le type `email` reprend le littéral historique : il absorbe `maps_to: 'email'` et `format: 'email'`.
 */
export type IdentityField = QuestionElement & {
  type: IdentityFieldType;
  label: string;
  required?: boolean;
  default_value?: string;
  min_length?: number | null;
  max_length?: number | null;
};

/** Image attachée à une option de choix. */
export type FormOptionImage = {
  media_id: number;
  url: string;
  alt?: string | null;
};

/** Option de choix structurée avec image optionnelle. */
export type FormOptionObject = {
  value: string;
  image?: FormOptionImage | null;
};

/** Option d'un champ à choix (chaîne simple ou objet avec image). */
export type FormOption = string | FormOptionObject;

/** Champ à choix unique (`select` ou `radio`). */
export type ChoiceField = QuestionElement & {
  type: 'select' | 'radio';
  label: string;
  required?: boolean;
  options: FormOption[];
  default_value?: string;
  allow_other?: boolean;
};

/** Champ à choix multiples (`checkbox`). */
export type CheckboxField = QuestionElement & {
  type: 'checkbox';
  label: string;
  required?: boolean;
  options: FormOption[];
  default_value?: string[];
  min_selected?: number;
  max_selected?: number;
  allow_other?: boolean;
};

/** Champ interrupteur booléen (`switch`). */
export type SwitchField = QuestionElement & {
  type: 'switch';
  label: string;
  required?: boolean;
  default_value?: boolean;
};

/** Champ de classement d'options (`ranking`). */
export type RankingField = QuestionElement & {
  type: 'ranking';
  label: string;
  options: FormOption[];
  required?: boolean;
};

/** Style d'affichage d'une échelle de notation. */
export type RatingStyle = 'stars' | 'numbers' | 'emojis';

/** Configuration d'une échelle de notation (`RatingField`). */
export type RatingScale = {
  min: number;
  max: number;
  style: RatingStyle;
  min_label?: string;
  max_label?: string;
};

/** Champ d'évaluation (`rating`). */
export type RatingField = QuestionElement & {
  type: 'rating';
  label: string;
  required?: boolean;
  scope: 'question' | 'options';
  scale: RatingScale;
  options?: FormOption[];
};

/** Union de tous les types de champs d'un formulaire. */
export type FormField =
  | TextField
  | IdentityField
  | ChoiceField
  | CheckboxField
  | SwitchField
  | RankingField
  | RatingField;

/** Mode d'affichage des questions à l'intérieur d'une section pas-à-pas. */
export type SectionDisplay = 'together' | 'one_by_one';

/** Section d'un formulaire (`FormResource`). */
export type FormSection = FormElement & {
  title: string;
  description?: string | TiptapDocument | null;
  fields: FormField[];
  display?: SectionDisplay | null;
};

/** Action exécutée après la soumission d'un formulaire. */
export type FormAfterSubmitAction = 'message' | 'redirect' | 'reload' | 'hide_form';

/** Configuration post-soumission d'un formulaire. */
export type FormAfterSubmit = {
  action: FormAfterSubmitAction;
  redirect_url?: string | null;
  redirect_delay?: number | null;
};

/** Palier OpenNorth ciblé par une pétition (`PetitionEmailService`). */
export type OpenNorthLevel = 'federal_lower' | 'provincial_lower' | 'municipal_council';

/** Destinataire statique d'une pétition. */
export type PetitionRecipientStatic = {
  name: string;
  email: string;
};

/** Parti politique pour le ciblage de candidatures (`ElectionParty`). */
export type ElectionParty = {
  slug: string;
  name: string;
};

/** Portée du ciblage de candidatures d'une pétition. */
export type PetitionCandidateScope = 'all' | 'parties';

/** Configuration du ciblage de candidatures d'une pétition. */
export type PetitionRecipientCandidates = {
  enabled: boolean;
  scope: PetitionCandidateScope;
  parties?: string[];
};

/** Configuration du ciblage du registre d'élus d'une pétition. */
export type PetitionRecipientRegistry = {
  groups?: string[];
  roles?: string[];
  parties?: string[];
  assembly?: string | null;
};

/** Action pétition portée par `FormSettings.petition_action` (`PetitionEmailService` / `PublicPageResource`). */
export type PetitionAction = {
  enabled: boolean;
  subject: string;
  body: TiptapDocument;
  recipients?: {
    static?: PetitionRecipientStatic[];
    opennorth?: {
      levels?: OpenNorthLevel[];
    } | null;
    registry?: PetitionRecipientRegistry | null;
    candidates?: PetitionRecipientCandidates | null;
    fixed_assembly?: { name: string } | null;
  };
  confirmation?: {
    subject?: string;
    body?: TiptapDocument | string;
  } | null;
};

/** Accusé de réception automatique porté par `FormSettings.auto_reply` (`AutoReplyService`). */
export type FormAutoReply = {
  enabled: boolean;
  subject: string;
  body: TiptapDocument;
  reply_to?: string | null;
};

/** Mode d'affichage des sections d'un formulaire. */
export type FormDisplay = 'stacked' | 'stepped';

/** Réglages d'un formulaire (`FormResource::settings`). */
export type FormSettings = {
  after_submit?: FormAfterSubmit;
  petition_action?: PetitionAction | null;
  auto_reply?: FormAutoReply | null;
  display?: FormDisplay | null;
};

/** Schéma d'un formulaire (`FormResource` / `PublicPageResource::form`). */
export type FormSchema = {
  id: number;
  name: string;
  description?: string;
  button: string;
  sections: FormSection[];
  language: 'fr' | 'en';
  settings?: FormSettings | null;
  confirmation_message?: TiptapDocument | null;
};

/** Formulaire complet renvoyé par `FormResource`. */
export type Form = FormSchema & {
  organization_id: number;
  prefab_form_id?: number | null;
  created_by?: number | null;
  updated_by?: number | null;
  created_at: string;
  updated_at: string;
  fields_count?: number;
  html_page?: { id: number; intake_url: string | null; submissions_count: number } | null;
};

/** Charge utile de création d'un formulaire (`FormController::store`). */
export type NewForm = {
  name: string;
  description?: string;
  button?: string;
  sections?: FormSection[];
  language?: 'fr' | 'en';
  settings?: FormSettings | null;
  confirmation_message?: TiptapDocument | null;
};

/** Charge utile de mise à jour d'un formulaire (`FormController::update`). */
export type UpdateForm = Partial<NewForm>;

/** Formulaire préfabriqué renvoyé par `PrefabFormResource`. */
export type PrefabForm = {
  id: number;
  name: string;
  slug: string;
  description?: string;
  button: string;
  sections: FormSection[];
  is_free: boolean;
  is_default: boolean;
  stripe_product_id: string | null;
  plan_feature_key: string | null;
  is_accessible: boolean;
  fields_count?: number;
  user_story: {
    icon: string;
    name: string;
    description: string;
  };
  created_at: string;
  updated_at: string;
};
