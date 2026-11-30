/** Base légale RGPD (`ComplianceRules::rules`). */
export type GDPRLegalBasis =
  | 'consent'
  | 'contract'
  | 'legal_obligation'
  | 'vital_interest'
  | 'public_interest'
  | 'legitimate_interest';

/** Point d'ancrage du calendrier de rétention (`ComplianceRules::rules`). */
export type RetentionAnchor = 'submission_created' | 'page_archived' | 'manual';

/** Calendrier de rétention des soumissions (`ComplianceRules::rules`). */
export type RetentionSchedule = {
  duration: string;
  anchor: RetentionAnchor;
};

/** Bloc `compliance` d'une organisation soumise au RGPD (`OrganizationResource`). */
export type GDPRCompliance = {
  gdpr_dpo_name: string;
  gdpr_dpo_email: string;
  gdpr_legal_basis: GDPRLegalBasis[];
  retention_schedule: RetentionSchedule;
};

/** Cas d'usage de finalité Loi 25 (`ComplianceRules::USE_CASES`). */
export type L25DataPurpose =
  | 'support'
  | 'newsletter'
  | 'fundraising'
  | 'events'
  | 'volunteering'
  | 'awareness'
  | 'survey'
  | 'membership'
  | 'advocacy'
  | 'services'
  | 'custom';

/** Rôle d'une finalité (`ComplianceRules::dataPurposeRules`). */
export type DataPurposeRole = 'primary' | 'secondary';

/** Région d'hébergement des données (`ComplianceRules::rules`). */
export type DataHostingRegion = 'quebec' | 'canada' | 'us' | 'eu' | 'other' | 'unknown';

/** Entrée de finalité sur une organisation ou une page (`ComplianceRules::dataPurposeRules`). */
export type L25DataPurposeEntry = {
  use_case: L25DataPurpose;
  role: DataPurposeRole;
  third_party_name?: string | null;
  label?: string | null;
};

/** Bloc `compliance` Loi 25 (`OrganizationResource` / `ComplianceRules`). */
export type L25Compliance = {
  privacy_officer_name: string;
  privacy_officer_email: string;
  data_purposes: L25DataPurposeEntry[];
  retention_schedule: RetentionSchedule;
  hosting_region: DataHostingRegion;
};

/** Bloc `compliance` générique (`OrganizationResource` / `ComplianceRules`). */
export type GenericCompliance = {
  privacy_officer_name: string;
  privacy_officer_email: string;
  data_purposes: L25DataPurposeEntry[];
  retention_schedule: RetentionSchedule;
};

/** Finalité calculée par `ConsentPurposes::forPage` pour `PageResource` et `PublicPageResource`. */
export type ConsentPurpose = {
  key: string;
  role: DataPurposeRole;
  label: string;
};

/** Union des régimes de conformité supportés par `Organization.compliance`. */
export type OrganizationCompliance = GDPRCompliance | L25Compliance | GenericCompliance;

/** Section bilingue d'une politique de confidentialité (`PrivacyPolicyBuilder`). */
export type PrivacyPolicySection = {
  key: string;
  title: { en: string; fr: string };
  content: { en: string; fr: string };
};

/** Document complet renvoyé par `PrivacyPolicyController` / `PrivacyPolicyBuilder::build`. */
export type PrivacyPolicyDocument = {
  sections: PrivacyPolicySection[];
  frameworks: string[];
  generated_at: string;
  organization: string;
};
