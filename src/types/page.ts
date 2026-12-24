import type { ConsentPurpose, L25DataPurpose, L25DataPurposeEntry } from './compliance';
import type { Form } from './form';
import type { EventWhenFull } from './layout-options';
import type { Layout, Theme } from './theme';
import type { TiptapDocument } from './tiptap';

/** Statut de publication d'une page (`PageStatus` côté eastmain). */
export type PageStatus = 'draft' | 'published' | 'archived';

/** Mode de diffusion d'une page (`PageDelivery` côté eastmain). */
export type PageDelivery = 'hosted' | 'headless';

/** Famille de layout d'une page (`Layout::FAMILIES` côté eastmain). */
export type PageFamily = 'petition' | 'proposition' | 'candidate' | 'event' | 'survey' | 'form';

/**
 * Page épinglée telle que renvoyée par `PinnedPageResource`.
 * `id` est celui de la **page** (pas de l'enregistrement d'épinglage).
 */
export type PinnedPage = {
  id: number;
  name: string;
  title: string | null;
  slug: string;
  status: PageStatus;
  layout: Layout;
  family: PageFamily;
  position: number;
  pinned_at: string | null;
};

/** Attribution Unsplash d'une image de bannière (`PublicPageResource`). */
export type UnsplashAttribution = {
  photographer_name: string;
  photographer_url: string;
  unsplash_url: string;
};

/** Page renvoyée par `PageResource`. */
export type Page = {
  id: number;
  name: string;
  description?: string;
  slug: string;
  organization_id?: number;
  created_at?: string;
  updated_at?: string;
  published_at?: string;
  created_by?: number | null;
  updated_by?: number | null;
  status?: PageStatus;
  base_url: string;
  preview_url: string;
  public_url: string | null;
  blueprint?: string | null;
  data_purposes?: L25DataPurposeEntry[] | null;
  effective_data_purposes?: L25DataPurposeEntry[];
  data_purposes_inherited?: boolean;
  consent_purposes?: ConsentPurpose[];
  consent_language?: string;
  suggested_purposes?: { use_case: L25DataPurpose; role: 'secondary' }[];

  title?: string;
  body?: TiptapDocument;
  banner_image_url?: string | null;
  banner_image_media_id?: number | null;
  screenshot_media_id?: number | null;
  screenshot_url?: string | null;
  banner_focal_point_x?: number | null;
  banner_focal_point_y?: number | null;
  banner_image_zoom?: number | null;
  theme_name?: Theme['name'];
  theme_snapshot: {
    layout: Layout;
    css_variables: Theme['css_variables'];
    tailwind_classes: Theme['tailwind_classes'];
    design?: Theme['design'];
  };
  form_name?: Form['name'];
  form_snapshot: {
    button: Form['button'];
    language: Form['language'];
    sections: Form['sections'];
    settings: Form['settings'];
    confirmation_message: Form['confirmation_message'];
  };
  layout_options?: {
    [key: string]: unknown;
  };
  og?: {
    title?: string;
    description?: string;
    image_url?: string;
  };
  resolved_og?: {
    title: string;
    description: string;
    image_url: string;
    url: string;
    type: string;
    site_name: string;
    locale: string;
  };
  preview_token?: string;

  theme?: Theme;
  theme_id?: number | null;
  form_id?: number | null;
  custom_domain_id?: number | null;
  show_massif_credit?: boolean;
  test_mode?: boolean;
  closes_at?: string | null;
  closed_message?: string | null;
  is_closed?: boolean;
  /** Début et fin de l'événement en UTC, recopiés de `layout_options` ; `null` hors famille event. */
  event_starts_at?: string | null;
  event_ends_at?: string | null;
  /** Jauge de l'événement, `null` sans `layout_options.capacity`. */
  registration?: EventRegistration | null;
  /** Échéance datée d'une pétition (AAAA-MM-JJ), recopiée de `layout_options.deadline_date`. */
  deadline_on?: string | null;
  /** Tendance des soumissions réelles, présente quand la liste est demandée avec `trend=1`. */
  trend?: PageTrend;
  /** Chiffres d'une consultation, présents quand la liste est demandée avec `survey_stats=1`. */
  survey_stats?: SurveyListStats;
  delivery?: PageDelivery;
  intake_url?: string | null;
  intake_success_url?: string | null;
  intake_error_url?: string | null;

  submissions_count?: number;
  views_count?: number;
  conversion_rate?: number;
  is_pinned: boolean;
  form?: Form;
};

