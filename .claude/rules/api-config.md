---
paths:
  - "**/apps/api/src/config/**"
  - "**/apps/api/.env.example"
---
# API config — environnement validé

- Toute variable lue par l'API est déclarée dans `envSchema` (`src/config/env.ts`) et dans `apps/api/.env.example`, avec une valeur locale d'exemple : jamais un secret réel.
- Lecture uniquement par `loadEnv()` : jamais `process.env` lu ailleurs dans `src/`, sauf `openapi.ts` (voir api-bootstrap). L'outillage hors `src/` (`drizzle.config.ts`, `scripts/`) lit ses propres variables.
- Validée une seule fois, au démarrage : une variable absente ou invalide fait échouer le boot, jamais la première requête. Le reste du code reçoit l'`Env` typé, sans re-valider.
- Une valeur par défaut seulement si elle est sûre en production ; sinon la variable est requise.

Anchor: apps/api/src/config/env.ts
