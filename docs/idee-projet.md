# Idée du projet — habit-tracker

Habit tracker communautaire avec gamification.

- **Pour qui** : tout le monde (à préciser pour prioriser, ex. étudiants qui procrastinent).
- **Problème** : ces personnes procrastinent et n'arrivent pas à tenir leurs habitudes.

## Features complexes (complexité ≥ 4)

1. Abonnement premium Stripe Checkout (au-delà de 3 habits).
2. Webhooks Stripe : sync du statut d'abonnement (paiement, échec, annulation).
3. Limite de 3 habits en gratuit + gestion du downgrade (habits en trop).
4. Rappels push programmés selon le fuseau horaire de l'utilisateur.
5. Sync Apple Health (ex. habit « X pas par jour » validée automatiquement).
   - ⚠️ HealthKit n'a pas d'API web : nécessite une app iOS native ou Expo. Alternative : Strava / Google Fit (API REST).
6. Fil d'activité du groupe en temps réel.
7. Classement du groupe en direct.
8. Notification quand un ami valide une habit (push si hors ligne, in-app sinon).

## Prérequis des features temps réel

- Ajouter un ami, créer un groupe, inviter dans un groupe.
- Rôles dans un groupe : admin / membre.

## Choix techniques évoqués

- Temps réel : gateway WebSocket Nest (socket.io), salons par groupe.

## Setup Zero to Prod

- Zero to Prod installé, `/ztp-setup` pas encore lancé.
- `Merge mode` : `local` recommandé en solo, `pr` si revue GitHub.
