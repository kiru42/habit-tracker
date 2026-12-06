---
paths:
  - "**/apps/web/e2e/**"
---
# Web E2E — parcours Playwright

- Un spec = un parcours utilisateur, dans `apps/web/e2e/<parcours>.spec.ts`. Quoi tester et combien : skill `testing-doctrine`.
- Données : une fixture Playwright dans `e2e/fixtures/` crée l'utilisateur et ses données par les routes de l'API (`request`) et récupère le cookie de session. Jamais d'écriture directe en base ni de seed SQL ; l'interface ne sert qu'au parcours testé.
- Isolation : chaque test crée ses propres données (utilisateur unique) et ne dépend d'aucun autre (`fullyParallel`).
- Sélecteurs : `getByRole`, `getByLabel`, `getByText`. Jamais de `data-testid` ni de sélecteur CSS.
- Attente : uniquement par les assertions web-first (`await expect(...).toBeVisible()`) ; jamais de `waitForTimeout`.
- `retries` reste à 0 : un test instable est un défaut à corriger, pas à relancer.

Anchor: apps/web/e2e/smoke.spec.ts
