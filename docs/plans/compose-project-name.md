---
validated: yes
track: chore
---
# Plan — Chore compose-project-name

Branch: `chore/compose-project-name`

## Goal
Ajouter `name: habit-tracker` en tête de `docker-compose.yml`, pour que `pnpm db:up` lancé depuis
un worktree ou un clone réutilise le projet Compose `habit-tracker` (conteneur `habit-tracker-db-1`)
au lieu d'en créer un second en conflit sur le port 5433.

## Done when
- `docker-compose.yml` commence par `name: habit-tracker` (après le commentaire d'en-tête), rien
  d'autre ne change dans le fichier.
- `docker compose config` sort à 0 et affiche `name: habit-tracker`.
- `pnpm db:up` lancé depuis ce worktree sort à 0, sans créer de projet `compose-project-name`
  (`docker compose ls` ne le liste pas) ; le conteneur actif reste `habit-tracker-db-1`, volume
  `habit-tracker_db-data` conservé.
- Noté dans le rapport : l'identifiant du conteneur avant / après. Le bind mount
  `./infra/postgres` est un chemin relatif au dossier : depuis un worktree, Compose peut recréer
  le conteneur avec ce chemin-là (données intactes, le volume reste). Si c'est le cas, le
  rapport le dit — l'écart est remonté à l'humain, pas corrigé dans cette chore.

## Files
- `docker-compose.yml`
- `docs/plans/compose-project-name.md` (cases cochées)

## Escalation check
- Code produit qui change un comportement : non (outillage local)
- Migration de schéma : non
- Autorisation : non
- Contrat d'API : non
- Règle métier : non
- Dépendance d'exécution ajoutée ou montée : non

## Verification
Une fois chacune, depuis le worktree : `docker compose config` (le fichier est valide et nommé),
puis `pnpm db:up` (le cas qui échouait, sortie 1 → 0). `docker inspect` du conteneur avant/après
pour l'identifiant. Ni suite de tests, ni E2E, ni build : aucun code n'est touché.

## Tasks (ordered)
1. [x] Noter l'identifiant de `habit-tracker-db-1` (`docker ps --filter name=habit-tracker-db-1 -q`).
2. [x] Ajouter `name: habit-tracker` en tête de `docker-compose.yml`, sous le commentaire d'en-tête.
3. [x] `docker compose config` → sortie 0, `name: habit-tracker`.
4. [x] `pnpm db:up` depuis le worktree → sortie 0 ; `docker compose ls` sans projet `compose-project-name` ; identifiant du conteneur après, comparé.
