---
validated: yes
track: chore
---
# Plan — Chore tests-strategie

Branch: `chore/tests-strategie`

## Goal
Écrire `.claude/rules/tests/strategie.md` : niveaux de tests, définition de fini, table des
règles à protéger, règles sans test — contenu validé par le porteur en conversation.

## Done when
- `.claude/rules/tests/strategie.md` est identique octet pour octet à la source validée
  `.ztp/evidence/tests-strategie/strategie.md` (`cmp` sort à 0).
- Il contient 4 sections : Niveaux, Définition de fini (11 contrôles), Règles à protéger
  (21 lignes, chacune avec risque, un niveau, un fichier), Règles sans test (5 lignes).
- Chaque commande `pnpm <script>` citée existe dans un `package.json` du dépôt ; chaque fichier
  marqué « (existant) » existe.
- `AGENTS.local.md`, table « Zone rules », a une ligne `tests-strategie` pointant vers le
  fichier, avec les mêmes `paths` que son frontmatter.

## Files
- `.claude/rules/tests/strategie.md` (nouveau)
- `AGENTS.local.md` (une ligne dans « Zone rules »)
- `docs/plans/tests-strategie.md` (ce plan, cases cochées)

`AGENTS.md` n'est pas touché : il est régénéré par `install.sh`, que le porteur relance après
le merge.

## Escalation check
- Code produit qui change un comportement : non (documentation de règles).
- Migration de schéma : non.
- Autorisation : non (aucune policy ni RLS modifiée ; le fichier décrit où les tester).
- Contrat d'API : non.
- Règle métier : non.
- Dépendance ajoutée ou mise à jour : non.

## Verification
Une fois, après l'écriture :
1. `cmp .ztp/evidence/tests-strategie/strategie.md .claude/rules/tests/strategie.md`.
2. Pour chaque `pnpm <script>` cité : présence du script dans `package.json`, `apps/api/package.json`
   ou `apps/web/package.json` (grep).
3. `test -f` sur `apps/api/src/modules/health/health.spec.ts` et `apps/web/e2e/smoke.spec.ts`.
4. Le frontmatter `paths` est du YAML valide (même forme que `.claude/rules/web-e2e.md`).
Ni suite de tests, ni typecheck, ni E2E : aucun code ne change. Le hook pre-commit lance
quand même `pnpm typecheck` ; il doit passer.

## Tasks (ordered)
1. [x] Copier `.ztp/evidence/tests-strategie/strategie.md` vers `.claude/rules/tests/strategie.md`, sans modification.
2. [x] Ajouter dans `AGENTS.local.md`, table « Zone rules », la ligne :
   `| tests-strategie | \`**/*.spec.ts\`, \`**/*.test.tsx\`, \`**/apps/web/e2e/**\` | .claude/rules/tests/strategie.md | niveaux, définition de fini, une règle = un niveau = un fichier, matrice des rôles dans auth/access-policy.spec.ts |`
3. [x] Lancer la vérification ci-dessus, consigner les commandes et sorties dans `docs/verif/tests-strategie.md`.
4. [x] Un commit `docs: stratégie de tests (.claude/rules/tests/strategie.md)`.
