# Choix d'architecture — habit-tracker

Date : 2026-11-30
Statut : choisi, à formaliser par `/ztp-architect` (`docs/architecture.md` + ADR dans `docs/decisions/`).

## Décision

**Front + API séparés, liés par un contrat OpenAPI exécutable :**
- **API : NestJS en monolithe modulaire** — un déploiement, un module par capacité métier.
- **Front : SPA React Router structurée en Feature-Sliced Design (FSD).**

Ce n'est pas un choix de microservices : un module pourra devenir un service plus tard si un
besoin réel l'impose, pas avant.

## Pourquoi (critères de l'article)

Pour un agent, quatre propriétés comptent plus que le style d'architecture :
1. **Localité** — une fonctionnalité tient dans un dossier ; le contexte est rare.
2. **Frontières vérifiées par un outil** — « Une règle écrite dans un ADR est une suggestion ;
   une règle vérifiée par le linter est une clôture. »
3. **Boucle de vérification** — rapide, locale, exécutée à chaque changement.
4. **Modèles clairs à copier** — un seul modèle par type d'élément, un seul vocabulaire.

Dans le lab, le monolithe modulaire a la meilleure localité (tâches : 6 fichiers, 2 dossiers)
et le backend le plus petit ; FSD est le frontend dont les règles sont vérifiables par un
linter (Steiger). Et surtout : « Aucune architecture n'a attrapé ces erreurs. Le contrat
exécutable les a toutes attrapées. »

## API — monolithe modulaire NestJS

### Modules (un par capacité métier, proposition à valider dans `/ztp-architect`)

| Module | Stories | Modèle interne |
|---|---|---|
| `auth` | s02, s03 | service + repository |
| `users` (profil, suppression) | s04, s12 | service + repository ; s12 orchestre les autres via leurs interfaces |
| `habits` (CRUD, validations, gel) | s05, s06, s13, s17 | règles réelles : états active / archivée / gelée → domaine explicite |
| `scoring` (points, séries, régularité) | s07, s10, signal | domaine pur, value object « jour local » |
| `groups` (membres, rôles, transfert) | s08, s09 | règles réelles : limite 10 en concurrence, transfert d'admin |
| `social` (classement, fil) | s10, s11 | lecture / agrégation |
| `billing` (abonnement, webhooks) | s14, s15, s16 | règles réelles : signature, idempotence, ordre des événements |
| `reminders` | s18 | planificateur + envoi push |
| `realtime` | s19, s20 | gateway WebSocket, abonnement par groupe |

### Règles
- **Interface par module** : `src/modules/<module>/index.ts`. Aucun import des internes
  d'un autre module.
- **Modules profonds** : beaucoup de comportement derrière une petite interface. En la
  concevant : moins de méthodes, paramètres plus simples, plus de complexité cachée dedans.
  L'interface inclut tout ce que l'appelant doit savoir — types, mais aussi invariants,
  modes d'erreur, contraintes d'ordre — et c'est ça que documente le `index.ts`.
- **Test de suppression** : si supprimer un module fait disparaître la complexité, c'était un
  passe-plat → le fusionner ; si elle réapparaît chez ses appelants, il mérite d'exister.
  À appliquer au découpage ci-dessus (candidat à surveiller : `social`, s'il ne fait que
  relayer `scoring` et `habits`).
- **Modèle selon la complexité** : service + repository pour le CRUD ; value objects et
  agrégats (DDD tactique) seulement dans les modules à invariants (`habits`, `scoring`,
  `groups`, `billing`). Pas de cérémonie sur le CRUD.
