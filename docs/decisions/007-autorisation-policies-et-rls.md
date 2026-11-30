# ADR 007 — Autorisation : policies @nestjs/authorization dans l'API, RLS en filet

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
Seule l'API lit la base, mais une requête qui oublie un filtre ne doit jamais exposer les
lignes d'un autre utilisateur ou d'un autre groupe. Le porteur avait choisi CASL + RLS
(`docs/choix.md`) ; NestJS 12 fournit `@nestjs/authorization`, couplé à l'ADR 006.

## Decision
- **Décision dans l'API** : `@nestjs/authorization`. Guard global en refus par défaut ;
  une classe `@Policy()` par module, à côté de ses données ; contrôle **sur l'instance**
  (`authorize(Policy, 'ability', user, record)`) dès qu'un objet précis est en jeu ; listes
  filtrées par un `WHERE` explicite. Installé par la story s02.
- **Filet dans PostgreSQL** : `ENABLE` et `FORCE ROW LEVEL SECURITY` sur chaque table à données
  utilisateur ; l'API se connecte avec `ht_app` (`NOBYPASSRLS`, non propriétaire) ; contexte
  `set_config('app.user_id', …, true)` au début de chaque transaction utilisateur ; sans
  contexte, rien ne passe.
- Les droits par acteur sont ceux de `docs/choix.md`.

## Considered options
- CASL (choix initial du porteur) — rejeté : fabrique d'`Ability`, guard et décorateurs à
  câbler à la main, alors que le paquet officiel les fournit et se branche sur l'ADR 006.
- RLS seul — rejeté : un refus RLS ne produit ni 403 ni message explicable.
- Autorisation API seule — rejeté : un filtre oublié fuit des données d'étudiants.

## Consequences
Chaque règle vit à deux endroits (policy et politique RLS). Prouver le filet demande des
tests qui interrogent la base avec `ht_app` sans passer par l'API : ils comptent dans le
`Test budget` de la story.
