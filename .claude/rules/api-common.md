---
paths:
  - "**/apps/api/src/common/**"
---
# API common — helpers transverses

- Fonctions pures et utilitaires techniques uniquement (ex. `openapi-schema.ts`) : aucune règle métier, aucun accès base, aucune horloge lue en interne.
- N'importe jamais un module de `src/modules/` : `common` est en dessous des modules, jamais l'inverse.
- Un helper naît dans le module qui l'utilise ; il ne descend ici que lorsqu'un 2e module en a besoin. Jamais par anticipation.
- Un fichier par sujet, en kebab-case, imports relatifs terminés par `.js` (ESM).

Anchor: apps/api/src/common/openapi-schema.ts
