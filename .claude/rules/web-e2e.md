---
paths:
  - "**/apps/web/e2e/**"
---
# Web E2E — parcours Playwright

## Quoi
- Un spec = un parcours utilisateur, dans `apps/web/e2e/<parcours>.spec.ts`, seulement pour ce
  qu'aucun test unitaire ou d'intégration ne voit. Quoi tester et combien : skill `testing-doctrine`.
- Il asserte un effet vu de l'extérieur (URL atteinte, donnée persistée relue, classement qui
  bouge) ; un texte simplement visible n'est pas une assertion E2E.

## Comment
- Données : une fixture Playwright dans `e2e/fixtures/` crée l'utilisateur et ses données par les routes de l'API (`request`) et récupère le cookie de session. Jamais d'écriture directe en base ni de seed SQL ; l'interface ne sert qu'au parcours testé.
- Isolation : chaque test crée ses propres données (utilisateur unique) et ne dépend d'aucun autre (`fullyParallel`).
- Sélecteurs : `getByRole`, `getByLabel`, `getByText`. Jamais de `data-testid` ni de sélecteur CSS.
- Attente : uniquement par les assertions web-first (`await expect(...).toBeVisible()`) ; jamais de `waitForTimeout`.
- `retries` reste à 0 : un test instable est un défaut à corriger, pas à relancer.

## Pas ici
- Une matrice (rôles, viewports, routes en boucle) : la matrice des rôles vit dans `tests/access-policy.md`.
- Une règle métier ou un refus d'accès : côté API (`tests/api-domain.md`, `tests/api-integration.md`).
- Un affichage conditionnel d'un composant : `tests/web-component.md`.

## Cycle
- Un test d'acceptation se nomme `AC<n> — …`.
- Un test figé (listé dans `docs/tests/<id>.md`) n'est jamais modifié pendant le code ; un test
  jugé faux arrête le travail et se signale.
- `Test budget` se lit dans `AGENTS.local.md`. L'E2E n'est lancé qu'au ship (specs de la story
  + `E2E smoke`), jamais pendant le code ; un parcours au plus par story.

Anchor: apps/web/e2e/smoke.spec.ts
