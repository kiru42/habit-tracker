# ADR 002 — API NestJS 12 en monolithe modulaire, frontières vérifiées par dependency-cruiser

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
Choix du porteur (`docs/choix.md`) : un module par capacité métier, une interface publique
par module, aucun import des internes d'un autre module. Une règle écrite n'est qu'une
suggestion ; elle doit être vérifiée par un outil dans la boucle de chaque story.

## Decision
- NestJS 12, généré par `nest new` (ESM, Vitest, oxlint), sans `@nestjs/observe` (service
  d'observabilité hébergé non choisi) ni les skills d'agent NestJS (la méthode a les siennes).
- `src/modules/<module>/` par capacité ; `src/modules/<module>/index.ts` est la seule entrée
  importable depuis l'extérieur du module.
- `dependency-cruiser` dans `pnpm lint` : `no-cross-module-internals`,
  `modules-only-through-index` et `no-circular`, en `severity: 'error'`.
- Découpage initial des modules : celui de `docs/choix.md` (auth, users, habits, scoring,
  groups, social, billing, reminders, realtime). Chaque module naît avec la première story qui
  en a besoin ; `social` passe le test de suppression à sa création.

## Considered options
- eslint-plugin-boundaries — rejeté : le générateur pose oxlint, pas ESLint ; ajouter ESLint
  pour une seule règle double l'outillage. dependency-cruiser tourne indépendamment du linter.
- Règle seulement documentée — rejeté : non vérifiée, donc non tenue.
- Microservices par module — voir ADR 001.

## Consequences
dependency-cruiser a besoin d'un TypeScript dont l'API compilateur existe (≤ 6 ou ≥ 7.1) :
la racine déclare `typescript` comme pair de dependency-cruiser (`pnpm.packageExtensions`),
sans quoi il n'analyse aucun fichier et passe au vert à tort (ADR 010).
