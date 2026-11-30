---
validated: yes
track: chore
---
# Plan — Chore husky-pre-push

Branch: `chore/husky-pre-push`

## Goal
Mettre en place husky avec un hook git qui lance les tests et bloque si les tests échouent —
sur `pre-push` (choix validé), pas `pre-commit` : le commit `test(<id>): acceptance tests`
de chaque story est rouge par design.

## Done when
- `husky` est en devDependency **racine** (outillage transverse) et `"prepare": "husky"` dans
  `package.json` racine ; `pnpm install` positionne `core.hooksPath` sur `.husky/_`.
- `.husky/pre-push` existe, versionné, et :
  1. vérifie que PostgreSQL répond sur `localhost:${DB_PORT:-5433}` (sonde TCP en `node -e`,
     pas de dépendance à `pg_isready`) ; sinon affiche
     `PostgreSQL injoignable sur le port 5433 — lance \`pnpm db:up\` puis relance le push
     (ou git push --no-verify pour passer outre).` et sort en code ≠ 0 ;
  2. lance `pnpm test` ; code ≠ 0 → le push est refusé.
- Aucun hook `pre-commit` n'existe.
- Trois cas prouvés (voir Vérification) : vert → 0, test cassé → ≠ 0, base absente → message + ≠ 0.

## Files
- `package.json` (racine : devDependency + script `prepare`)
- `pnpm-lock.yaml`
- `.husky/pre-push`
- `docs/plans/husky-pre-push.md`

## Escalation check
- Code produit changeant un comportement : non
- Migration de schéma : non
- Autorisation : non
- Contrat d'API : non
- Règle métier : non
- Dépendance runtime ajoutée/montée : non (devDependency d'outillage uniquement)

## Verification
Une seule fois chacun, dans le worktree, base locale démarrée (`pnpm db:up`) :
1. `git config --get core.hooksPath` → `.husky/_` après `pnpm install`.
2. `sh .husky/pre-push` → exit 0 (la suite complète est le sujet de cette chore).
3. Un test volontairement cassé, **temporaire et non commité** (puis supprimé) →
   `sh .husky/pre-push` exit ≠ 0.
4. `DB_PORT=59999 sh .husky/pre-push` → message attendu, exit ≠ 0, `pnpm test` non lancé.
Pas de vrai `git push`, pas d'E2E, pas de build.

## Tasks (ordered)
1. [x] `pnpm add -D -w husky` ; script `"prepare": "husky"` ; `pnpm install`.
2. [x] Écrire `.husky/pre-push` (sonde DB + `pnpm test`), exécutable.
3. [x] Vérifications 1 à 4, consignées dans `docs/verif/husky-pre-push.md`.
4. [x] Commit unique `chore: hook husky pre-push qui lance les tests`.
