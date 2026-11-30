<p align="center">
  <img src=".github/wettigo.svg" width="128" alt="">
</p>
<h1 align="center">wettigo</h1>

> *Toponyme jamésien — Le lac Wettigo, voisin du lac Nemiscau. Son nom évoque un portage entre les deux lacs, comme ce dépôt fait passer les contrats d'une app à l'autre, et une créature légendaire.*

Contrats d'API TypeScript partagés de Massif : la forme des réponses d'[`eastmain`](../eastmain), consommée par [`nemiscau`](../nemiscau) (CMS), [`ungava`](../ungava) (pages publiques) et [`yapeitso`](../yapeitso) (console admin). Le paquet exporte ses sources `.ts` telles quelles, sans étape de compilation, et ne contient que des types (`import type`).

---

## Stack technique

| Couche | Technologie |
|---|---|
| Langage | TypeScript 5.9 (`strict`, `noUncheckedIndexedAccess`) |
| Distribution | Dépendance git épinglée par tag (`github:studio-printemps/wettigo#vX.Y.Z`), dépôt public |
| Tests | Vitest 5 avec contrôle de types (`expectTypeOf`, `typecheck.enabled`) |
| CI | GitHub Actions : `npm ci`, `npm run typecheck`, `npm test` |

---

## Architecture

```text
wettigo/
├── package.json             # Export unique : `./types` → src/types/index.ts
└── src/types/
    ├── index.ts             # Réexporte tous les domaines
    ├── api.ts               # Enveloppe JSON `APIResource<T>`
    ├── billing.ts           # Forfaits et abonnements (`Plan`, `SubscriptionInfo`…)
    ├── compliance.ts        # Loi 25, RGPD, finalités, politique de confidentialité
    ├── form.ts              # Schémas, champs, conditions, pétitions (`FormSchema`, `Form`, `PetitionAction`…)
    ├── layout-options.ts    # Options de mise en page partagées (candidature, proposition, événement)
    ├── organization.ts      # Organisations, marque, profil, rôles
    ├── page.ts              # Pages, soumissions, statistiques
    ├── theme.ts             # `Layout` (les 17 valeurs d'eastmain) et thèmes
    ├── tiptap.ts            # Documents Tiptap (`TiptapDocument`, `TiptapNode`)
    └── user.ts              # Utilisateurs et invitations
```

Chaque domaine a son `*.spec.ts`, qui fige les points tranchés du contrat (ex. `Layout` sans `donation`, `Plan.is_featured` requis).

Ce qui **n'entre pas** ici : les types propres à une app (`UngavaLayout` et les formes `Rendered*` d'ungava, les `Admin*` de yapeitso), la logique et les composants.

---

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

Importer directement depuis `@studio-printemps/wettigo/types`, jamais par une réexportation depuis le `models.ts` d'une app : l'origine du type doit rester visible.

---

## Développement local

### Prérequis

- Node.js 24 et npm ≥ 10

### Commandes disponibles

| Commande | Description |
|---|---|
| `npm ci` | Installe les dépendances |
| `npm run typecheck` | Vérification TypeScript (`tsc --noEmit`) |
| `npm test` | Tests de types et unitaires (`vitest run`, contrôle de types activé) |

---

## Publication

Un contrat partagé se modifie **ici d'abord**, jamais dans une seule app :

1. modifier le type et son `*.spec.ts`, avec la ressource eastmain correspondante comme référence ;
2. monter la version dans `package.json` et `package-lock.json`, puis poser le tag (`v0.1.1`, `v0.2.0`…) ;
3. mettre à jour le tag dans la dépendance de chaque app, régénérer son lockfile, puis retirer le code local devenu inutile.

---

## Notes et liens pour les LLMs

- **Référence des contrats** : les ressources Laravel d'eastmain ([`../eastmain/app/Http/Resources`](../eastmain/app/Http/Resources)). Deux apps d'accord entre elles peuvent avoir tort toutes les deux.
- **Invariants** :
  - aucun `import` de valeur, aucun code exécutable : `import type` seulement, rien ne doit passer au runtime ;
  - pas de `dist` ni d'étape de build : les apps compilent les sources ;
  - ungava récupère le paquet par archive HTTPS (son image de build n'a pas git) : le dépôt doit rester public.
- **Dépôts frères** : [`eastmain`](../eastmain) (API Laravel) · [`nemiscau`](../nemiscau) (CMS Vue) · [`ungava`](../ungava) (pages publiques Nuxt) · [`la-rupert`](../la-rupert) (marketing & docs Nuxt) · [`yapeitso`](../yapeitso) (console admin Nuxt) · [`matagami`](../matagami) (infra Traefik/VPS).