- **Domaine en TypeScript pur**, testable sans base de données (jour local, séries, régularité,
  limite de groupe, état d'abonnement) : il reçoit ses dépendances (horloge, fuseau, état)
  au lieu de les créer, et retourne des résultats plutôt que de produire des effets de bord.
- **Un seul vocabulaire** dans toute la base : module, interface, seam, adapter. « Service »
  ne désigne que la classe NestJS (`@Injectable`), jamais un concept d'architecture.
- **CQRS + Event Sourcing : non.** L'auditabilité n'est pas une exigence métier ici.
- **Une seule base** : les opérations transverses (s12 suppression en cascade, s17 gel, limite
  de groupe s08) restent transactionnelles, en passant par les interfaces des modules.

### Dépendances et seams

Règle : **un seul adapter = un seam hypothétique, deux adapters = un seam réel.** Pas de port
(interface TypeScript + injection) sans au moins deux implémentations justifiées, typiquement
production + test. La catégorie de la dépendance décide :

| Dépendance | Catégorie | Seam | En test |
|---|---|---|---|
| Calcul jour local, séries, régularité, limite, états d'habit | en mémoire | aucun | appel direct de l'interface |
| PostgreSQL | substituable localement | interne au module, pas de port | vrai PostgreSQL de la sandbox de la story (rôles et RLS compris ; pas de substitut en mémoire) |
| Horloge / fuseau | en mémoire, injectée | paramètre | date fixée par le test |
| Prestataire de paiement (checkout, espace client, webhooks) | externe | port `billing` | adapter factice + charges de webhook signées en test |
| Envoi d'email (s03) | externe | port | adapter en mémoire qui capture les emails |
| Web Push (s18) | externe | port | adapter en mémoire qui capture les envois |

Pas de repository abstrait au-dessus de l'ORM « au cas où » : la base est testée pour de vrai.

### Tests à l'interface
- **L'interface est la surface de test** : les tests passent par le même seam que les
  appelants et vérifient des résultats observables, jamais l'état interne. Un test qui doit
  changer quand l'implémentation change teste au-delà de l'interface.
- **Remplacer, ne pas empiler** : quand un module est approfondi, les tests de ses anciennes
  pièces internes sont supprimés au profit des tests à son interface (cohérent avec le
  `Test budget` de la méthode).
- **Seams internes privés** : un module peut avoir des seams internes pour ses propres tests ;
  ils ne sont jamais exposés dans son `index.ts`.

### Interfaces délicates : concevoir deux fois
Pour `billing`, `groups` et `realtime`, la première interface n'est probablement pas la
meilleure. Pendant la research de la story qui installe le module (s14, s08, s19), comparer
au moins deux interfaces radicalement différentes (minimale ; optimisée pour l'appelant le
plus fréquent ; ports & adapters) sur la profondeur, la localité et l'emplacement du seam,
puis choisir dans le plan.

## Front — SPA React Router en FSD

- Couches strictement descendantes : `app → pages → widgets → features → entities → shared`.
- API publique par slice (`index.ts`) ; aucun import entre slices d'une même couche.
- Vérifié par **Steiger** dans le lint.
- Les appels réseau passent par un client généré depuis l'OpenAPI de l'API, jamais par des
  routes écrites à la main (le lab a vu ses 4 frontends appeler des routes absentes du contrat).

L'article ne parle ni de React Router ni de SPA : l'association FSD + React Router est une
adaptation, à valider dans `/ztp-architect`.

## Contrat exécutable — bloque le merge

- **OpenAPI** comme contrat front / API, dans le monorepo pnpm ; client et types générés.
- **Suite d'acceptation** contre le vrai service (API démarrée, vraie base), pas contre des
  mocks.
- **Suite navigateur** contre la vraie interface.
- **CI sans échappatoire** : aucun `continue-on-error`, aucun job désactivé (le lab affichait
  « 11/11 » avec une CI verte et 5 implémentations sur 11 cassées).

## Frontières vérifiées par un outil

- API : **dependency-cruiser**, règle `no-cross-module-internals` en `severity: 'error'`
  (autorise le même module et `src/modules/*/index.ts`). Alternative pour un retour dans
  l'éditeur : eslint-plugin-boundaries.
- Front : **Steiger** (FSD).
- Les deux tournent dans `Typecheck` / lint, donc dans la boucle de chaque story.

## Instructions à côté du code

- `AGENTS.md` racine court (déjà fourni par la méthode, conventions dans `AGENTS.local.md`).
- Un fichier de règles par zone quand ses règles sont inhabituelles : `.claude/rules/<zone>.md`
  (mécanisme « Zone rules » de la méthode), au minimum `billing`, `groups`, `scoring`,
  `realtime`, et le front FSD. Contenu : rôle, API publique, commande de test, modèles à ne
  pas copier.

## Base de données

**Retenue : PostgreSQL**, sur le Dokploy du porteur du projet.
- Données fortement reliées (utilisateurs, habits, validations, groupes, appartenances,
  abonnements) et règles transactionnelles multi-tables (s08 limite de groupe, s09 transfert
  d'admin, s12 suppression en cascade, s17 gel).
- Cohérent avec l'autorisation : le RLS et les rôles (`FORCE ROW LEVEL SECURITY`, rôle
  applicatif sans `BYPASSRLS`) sont des fonctions de PostgreSQL.
- Trois rôles : migrations (propriétaire des tables), applicatif (soumis au RLS), privilégié
  (acteurs système) — voir « Autorisation ».

**Écartées :**
- **Base documentaire (MongoDB…)** : données relationnelles, transactions multi-tables, pas
  de RLS.
- **SQLite** : ni rôles ni RLS ; un seul fichier, mal adapté à un process API + des
  sauvegardes à chaud.
- **Postgres managé (Neon, Supabase…)** : un service tiers de plus ; le Dokploy existe déjà.

**Sauvegardes : gérées par le porteur du projet, via Dokploy.**
- Sauvegarde planifiée vers un stockage externe au serveur (S3 ou équivalent) ; fonction
  de sauvegarde de Dokploy à vérifier.
- Restauration testée avant l'ouverture au panel, puis documentée dans `docs/deployment.md`.
- Rétention courte et écrite : un compte supprimé (s12) subsiste dans les sauvegardes
  jusqu'à leur rotation — à dire dans la politique de confidentialité (s01).

## ORM

**Retenu : Drizzle** (connu du porteur du projet).
- Proche du SQL, transactions explicites : poser le contexte RLS
  (`set_config('app.user_id', …, true)`) au début de chaque transaction est direct.
- Politiques RLS déclarables dans le schéma (`pgPolicy`, `pgRole`, à vérifier sur la version
  retenue) ; ce que drizzle-kit ne génère pas (ex. `FORCE ROW LEVEL SECURITY`) passe par une
  migration SQL personnalisée.
- Chaque module possède ses tables (`src/modules/<module>/schema.ts`) ; aucun module
  n'importe les tables d'un autre (règle dependency-cruiser).
- CASL : pas d'intégration Drizzle officielle à ma connaissance → CASL contrôle les
  instances ; les listes sont filtrées par une clause `WHERE` explicite, et le RLS filtre
  derrière.

**Écarté : Prisma.** Utilisé par le lab de l'article et doté de `@casl/prisma`, mais :
non connu du porteur du projet ; les politiques RLS s'écrivent hors du schéma, en SQL brut ;
poser le contexte RLS par transaction demande d'envelopper les requêtes dans une extension
du client.

## Migrations

- **Générer** (après modification d'un `schema.ts`) :
  `pnpm --filter api drizzle-kit generate --name <slug>`
- **Migration SQL écrite à la main** (RLS, `FORCE`, fonctions `SECURITY DEFINER`) :
  `pnpm --filter api drizzle-kit generate --custom --name <slug>` — le fichier SQL est
  créé vide par l'outil puis rempli ; jamais un fichier créé à la main.
- **Appliquer en local / sandbox** : `pnpm --filter api drizzle-kit migrate`.
- **En production : seule la CI applique les migrations**, avec le rôle de migrations, avant
  le déploiement de la nouvelle version de l'API. Personne ne lance de migration sur la base
  de production depuis son poste.
- **Une migration appliquée ne se modifie jamais** : une erreur se corrige par une nouvelle
  migration.
- **Le journal des migrations** (`meta/_journal.json`, snapshots) et la table de suivi en
  base ne sont jamais édités à la main : seul drizzle-kit les écrit.
- **`drizzle-kit push` interdit** : il modifie la base sans fichier de migration.
- **Compatibles avec la version en cours** : l'ancienne API tourne pendant la migration →
  ajouter avant de retirer (une colonne supprimée l'est dans une migration ultérieure).
- Une story avec migration passe en track `full` et la migration fait l'objet de son
  propre commit (règles de la méthode).

Le nom du package (`api` dans `--filter api`) sera fixé par `/ztp-architect`.

## Authentification (qui)

**Retenu : authentification maison dans l'API Nest — email + mot de passe, session serveur.**
- Mot de passe haché (argon2 ou bcrypt), jamais stocké ni journalisé en clair.
- Session dans un cookie `httpOnly`, `Secure`, `SameSite=Lax`, sur le même domaine que la
  SPA ; sessions stockées en base, donc révocables.
- Déconnexion, suppression de compte (s12 AC4) : la session est détruite côté serveur.
- Mot de passe oublié (s03) : jeton aléatoire à usage unique, stocké haché, courte durée.
- WebSocket (s19, s20) : authentifié par le même cookie au handshake.
- Bibliothèque (Passport + session, ou autre) : à choisir dans `/ztp-architect`.

**Écartés :**
- **Fournisseur hébergé (Supabase Auth, Clerk, Auth0…)** : un service tiers de plus qui
  détient les emails d'étudiants (RGPD : minimisation), une suppression de compte à propager
  chez lui, et rien que l'API ne sache déjà faire pour email + mot de passe sans vérification
  ni connexion sociale (hors périmètre).
- **JWT sans état dans le navigateur** : pas de révocation immédiate (déconnexion, compte
  supprimé, membre retiré), et un jeton en `localStorage` est lisible par tout script injecté.

## Autorisation (quel droit)

**Retenue : les deux — CASL dans l'API, RLS dans PostgreSQL.**

Critère : seule l'API accède à la base ; le navigateur ne lit jamais Postgres. Le RLS n'est
donc pas obligatoire : il est choisi en **défense en profondeur**. CASL décide et explique
le refus (403 + message) ; le RLS garantit qu'une requête qui oublie un filtre ne renvoie ni
ne modifie aucune ligne d'un autre utilisateur ou d'un autre groupe.

### CASL — la décision, dans l'API
- Un guard Nest global exige une session sur toute route non publique (authentification).
- Une `Ability` construite par requête à partir de la session : `userId`, `groupId`, rôle
  dans le groupe.
- Chaque module déclare ses propres règles (fonction exportée par son `index.ts`) ; le module
  `auth` les assemble. La règle reste à côté de la donnée qu'elle protège (localité).
- **Contrôle sur l'instance, jamais sur le type seul** :
  `ability.can('update', subject('Habit', habit))`, pas `can('update', 'Habit')`, dès qu'un
  objet précis est en jeu.
- Listes : filtrées par une clause `WHERE` explicite dans la requête Drizzle, et par le RLS
  derrière ; CASL contrôle les instances.
- Routes de groupe sans identifiant de groupe : le groupe est déduit de la session
  (`/me/group/leaderboard`).
- Temps réel : abonnement au canal du groupe accordé par le serveur via la même `Ability` ;
  retiré au départ ou au retrait du membre (s19 AC3).

### RLS — le filet, dans PostgreSQL
- `ENABLE` **et** `FORCE ROW LEVEL SECURITY` sur toutes les tables à données utilisateur
  (sans `FORCE`, le propriétaire des tables contourne les politiques).
- L'API se connecte avec un rôle applicatif **sans `BYPASSRLS`** et qui n'est pas propriétaire
  des tables ; les migrations utilisent un autre rôle.
- Contexte par transaction : `set_config('app.user_id', …, true)` (local à la transaction,
  sûr avec un pool de connexions). Toute requête utilisateur passe par une transaction qui
  pose ce contexte ; sans contexte, `current_setting('app.user_id', true)` vaut `NULL` et les
  politiques ne laissent rien passer (refus par défaut).
- Politiques, en miroir des droits ci-dessous :
  - lignes propres (habits, validations, profil, abonnement, sessions) :
    `user_id = app.user_id` ;
  - lecture des validations, points et noms affichés des membres du même groupe, via
    l'appartenance **courante** (membre parti ou retiré → plus rien, s09 AC5) ;
  - appartenance : insérer la sienne (rejoindre), supprimer la sienne (quitter), supprimer
    celle d'un membre de son groupe si on en est admin.
- **Acteurs système** (webhooks du prestataire de paiement, planificateur des rappels,
  transitions de groupe qui touchent d'autres lignes — transfert d'admin, suppression du
  groupe vide) : un chemin privilégié explicite, **interdit d'import hors des modules
  autorisés** (`billing`, `reminders`, `groups`) par une règle dependency-cruiser. Forme
  exacte (rôle `BYPASSRLS` dédié ou fonctions SQL `SECURITY DEFINER`) : à trancher dans
  `/ztp-architect`.

### Droits par acteur
- **Visiteur** : lit CGU et confidentialité ; s'inscrit, se connecte, demande une
  réinitialisation ; un lien d'invitation le renvoie à la connexion / inscription (s08 AC3).
- **Utilisateur connecté** : lit et modifie uniquement son profil, ses habits, ses
  validations (jour local courant seulement), ses points et séries ; accède à son propre
  abonnement ; supprime son compte ; crée ou rejoint un groupe s'il n'en a pas.
- **Membre du groupe G** : voit les membres de G (nom affiché, rôle), le classement et le fil
  de G, et reçoit leurs mises à jour en direct ; quitte G. Ne modifie rien d'un autre membre.
- **Admin du groupe G** : droits du membre + retire un membre de G. Ne supprime pas G, ne
  régénère pas le lien (hors périmètre).
- **Prestataire de paiement** (système) : authentifié par la signature du webhook ; agit
  seulement sur l'abonnement visé.
- **Planificateur des rappels** (système) : interne au process, aucune route HTTP.

Premium / gratuit n'est pas un rôle : c'est une règle métier (quota de 3 habits) vérifiée
côté serveur dans `habits` (s13).

### Locataire
Un seul niveau, le groupe, et un seul groupe par utilisateur (PRD). Pas de
multi-organisation. Les données appartiennent à l'utilisateur ; le groupe n'est qu'un
périmètre de visibilité, lu via l'appartenance courante.

### Secrets
Aucune clé de base côté client. Côté API uniquement (`.env.local` en local, variables
Dokploy en production) : identifiants des rôles PostgreSQL (applicatif, privilégié,
migrations), clé secrète et secret de webhook du prestataire de paiement, clé privée VAPID,
clé du service d'email, secret de session. Côté SPA : la seule clé publique VAPID.

## Hébergement

**API Nest : sur le Dokploy du porteur du projet** (auto-hébergé). Un conteneur qui tourne en
continu, donc la gateway WebSocket (s19, s20), `@nestjs/schedule` (s18) et les webhooks
(s14, s15) vivent dans le même process. Pas d'abonnement PaaS : coût = le serveur existant.

À préciser dans `docs/deployment.md` :
- **Base de données** : sur le même Dokploy ou externe ; sauvegardes et restauration (données
  d'étudiants, RGPD).
- **Une seule instance de l'API** tant que le planificateur et le temps réel sont en mémoire :
  plusieurs réplicas enverraient les rappels en double et ne partageraient pas les abonnements
  WebSocket.
- **WebSocket derrière le reverse proxy** de Dokploy : à vérifier au premier déploiement.
- **Webhooks du prestataire de paiement** : URL publique HTTPS de l'API.
- **Rollback** : redéploiement de l'image précédente ; commande ou étape manuelle à documenter
  pour `/ztp-ship`.

SPA : hébergement statique gratuit, ou servie par le même Dokploy (conteneur statique) — ce
qui règle aussi la question du même domaine.

Vercel écarté (à vérifier sur leur doc et tarifs actuels) : pas de WebSocket dans les
functions, crons limités sur Hobby, Hobby non commercial et Pro en abonnement fixe.

## Points à trancher dans `/ztp-architect`

- **Même domaine** front / API (sous-domaine ou reverse proxy `/api`) pour les cookies de
  session sur Safari mobile — simple si la SPA est aussi servie par Dokploy.
- **Où héberger la SPA** : Dokploy ou hébergement statique externe.
- **Définition d'un « changement de contrat »** : ajouter un endpoint pour la story elle-même
  n'en est pas un ; modifier ou retirer un endpoint existant en est un (track `full`). Sans
  cette définition, les petites stories (s04, s05, s06, s11) perdent `/ztp-flow`.
- **Sandbox par story** : deux process par worktree, URL de l'API dans `Sandbox vars`.
- **Découpage final des modules** (tableau ci-dessus). ORM : Drizzle, retenu (voir « ORM »).
- **Auto-déploiement Dokploy à couper** : la CI applique les migrations, puis déclenche le
  déploiement de l'API — jamais l'inverse.
- **Accès de la CI à la base de production** sans exposer Postgres publiquement : tunnel
  SSH, ou étape de migration ponctuelle lancée par la CI sur le serveur avec les identifiants
  du rôle de migrations.
- **Création de la CI** (GitHub Actions) : elle n'existe pas encore ; la règle « seule la CI
  migre la production » en dépend.
- **Rétention des sauvegardes** : durée écrite, cohérente avec l'effacement réel de s12 et
  mentionnée dans la politique de confidentialité (s01).
- **`Sandbox schema`** dans `AGENTS.local.md` : chemins des `schema.ts` et des migrations,
  pour qu'une story avec migration ait sa propre base.
- **Bibliothèque d'authentification** (Passport + session ou autre).
- **Chemin privilégié** des acteurs système : rôle `BYPASSRLS` dédié ou fonctions
  `SECURITY DEFINER`.
- **Tests du RLS** : une règle vit à deux endroits (CASL et politique). Les tests
  d'acceptation passent par l'API et prouvent CASL ; prouver le filet demande des tests qui
  interrogent la base avec le rôle applicatif sans passer par CASL — à compter dans le
  `Test budget`.
- **Réinitialisation du mot de passe** : fermer ou non les autres sessions (non dit par s03).
- **Limitation de débit** sur connexion, inscription et mot de passe oublié (absente des
  stories).
- **Lien d'invitation** : le posséder suffit pour rejoindre, sans révocation (PRD) — risque à
  assumer dans l'ADR.
- **Confidentialité** : le fil montre aux membres le nom des habits validées — à mentionner
  dans la politique de confidentialité (s01).

## Options écartées (rappel)

- **Monolithe full-stack** (React Router mode framework) : ma recommandation initiale ;
  écartée au profit de la séparation front / API, qui garde la même base unique côté API.
- **Microservices** : échelle sans rapport (3 groupes de 3 à 10 personnes), sagas à la place
  de transactions, contrats et sandbox multipliés pour les agents, incompatible avec un dev
  solo à budget minimal.
