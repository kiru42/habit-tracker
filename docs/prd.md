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
Avec la gamification (points, séries, classement du groupe), les étudiants atteignent une
régularité d'au moins 60 % sur leurs habitudes. Seuil absolu assumé : pas de groupe témoin,
aucune prétention causale.
Signal :
- Population : les membres des groupes du panel (critère de succès 2) observés au moins 14 jours
  sur les 4 semaines, de leur arrivée dans le groupe à la fin de la période ou à leur départ.
- Taux par utilisateur sur les 4 semaines : validations faites / validations attendues.
- Validations attendues : une par habit et par jour où l'habit est active, de sa création à
  son archivage ou à son gel par downgrade ; un membre qui quitte le panel ne compte que
  jusqu'à son départ.
- Seuil : médiane des taux par utilisateur ≥ 60 %.
- Source : calcul reproductible sur les données de production (pas d'écran).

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
| Compte : inscription / connexion par email, acceptation des CGU | 2 | formulaire + persistance |
| Mot de passe oublié par email | 2 | jeton à usage unique, envoi d'email |
| Profil : nom affiché (dans le classement et le fil) | 1 | un champ modifiable |
| Pages statiques CGU et politique de confidentialité | 1 | contenu statique |
| Habits quotidiennes : créer, modifier, archiver | 2 | CRUD simple |
| Valider une habit du jour, l'annuler le jour même, historique ; pas de validation rétroactive | 2 | une validation par habit et par jour, liste |
| Points & séries (streaks) | 3 | règles de calcul, jours manqués, jour local de l'utilisateur |
| Groupe : créer, inviter par lien permanent, rejoindre, quitter, l'admin retire un membre ; un seul groupe par utilisateur, 10 membres max ; admin parti → rôle transféré au membre le plus ancien, groupe supprimé quand il n'a plus de membre | 4 | rôles admin / membre, transfert, limite |
| Classement hebdomadaire du groupe (base : à jour à chaque ouverture de l'écran) — rang au taux de régularité de la semaine, points affichés sans départager ; semaine lundi–dimanche selon le jour local de chaque membre | 3 | agrégation par période et par fuseau |
| Fil d'activité du groupe (base : à jour à chaque ouverture de l'écran) | 2 | liste des validations récentes |
| Supprimer son compte et ses données | 2 | toutes ses données effacées, retrait du groupe, transfert d'admin |
| Abonnement premium via la page de paiement hébergée du prestataire de paiement : habits illimitées, mensuel, prix unique, sans essai | 4 | intégration paiement externe |
| Notifications du prestataire de paiement : sync du statut d'abonnement (paiement, échec, annulation) | 4 | événements externes, signature, idempotence |
| Gérer son abonnement via l'espace client du prestataire de paiement (résilier, changer de carte, factures) | 3 | redirection vers un écran hébergé par le prestataire ; le statut revient par ses notifications (ligne précédente) |
| Limite de 3 habits en gratuit + gestion du downgrade (habits en trop gelées) | 4 | choix des habits gelées, effet sur séries, points et signal de l'hypothèse, réactivation au réabonnement, événements de paiement reçus dans le désordre |
| Rappels push : heure optionnelle par habit, dans le fuseau de l'utilisateur, envoyé seulement si l'habit n'est pas validée ; permission refusée → l'app fonctionne sans rappel et l'explique | 4 | notification sur le téléphone depuis le navigateur, planification, fuseaux |
| Temps réel : ajoute aux classement et fil de base leur mise à jour en direct pour les membres du groupe | 5 | temps réel ; gardé car la visibilité immédiate du groupe porte l'hypothèse |

Scale: 1 trivial CRUD · 2 form + persistence + list · 3 business logic / several states · 4 integrations, payments, roles · 5 real-time, migrations, external systems. A 5 is an out-of-scope candidate — keep it only if it IS the core value.

### Out of scope
- Notifications push autres que les rappels d'habits
- Sync Apple Health, Google Fit, Strava
- Notification quand un ami valide une habit
- Système d'amis (ajout d'ami) — le groupe suffit
- Rôles au-delà de admin créateur / membre
- Appartenance à plusieurs groupes
- Régénération, révocation ou expiration du lien d'invitation
- Suppression d'un groupe par son admin
- Habits non quotidiennes (hebdo, X fois par semaine)
- Validation rétroactive, modification de l'historique passé
- Badges, niveaux, boutique, avatars
- Chat, commentaires, réactions
- App mobile native, mode hors ligne
- Connexion sociale (Google, Apple), mot de passe oublié par SMS
- Vérification de l'email, changement d'email ou de mot de passe
- Premium au-delà des habits illimitées, abonnement annuel, essai gratuit
- Résiliation ou facturation dans l'app (tout passe par l'espace client du prestataire de paiement)
- TVA automatique, remboursements dans l'app (manuels, côté prestataire de paiement)
- Export des données personnelles (portabilité)
- Multilingue (français uniquement)
- Back-office, modération, écran de statistiques

### Differentiation
Pression sociale légère : la régularité devient visible et comparée dans un petit groupe
d'amis. Points, séries et classement hebdomadaire remplacent la motivation solitaire des
apps de suivi solo.

## Constraints
- Développeur solo
- Mobile-first : utilisable sur écran de téléphone dans un navigateur
- Budget minimal : hébergement gratuit ou bas coût, aucun service à abonnement fixe requis
- Dépendance externe : un prestataire de paiement (page de paiement hébergée, notifications d'événements, espace client), commission par transaction
- RGPD : données personnelles d'étudiants (email, activité) — minimisation, suppression du compte possible
- Délai : non fixé

## Success criteria
1. Les 17 features du périmètre sont déployées en production, smoke test vert.
2. Un premier panel réel : ≥ 3 groupes d'étudiants actifs sur 4 semaines. Un groupe est actif
   s'il compte ≥ 3 membres ayant chacun au moins une validation chaque semaine des 4 semaines.
3. Signal de l'hypothèse (défini plus haut) : médiane des taux de régularité par utilisateur
   ≥ 60 % sur ces 4 semaines. Sous 60 % → hypothèse
   réfutée, on revoit la gamification.
