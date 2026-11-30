# `@studio-printemps/wettigo`

Contrats TypeScript partagés de la plateforme Massif (exportés directement en sources `.ts`, sans étape de compilation).

## Utilisation

```json
{
  "dependencies": {
    "@studio-printemps/wettigo": "github:studio-printemps/wettigo#v0.0.1"
  }
}
```

```ts
import type { WettigoSocleMarker } from '@studio-printemps/wettigo/types';
```

## Vérification locale

```bash
npm ci
npm run typecheck
npm test
```
