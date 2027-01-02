import type { TiptapDocument } from './tiptap';

/** Mode d'un événement (`App\Enums\Layout::layoutOptionsRules`). */
export type EventMode = 'in_person' | 'virtual' | 'hybrid';

/**
 * Ce que fait un événement une fois sa jauge (`layout_options.capacity`)
 * atteinte : fermer les inscriptions ou les mettre en liste d'attente.
 */
export type EventWhenFull = 'close' | 'waitlist';

/** Élément répétable avec icône Lucide (`engagements` et `elements` dans `App\Enums\Layout`). */
export type IconListItem = {
  title: string;
  description: string;
  icon?: string;
};

/** Options de mise en page de la famille candidature (`manifeste`, `diptyque`, `tribune`). */
export type CandidateLayoutOptions = {
  candidate?: {
    first_name?: string;
    last_name?: string;
    role?: string;
    district?: string;
  };
  headings?: {
    engagements?: string;
    about?: string;
    contact?: string;
    candidate_eyebrow?: string;
    title_eyebrow?: string;
    slogan_eyebrow?: string;
  };
  engagements?: IconListItem[];
  contact?: {
    email?: string;
    phone?: string;
    address?: string;
    social?: Partial<
      Record<'facebook' | 'instagram' | 'twitter' | 'tiktok' | 'youtube' | 'linkedin', string>
    >;
  };
};

/** Élément de preuve sociale (`social_proof` dans `App\Enums\Layout`). */
export type SocialProofItem = {
  quote?: string;
  author?: string;
  role?: string;
  avatar?: string;
};

/** Options de mise en page de la famille proposition (`dossier`, `vitrine`, `references`). */
export type PropositionLayoutOptions = {
  headings?: {
    elements?: string;
    social_proof?: string;
  };
  elements?: IconListItem[];
  social_proof?: SocialProofItem[];
  conclusion?: TiptapDocument | null;
  show_momentum?: boolean;
};

/** Une somme suggérée sur une page de don : en dollars entiers, avec ce qu'elle permet de faire. */
export type DonationAmount = {
  value: number;
  impact?: string;
};

/** Options de mise en page du don (`donation`). Don mensuel et frais couverts : offerts si absents. */
export type DonationLayoutOptions = {
  cause_name?: string;
  amounts?: DonationAmount[];
  allow_monthly?: boolean;
  allow_fee_cover?: boolean;
};
