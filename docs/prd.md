# PRD — habit-tracker

## Idea validation
### Problem
Des étudiants procrastinent et n'arrivent pas à tenir leurs habitudes. Aujourd'hui ils
installent une app de suivi solo, puis l'abandonnent au bout de quelques jours, faute de
soutien social : les habitudes visées (révisions, sport, lecture…) ne s'installent pas.

### Target users
Étudiants qui procrastinent. Usage sur téléphone, au quotidien, en petits groupes d'amis ou
de camarades (3 à 10 personnes) qui se motivent mutuellement.

### Hypothesis to verify
La gamification (points, séries, classement du groupe) augmente la régularité des étudiants
sur leurs habitudes.
Signal : sur 4 semaines, taux de validation quotidienne ≥ 60 % (validations faites /
validations attendues des habits actives), mesuré depuis les données de l'app.
**Non vérifiée avant de construire.**

## Starting point
- Situation: new project
- Product type: web application (mobile-first, utilisable dans le navigateur d'un téléphone)

## Reference
None

## Perimeter
### In scope (core loop)
| Feature | Complexity (1-5) | Why this score |
|---|---|---|
| Compte : inscription / connexion par email | 2 | formulaire + persistance |
| Habits quotidiennes : créer, modifier, archiver | 2 | CRUD simple |
| Valider une habit du jour + historique | 2 | une ligne par jour, liste |
| Points & séries (streaks) | 3 | règles de calcul, jours manqués, fuseau du jour |
| Groupe : créer, inviter par lien, rejoindre, quitter, l'admin retire un membre | 3 | plusieurs états ; admin = créateur, sinon membre |
| Classement du groupe par semaine (calculé à la consultation, pas en temps réel) | 3 | agrégation des points par période |
| Fil d'activité du groupe (à la consultation, pas en temps réel) | 2 | liste des validations récentes |
| Supprimer son compte et ses données | 2 | effacement en cascade, retrait des groupes |
| Abonnement premium via Stripe Checkout | 4 | intégration paiement externe |
| Webhooks Stripe : sync du statut d'abonnement (paiement, échec, annulation) | 4 | événements externes, signature, idempotence |
| Limite de 3 habits en gratuit + gestion du downgrade (habits en trop) | 4 | droits selon l'abonnement, plusieurs états |
| Rappels push programmés selon le fuseau horaire de l'utilisateur | 4 | Web Push, planification, fuseaux |
| Fil d'activité et classement du groupe mis à jour en temps réel (WebSocket, salons par groupe) | 5 | temps réel ; gardé car la visibilité immédiate du groupe porte l'hypothèse |

Scale: 1 trivial CRUD · 2 form + persistence + list · 3 business logic / several states · 4 integrations, payments, roles · 5 real-time, migrations, external systems. A 5 is an out-of-scope candidate — keep it only if it IS the core value.

### Out of scope
- Notifications push autres que les rappels d'habits
- Sync Apple Health, Google Fit, Strava
- Notification quand un ami valide une habit
- Système d'amis (ajout d'ami) — le groupe suffit
- Rôles au-delà de admin créateur / membre
- Habits non quotidiennes (hebdo, X fois par semaine)
- Badges, niveaux, boutique, avatars
- Chat, commentaires, réactions
- App mobile native, mode hors ligne
- Connexion sociale (Google, Apple), mot de passe oublié par SMS
- Multilingue (français uniquement)
- Back-office, modération

### Differentiation
Pression sociale légère : la régularité devient visible et comparée dans un petit groupe
d'amis. Points, séries et classement hebdomadaire remplacent la motivation solitaire des
apps de suivi solo.

## Constraints
- Développeur solo, stack maîtrisée : Node / Nest / React Router, pnpm
- Mobile-first : utilisable sur écran de téléphone dans un navigateur
- Budget minimal : hébergement gratuit ou bas coût, aucun service à abonnement fixe requis
- Dépendance externe : Stripe (Checkout + webhooks), commission par transaction
- RGPD : données personnelles d'étudiants (email, activité) — minimisation, suppression du compte possible
- Aucun secret dans un fichier versionné (`.env.local`)
- Délai : non fixé

## Success criteria
1. Les 13 features du périmètre sont déployées en production, smoke test vert.
2. Un premier panel réel : ≥ 3 groupes d'étudiants (≥ 3 membres chacun) actifs sur 4 semaines.
3. Signal de l'hypothèse : sur ces 4 semaines, taux de validation quotidienne ≥ 60 %
   (validations faites / validations attendues des habits actives), mesuré depuis les données
   de l'app. Sous 60 % → hypothèse réfutée, on revoit la gamification.
