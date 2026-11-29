# Chiffrage · habit-tracker

## Grille

| Complexité | Jours-homme sans IA | Jours-homme avec IA | Pourquoi |
|---|---|---|---|
| 1 | 0,5 | 0,25 | Référence par défaut (grille vide) : contenu statique ou un champ |
| 2 | 1 | 0,5 | Référence par défaut : formulaire, enregistrement, liste |
| 3 | 2 | 0,75 | Référence par défaut : logique métier, plusieurs états |
| 4 | 4 | 1,5 | Référence par défaut : intégrations, paiement, rôles |
| 5 | Interdite : à découper avant de chiffrer (règle de Zero to Prod) | — | — |

Forfaits : <aucun, ou lesquels et pourquoi>
Écart toléré au recalcul : <seuil> · <raison>

## Stories

| Story | Complexité | Jours-homme sans IA | Jours-homme avec IA |
|---|---|---|---|
| Fondation | hors grille | 5 | 2 |
| s01-legal-pages | 1 | 0,5 | 0,25 |
| s02-signup-login | 2 | 1 | 0,5 |
| s03-password-reset | 2 | 1 | 0,5 |
| s04-edit-display-name | 1 | 0,5 | 0,25 |
| s05-manage-habits | 2 | 1 | 0,5 |
| s06-check-habit | 2 | 1 | 0,5 |
| s07-points-streaks | 3 | 2 | 0,75 |
| s08-create-join-group | 3 | 2 | 0,75 |
| s09-leave-group | 4 | 4 | 1,5 |
| s10-weekly-leaderboard | 3 | 2 | 0,75 |
| s11-activity-feed | 2 | 1 | 0,5 |
| s12-delete-account | 2 | 1 | 0,5 |
| s13-free-habit-limit | 2 | 1 | 0,5 |
| s14-subscribe-premium | 4 | 4 | 1,5 |
| s15-subscription-sync | 4 | 4 | 1,5 |
| s16-manage-subscription | 3 | 2 | 0,75 |
| s17-downgrade-freeze | 4 | 4 | 1,5 |
| s18-habit-reminders | 4 | 4 | 1,5 |
| s19-live-leaderboard | 4 | 4 | 1,5 |
| s20-live-feed | 3 | 2 | 0,75 |
| Total | 20 stories + fondation | 47 | 18,75 |

Fondation (hors grille) : stack et fondation vérifiée (`/ztp-architect`), base de données, CI, environnements et déploiement sur un hébergement gratuit, design system mobile-first (`/ztp-design-system`). Sans IA : 5 j, un jour par bloc (architecture, setup, CI, déploiement, design system). Avec IA : 2 j, car la génération est rapide mais chaque phase a un checkpoint humain et le déploiement se règle par essais.
Sous-total des 20 stories seules : 42 j sans IA · 16,75 j avec IA.

Prix client : <forfait, entre les deux totaux × ton TJM> · <pourquoi ce niveau>
Recalcul à l'aveugle (jours-homme sans IA) : <total> · écart : <%>