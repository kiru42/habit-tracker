# Deployment — habit-tracker

> Defined once by /ztp-architect. Read by /ztp-ship after every merge. The commands quoted
> here are the ones in the "Project commands" block of AGENTS.local.md.

## Environments

| Environment | URL / access point / registry | Deployed from | Configuration and secrets |
|---|---|---|---|
| production | **à définir** — un seul domaine : SPA à la racine, API sous `/api` (ADR 011) | `main` | variables d'environnement de Dokploy, par application ; jamais dans le dépôt |
| local / sandbox de story | `http://localhost:<WEB_PORT>` (SPA), `http://localhost:<PORT>/api` (API) | worktree de la story | `apps/api/.env.local`, `apps/web/.env.local` (modèles : `.env.example`) |

Pas de staging.

Variables de production (noms seulement) — API : `PORT`, `DATABASE_URL` (rôle `ht_app`),
`DATABASE_MIGRATIONS_URL` (CI uniquement, rôle `ht_migrator`) ; à venir avec leurs stories :
connexion privilégiée, secret du prestataire de paiement et de ses webhooks, clé privée VAPID,
clé du service d'email. SPA : aucune variable secrète (clé publique VAPID seulement, s18).

## Deployment trigger
Prévu (à construire par une chore avant le premier ship) :
1. merge de la PR dans `main` ;
2. la CI GitHub Actions vérifie (`pnpm typecheck`, `pnpm test`, `pnpm contract:check`, E2E),
   sans `continue-on-error` ni job désactivé ;
3. la CI applique les migrations (`drizzle-kit migrate`, rôle `ht_migrator`) ;
4. **puis** la CI déclenche le déploiement Dokploy de l'API et de la SPA (auto-déploiement
   Dokploy coupé : jamais le déploiement avant les migrations).

Aucune migration n'est lancée depuis un poste sur la base de production.

## Smoke test
Après chaque déploiement :
1. `GET https://<domaine>/api/health` → `200` et `{"status":"ok","database":"up"}` (API et
   base joignables) ;
2. `https://<domaine>/` charge la SPA ; la suite E2E de fumée (`E2E smoke`) est rejouée contre
   la production une fois le domaine connu, puis s'étend au parcours connecté (s02).

## Rollback
Redéployer dans Dokploy l'image précédente de l'API et de la SPA (procédure exacte à
documenter avec la chore CI / Dokploy).

What a rollback does NOT undo:
- **migrations** : jamais annulées ; elles sont compatibles avec la version précédente
  (ajouter avant de retirer), donc l'ancienne image tourne sur le nouveau schéma. Une
  correction passe par une nouvelle migration ;
- **données écrites**, **emails envoyés**, **notifications push envoyées** : restent ;
- **appels au prestataire de paiement** (abonnements créés ou annulés) : restent chez le
  prestataire ; ses webhooks rejoués resynchronisent le statut.

## Open points
`/ztp-ship` s'arrête tant que les points bloquants (B) ne sont pas levés.
- (B) **Domaine de production** : non choisi.
- (B) **CI GitHub Actions + Dockerfiles (API, SPA statique) + configuration Dokploy** : à
  poser par une `/ztp-chore` avant le premier ship, avec la commande ou l'étape de rollback.
- (B) **Accès de la CI à la base de production** sans exposer PostgreSQL : tunnel SSH, ou
  étape de migration lancée par la CI sur le serveur.
- (B) **Rôles PostgreSQL de production** : exécuter une fois l'équivalent de
  `infra/postgres/01-roles.sql` avec des mots de passe propres à la production.
- (B) **Sauvegardes** : sauvegarde planifiée hors du serveur (fonction Dokploy à vérifier),
  restauration testée avant l'ouverture au panel, durée de rétention écrite (cohérente avec
  s12 et la politique de confidentialité).
- **WebSocket derrière le reverse proxy de Dokploy** : à vérifier au premier déploiement de s19.
- **Une seule instance de l'API** : ne pas activer de réplicas (planificateur et temps réel en
  mémoire).
