---
paths:
  - "**/apps/web/src/**/*.test.tsx"
---
# Tests — composant web

## Quoi
- Presque rien : un composant de l'app n'a de test que s'il remplit les trois conditions de la
  skill `testing-doctrine` — il appartient à l'app (pas au design system), il porte une logique
  testée nulle part ailleurs (état, condition d'affichage, interaction), et son défaut casse un
  parcours clé.
- Cas prévus : permission de notification refusée → message d'absence de rappel (s18 AC4) ;
  liens CGU et confidentialité dans le pied de page public (s01 AC3).

## Comment
- Fichier `<composant>.test.tsx` à côté du composant, dans `apps/web/src/`.
- Vitest + Testing Library + jsdom ; rendu dans `createMemoryRouter` avec un loader fourni par
  le test. Exemple : `apps/web/src/pages/home/ui/home-page.test.tsx`.
- Requêtes accessibles (`getByRole`, `getByLabel`, `findByText`) ; ni réseau ni API réelle.

## Pas ici
- Un rendu de liste, une mise en page, une couleur : contrôle visuel (`UI check`), pas de test.
- Un parcours entre écrans ou un effet côté serveur : `web-e2e.md`.
- Une règle métier : côté API (`api-domain.md`, `api-integration.md`).

## Cycle
- Un test d'acceptation se nomme `AC<n> — …`.
- Un test figé (listé dans `docs/tests/<id>.md`) n'est jamais modifié pendant le code ; un test
  jugé faux arrête le travail et se signale.
- `Test budget` et `Test focused` se lisent dans `AGENTS.local.md`.
