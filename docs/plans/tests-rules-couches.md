---
validated: yes
track: chore
---
# Plan — Chore tests-rules-couches

Branch: `chore/tests-rules-couches`

## Goal
Une rule de test par couche réelle dans `.claude/rules/tests/`, aux globs disjoints, alignée
sur les décisions du membre : domaine pur sans mock, intégration seulement quand SQL l'exige,
suffixes `*.unit.spec.ts` / `*.int.spec.ts`.

## Done when
- 5 nouvelles rules dans `.claude/rules/tests/` : `api-domain.md` (`**/apps/api/src/modules/**/*.unit.spec.ts`),
  `api-integration.md` (`**/apps/api/src/modules/**/*.int.spec.ts`), `access-policy.md`
  (`**/apps/api/src/modules/auth/access-policy.spec.ts`), `db-rls.md` (`**/apps/api/src/db/**/*.spec.ts`),
  `web-component.md` (`**/apps/web/src/**/*.test.tsx`). Aucun fichier de test existant ou
  prévu dans `strategie.md` n'est couvert par deux de ces globs ni par `web-e2e.md`.
- Chacune des 6 rules de couche (les 5 + `web-e2e.md`) a trois rubriques « Quoi », « Comment »,
  « Pas ici », et se termine par le même rappel de cycle : nommage `AC<n> — …`, test figé non
  modifié pendant le code (un test jugé faux arrête le travail), `Test budget` et `Test focused`
  lus dans `AGENTS.local.md` (E2E : lancé au ship seulement, un parcours au plus par story).
- `access-policy.md` dit qu'il est le seul lieu de la matrice des rôles ; `db-rls.md` et
  `api-integration.md` disent qu'ils ne la testent pas.
- `strategie.md` : chaque ligne de « Règles à protéger » porte le niveau et le nom de fichier
  avec le bon suffixe ; webhook signature (s14 AC3), refus sans CGU (s02 AC2) et seuil des
  3 habits (s13) passent en unitaire ; la concurrence du seuil reste en intégration ; le
  mot de passe jamais en clair reste en intégration ; la table « Niveaux » cite les suffixes.
- `apps/api/src/modules/health/health.spec.ts` renommé `health.int.spec.ts` (`git mv`), contenu inchangé.
- `api-modules.md` (ligne « Tests ») et `AGENTS.local.md` (ligne « Service + repository »,
  paragraphe « Tests ») alignés : domaine pur sans repository ni mock, suffixes.
- `RULES-INDEX.md` a une section « Tests » listant `strategie.md` et les 6 rules de couche ;
  la table « Zone rules » d'`AGENTS.local.md` liste les 5 nouvelles rules.
- `AGENTS.md` régénéré par `~/projets/zero-to-prod/install.sh` lancé à la racine du worktree.

## Files
- `.claude/rules/tests/{api-domain,api-integration,access-policy,db-rls,web-component}.md` (nouveaux)
- `.claude/rules/tests/strategie.md`, `.claude/rules/web-e2e.md`, `.claude/rules/api-modules.md`
- `RULES-INDEX.md`, `AGENTS.local.md`, `AGENTS.md` (régénéré uniquement)
- `apps/api/src/modules/health/health.spec.ts` → `health.int.spec.ts`
- `docs/plans/tests-rules-couches.md`

## Escalation check
- Code produit changeant un comportement : non (documentation + renommage d'un test).
- Migration de schéma : non. Autorisation : non (on documente où se teste la matrice).
- Contrat d'API : non. Règle métier : non. Dépendance : non.

## Verification
- `pnpm db:up` puis `pnpm exec vitest run apps/api/src/modules/health/health.int.spec.ts` :
  le test renommé est collecté et passe (seul fichier exécutable touché).
- Pour chaque fichier de test listé dans `strategie.md`, vérifier qu'un seul glob de rule le
  couvre (contrôle à la lecture, table dans le rapport).
- `~/projets/zero-to-prod/install.sh --check` ne signale aucun écart de zone rules.
- Liens relatifs de `RULES-INDEX.md` résolus (fichiers existants).

## Tasks (ordered)
1. [x] Renommer `health.spec.ts` en `health.int.spec.ts`, lancer le test ciblé.
2. [x] Écrire les 5 rules de couche ; compléter `web-e2e.md`.
3. [x] Mettre à jour `strategie.md` (niveaux, suffixes, reclassements).
4. [x] Aligner `api-modules.md` et `AGENTS.local.md` (repository, tests, Zone rules).
5. [x] Ajouter la section « Tests » de `RULES-INDEX.md`.
6. [x] Lancer `install.sh` puis `install.sh --check` ; vérifier les globs disjoints.
7. [x] Un seul commit `docs: une rule de test par couche` (renommage inclus).
