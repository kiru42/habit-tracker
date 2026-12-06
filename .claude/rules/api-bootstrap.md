---
paths:
  - "**/apps/api/src/main.ts"
  - "**/apps/api/src/app.setup.ts"
  - "**/apps/api/src/app.module.ts"
  - "**/apps/api/src/openapi.ts"
---
# API bootstrap — démarrage et configuration globale

- Toute configuration globale (préfixe, pipe, CORS, helmet, interceptor) se pose dans `setupApp()` (`app.setup.ts`), et nulle part ailleurs : serveur, tests et contrat se comportent pareil.
- `main.ts` : `loadEnv()`, `setupApp(...)`, `listen`. Rien d'autre : ni logique, ni configuration HTTP.
- Validation : le `StandardSchemaValidationPipe` global applique les schémas Zod des routes. Erreurs : aucun filtre d'exception global ; les exceptions Nest levées par les modules suffisent.
- `app.module.ts` importe `DbModule` et l'`index.ts` de chaque module, jamais un fichier interne.
- `openapi.ts` écrit le contrat sans base : seul fichier de `src/` autorisé à poser une valeur factice dans `process.env`.

Anchor: apps/api/src/app.setup.ts