/** Charge utile de création d'une page (`PageController::store`). */
export type NewPage = Pick<
  Page,
  | 'name'
  | 'slug'
  | 'title'
  | 'body'
  | 'created_by'
  | 'updated_by'
  | 'organization_id'
  | 'form_id'
  | 'theme_id'
> & { page_layout?: Layout; theme_snapshot?: Page['theme_snapshot']; blueprint?: string };

/**
 * Tendance des soumissions réelles d'une page (`PageTrends`) : trente jours UTC,
 * du plus ancien à aujourd'hui, et les totaux des deux dernières semaines.
 */
export type PageTrend = {
  week: number;
  previous_week: number;
  series: number[];
};

/** Chiffres d'une consultation dans la liste des pages (`SurveyListStats`). */
export type SurveyListStats = {
  question_count: number;
  estimated_minutes: number;
  started: number;
  /** Soumissions réelles sur départs, `null` sans départ. */
  completion_rate: number | null;
  /** La question où l'on abandonne le plus, `null` sans abandon situé. */
  drop_off: {
    field_id: string;
    position: number | null;
    label: string | null;
    count: number;
    rate: number;
  } | null;
  /** Les trois thèmes qui étiquettent le plus de réponses libres. */
  themes: { name: string; color: number; count: number }[];
};

/** Jauge d'un événement (`Page::eventRegistration`). Le mode test n'y compte pas. */
export type EventRegistration = {
  capacity: number;
  registered: number;
  waitlisted: number;
  remaining: number;
  is_full: boolean;
  when_full: EventWhenFull;
};

/** Ce que la page publique dit de la jauge (`PublicPageResource::registration`). */
export type PublicEventRegistration = Pick<EventRegistration, 'remaining' | 'is_full' | 'when_full'>;

/** Rappel envoyé aux inscrit·es (`EventReminderController`). `sent_at` nul tant qu'il part. */
export type EventReminder = {
  id: number;
  subject: string;
  body: string;
  sent_count: number;
  skipped_count: number;
  sent_at: string | null;
  created_at: string;
};

/** Ligne de la liste de présence (`EventReminderController::attendance`). */
export type AttendanceEntry = Pick<
  PageSubmission,
  'id' | 'first_name' | 'last_name' | 'email' | 'phone' | 'created_at'
> & { waitlisted: boolean };

/** Soumission renvoyée par `PageSubmissionResource`. */
export type PageSubmission = {
  id: number;
  page_id: number;
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  postal_code?: string;
  created_at: string;
  created_via?: string | null;
  data?: Record<string, unknown> | null;
  metadata: {
    is_test?: boolean;
    [key: string]: unknown;
  };
  comments_count?: number;
  expires_at?: string | null;
  /** Inscription prise une fois la jauge de l'événement atteinte. */
  waitlisted?: boolean;
};

/** Charge utile d'une nouvelle soumission (`PageSubmissionController::store`). */
export type NewPageSubmission = Omit<PageSubmission, 'id' | 'page_id' | 'created_at'>;

/** Statistiques d'une page renvoyées par `StatsController`. */
export type Stats = {
  page_id: number;
  granularity: 'hour' | 'day' | 'week' | 'month';
  from: string;
  to: string;
  totals: {
    views: number;
    submissions: number;
    conversion_rate: number;
    avg_time_on_page: number | null;
    avg_scroll_depth: number | null;
    form_started: number;
    form_abandoned: number;
    form_engagement_rate: number;
  };
  series: {
    period: string;
    views: number;
    submissions: number;
    conversion_rate: number;
    avg_time_on_page: number | null;
    avg_scroll_depth: number | null;
    form_started: number;
    form_abandoned: number;
  }[];
  breakdown: {
    devices: Record<string, number>;
    countries: Record<string, number>;
    sources: Record<string, number>;
  };
};

/** Paramètres de requête pour `StatsController`. */
export type StatsParams = {
  from?: string;
  to: string;
  granularity: 'hour' | 'day' | 'week' | 'month';
};
