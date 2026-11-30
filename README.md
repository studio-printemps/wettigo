# `@studio-printemps/wettigo`

Contrats d’API TypeScript partagés de la plateforme Massif (`eastmain` → `nemiscau`, `ungava`, `yapeitso`), exportés directement en sources `.ts` (exports `import type` uniquement, sans étape de compilation).

## Règle d’évolution

**Un contrat partagé se modifie dans `wettigo`, puis on pose un nouveau tag** (ex. `v0.1.1`, `v0.2.0`) avant de mettre à jour la dépendance git dans les applications clientes. Ne jamais modifier un contrat uniquement dans une app.

## Utilisation

```json
{
  "dependencies": {
    "@studio-printemps/wettigo": "github:studio-printemps/wettigo#v0.1.0"
  }
}
```

```ts
import type { FormSchema, Layout, Organization, Page } from '@studio-printemps/wettigo/types';
```

## Contenu par domaine (`src/types/`)

- `api.ts` : enveloppe JSON `APIResource<T>`.
- `billing.ts` : forfaits et abonnements (`BillingInterval`, `SubscriptionStatus`, `Plan`, `SubscriptionDiscount`, `SubscriptionInfo`).
- `compliance.ts` : Loi 25, RGPD, finalités et politique de confidentialité (`GDPRCompliance`, `L25Compliance`, `GenericCompliance`, `ConsentPurpose`, `RetentionAnchor`, `PrivacyPolicyDocument`, etc.).
- `form.ts` : schémas, champs, conditions de visibilité, pétitions et accusés de réception (`FormSchema`, `Form`, `FormField`, `ConditionRule`, `PetitionAction`, `FormAutoReply`, `PrefabForm`, etc.).
- `layout-options.ts` : options de mise en page partagées (`EventMode`, `IconListItem`, `SocialProofItem`, `CandidateLayoutOptions`, `PropositionLayoutOptions`).
- `organization.ts` : organisations, marque, profil, sécurité et rôles (`Organization`, `NewOrganization`, `EditableOrganization`, `OrganizationBrand`, `OrganizationUser`, `RoleType`, etc.).
- `page.ts` : pages, soumissions et statistiques (`Page`, `NewPage`, `PageStatus`, `PageDelivery`, `PageSubmission`, `Stats`, `StatsParams`, etc.).
- `theme.ts` : mises en page officielles `eastmain` et thèmes (`Layout`, `Theme`, `NewTheme`, `UpdateTheme`, `PrefabTheme`).
- `tiptap.ts` : documents JSON ProseMirror/Tiptap (`TiptapDocument`, `TiptapNode`).
- `user.ts` : utilisateurs et invitations (`User`, `UserPreferences`, `UiState`, `Invitation`, `NewInvitationPayload`).

## Vérification locale

```bash
npm ci
npm run typecheck
npm test
```
