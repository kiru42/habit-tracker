---
validated: yes
track: chore
---
# Plan — Chore docs-readme-adr-visual

Branch: `chore/docs-readme-adr-visual`

## Goal
Écrire le README du dépôt et l'ADR de la direction visuelle (critères 1 et 7 du livrable du jalon 04).

## Done when
- `README.md` à la racine : un lecteur qui n'a que le README installe le projet, démarre l'app
  (API + SPA) et lance tous les tests depuis un clone propre. Couvert, chaque fois avec la commande :
  les prérequis (Node ≥ 26 / `.nvmrc`, pnpm 10.18 via `packageManager`, Docker), l'installation,
  la copie des `.env.example` vers `.env.local`, `pnpm db:up`, `pnpm dev` avec les URL locales
  (API `http://localhost:3000/api/health`, SPA `http://localhost:5173`), l'installation de Chromium
  pour Playwright, `pnpm test:unit`, `pnpm test:int`, `pnpm test`, `pnpm e2e`, `pnpm typecheck`,
  `pnpm build`, plus des renvois vers `docs/` (PRD, architecture, ADR, design system, stratégie de tests).
  Aucun secret : seulement les valeurs locales déjà présentes dans les `.env.example`.
- Le README est suivi à la lettre dans un nouveau clone de la branche, dans le scratchpad (hors du dépôt) :
  chaque commande sort à 0, et `pnpm dev` répond `200` sur `/api/health` et sert la SPA. Chaque
  commande et son code de sortie sont notés dans `docs/verif/docs-readme-adr-visual.md`.
- `docs/decisions/012-direction-visuelle-bonbon.md` au format `templates/adr.md` (Status, Date
  2026-12-06, Scope framing ; Context, Decision, Considered options, Consequences).
  Il décrit la direction B « Bonbon » et écarte A « Carnet » et C « Jardin », chacune avec la raison
  **donnée par le porteur** (aucune raison inventée) :
  - A « Carnet » — trop sobre pour la cible : l'encouragement ne passe que par le ton, une validation
    ne donne pas assez envie de recommencer à des étudiants sur téléphone.
  - C « Jardin » — grille au lieu de liste : la grille de tuiles se lit moins vite qu'une liste au
    pouce et supporte mal les noms d'habit longs. Il renvoie vers
  `docs/design-system.md`, `docs/design/references.md` et `docs/design/directions/`.
- `docs/design-system.md`, section « Direction », renvoie vers l'ADR 012 (une ligne).

## Files
- `README.md` (nouveau)
- `docs/decisions/012-direction-visuelle-bonbon.md` (nouveau)
- `docs/design-system.md` (une ligne de renvoi)
- `docs/plans/docs-readme-adr-visual.md` (ce plan)

## Escalation check
- Code produit qui change de comportement : non
- Migration de schéma : non
- Autorisation : non
- Contrat d'API : non
- Règle métier : non
- Dépendance d'exécution ajoutée ou mise à jour : non

## Verification
Le README est vérifié en suivant ses étapes dans un clone propre : c'est exactement le
critère 7, et rien d'autre ne le prouve. Les tests et l'E2E y tournent parce que le README
promet qu'ils passent. L'ADR est relu par rapport au gabarit, et ses liens relatifs sont
vérifiés (`ls` de chaque cible).

## Tasks (ordered)
1. [x] Écrire `docs/decisions/012-direction-visuelle-bonbon.md` avec les raisons de rejet fournies.
2. [x] Ajouter le renvoi vers l'ADR 012 dans `docs/design-system.md` (section « Direction »).
3. [x] Écrire `README.md`.
4. [x] Commiter, cloner la branche dans le scratchpad, suivre le README à la lettre, noter chaque
       commande et son code de sortie dans `docs/verif/docs-readme-adr-visual.md`. Un écart
       → corriger le README et recommencer une fois.
