---
paths:
  - "**/apps/api/src/modules/auth/access-policy.spec.ts"
---
# Tests — matrice des rôles (policies)

## Quoi
- **Seul lieu de la matrice des rôles** : visiteur, utilisateur, membre du groupe G, admin de
  G, membre d'un autre groupe × actions (habits d'autrui, classement, fil et membres de G,
  retirer un membre). Aucun autre fichier de test ne la rejoue.
- Les policies restent une par module, à côté de leurs données (ADR 007) ; ce fichier les
  exerce toutes, ligne par ligne de la matrice.
- Une story qui ajoute un rôle ou une action complète la matrice ici, et nulle part ailleurs.

## Comment
- Un seul fichier : `apps/api/src/modules/auth/access-policy.spec.ts`.
- Niveau intégration : vraie application (`setupApp(...)`) et vraie base de la sandbox, un
  utilisateur créé par rôle, l'effet attendu par action (accès, 403 ou 404). Le contrôle se
  fait sur l'instance (l'objet d'un autre utilisateur, d'un autre groupe), pas sur une liste vide.
- La matrice s'écrit en table (`it.each`) : une ligne = un rôle × une action, lisible d'un coup d'œil.

## Pas ici
- Le filet RLS sans l'API : `db-rls.md`.
- Les règles métier d'une action autorisée (seuil, unicité, départ d'un admin) :
  `api-domain.md` ou `api-integration.md`.

## Cycle
- Un test d'acceptation se nomme `AC<n> — …`.
- Un test figé (listé dans `docs/tests/<id>.md`) n'est jamais modifié pendant le code ; un test
  jugé faux arrête le travail et se signale.
- `Test budget` et `Test focused` se lisent dans `AGENTS.local.md`.
