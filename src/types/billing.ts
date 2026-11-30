/** Périodicité de facturation Stripe (`SubscriptionController`). */
export type BillingInterval = 'monthly' | 'annual';

/** Statut d'abonnement Stripe (`SubscriptionController::status`). */
export type SubscriptionStatus =
  | 'active'
  | 'trialing'
  | 'past_due'
  | 'canceled'
  | 'incomplete'
  | 'incomplete_expired';

/** Forfait public renvoyé par `SubscriptionController::plans`. */
export type Plan = {
  slug: string;
  name: string;
  tagline: string | null;
  monthly_price: number;
  annual_price: number;
  annual_monthly_rate: number;
  limits: Record<string, unknown>;
  features: Record<string, boolean>;
  trial_days: number;
  is_featured: boolean;
};

/** Remise Stripe en cours (`SubscriptionController::status` / `StripeSubscriptionSnapshot`). */
export type SubscriptionDiscount = {
  code: string | null;
  name: string;
  percent_off: number | null;
  amount_off: number | null;
  currency: string | null;
  duration: 'once' | 'repeating' | 'forever';
  ends_at: string | null;
};

/** État d'abonnement d'une organisation (`SubscriptionController::status`). */
export type SubscriptionInfo = {
  on_trial: boolean;
  trial_ends_at: string | null;
  trial_eligible: boolean;
  subscribed: boolean;
  subscription_status: SubscriptionStatus | null;
  next_billing_date: string | null;
  plan: Pick<Plan, 'slug' | 'name' | 'limits' | 'features'> | null;
  has_write_access: boolean;
  plan_inherited_from: { id: number; name: string } | null;
  child_organization_overage: { unit_amount: number } | null;
  discount: SubscriptionDiscount | null;
};
