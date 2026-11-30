---
validated: yes
track: chore
---
# Plan — Chore claude-guard-hooks

Branch: `chore/claude-guard-hooks`

## Goal
Hook Claude Code `PreToolUse` versionné : refuser l'édition d'une migration déjà commitée,
refuser tout `git push` vers `main`, demander confirmation pour un `git commit` sur `main`.

## Done when
- `scripts/claude/pre-tool-use.mjs` (Node, zéro dépendance) lit le JSON du hook sur stdin et
  répond via `hookSpecificOutput.permissionDecision` (exit 0), sinon ne dit rien (exit 0) :
  - **Edit / Write / MultiEdit** sur un fichier sous `apps/api/src/db/migrations/` **suivi par
    git** (`git ls-files --error-unmatch`, résolu depuis le dossier du fichier — marche dans
    les worktrees) → `deny`, raison : « migration commitée = immuable (ADR/api-db), créer une
    nouvelle migration ». Fichier non suivi (nouvelle migration) → rien.
  - **Bash** contenant `git push` (y compris `git -C <dir> push`, dans une commande composée
    `&&` `;` `|`) → `deny` si un refspec cible `main` (`main`, `HEAD:main`, `x:main`,
    `refs/heads/main`), ou si aucun refspec n'est donné et que la branche courante est `main`.
  - **Bash** contenant `git commit` alors que la branche courante est `main` → `ask`.
  - Branche courante = celle du `cwd` reçu par le hook, ou du `-C <dir>` / d'un `cd <dir> &&`
    qui précède la commande git dans le même segment.
- `.claude/settings.json` (nouveau, projet) déclare le hook : matcher
  `Edit|Write|MultiEdit|Bash`, commande `node "$CLAUDE_PROJECT_DIR/scripts/claude/pre-tool-use.mjs"`.
- `scripts/claude/pre-tool-use.test.mjs` (`node --test`) couvre chacun des cas ci-dessous ;
  tous verts.

## Cas couverts par le test
| Entrée | Attendu |
|---|---|
| Edit d'une migration suivie | deny |
| Write d'une nouvelle migration non suivie | rien |
| Edit d'un fichier hors migrations | rien |
| `git push origin main` (branche feature) | deny |
| `git push origin HEAD:main` | deny |
| `git push` sans refspec, branche `main` | deny |
| `git push -u origin chore/x` sur chore/x | rien |
| `pnpm test && git push origin main` | deny |
| `git commit -m x` sur `main` | ask |
| `git commit -m x` sur une branche feature | rien |
| `cd <repo-sur-main> && git commit -m x` depuis un cwd feature | ask |
| `git log main` / `git checkout main` | rien |
| `git push --all` / `git push --mirror origin` (ajout validé après exécution) | deny |

Les cas git utilisent un dépôt temporaire créé par le test (`mkdtemp` + `git init`), jamais
le dépôt réel.

## Extension validée après exécution — pnpm seulement
`.claude/settings.json` ajoute `permissions.deny` : `Bash(npm install*)`, `Bash(npm i *)`,
`Bash(npm ci*)`, `Bash(yarn*)`. Vérif : lecture JSON → exit 0 et la clé `permissions.deny`
contient ces 4 règles (`jq`/`node`). Amend du commit unique (branche non poussée).

## Files
- `scripts/claude/pre-tool-use.mjs`
- `scripts/claude/pre-tool-use.test.mjs`
- `.claude/settings.json`
- `docs/plans/claude-guard-hooks.md`

## Escalation check
- Code produit changeant un comportement : non (outillage de l'agent)
- Migration de schéma : non
- Autorisation (produit) : non
- Contrat d'API : non
- Règle métier : non
- Dépendance runtime ajoutée/montée : non (aucune dépendance)

## Limites assumées
- Une édition de migration via Bash (`sed -i`, `>`) n'est pas couverte (pas dans la demande).
- Un script qui plante = erreur non bloquante (comportement Claude Code), pas un refus.

## Verification
Une seule fois : `node --test scripts/claude/pre-tool-use.test.mjs` → tous verts ; puis
`node -e 'JSON.parse(require("fs").readFileSync(".claude/settings.json","utf8"))'` → exit 0.
Pas de `pnpm test`, pas d'E2E, pas de build (rien du produit ne change).

## Tasks (ordered)
1. [x] Écrire `scripts/claude/pre-tool-use.test.mjs` (cas du tableau).
2. [x] Écrire `scripts/claude/pre-tool-use.mjs`.
3. [x] Écrire `.claude/settings.json`.
4. [x] Vérification, consignée dans `docs/verif/claude-guard-hooks.md`.
5. [x] Commit unique `chore: hook Claude PreToolUse (migrations immuables, main protégé)`.
