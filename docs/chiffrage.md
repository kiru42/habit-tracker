# Chiffrage · habit-tracker

## Grille

| Complexité | Jours-homme sans IA | Jours-homme avec IA | Pourquoi |
|---|---|---|---|
| 1 | 0,5 | 0,25 | Sans IA : une page ou un champ, sans règle (s01, s04), mais 2 à 3 critères à tester et la mise en page mobile, soit une demi-journée. Avec IA : génération quasi immédiate ; il reste la relecture et le test, soit la moitié. |
| 2 | 1 | 0,5 | Sans IA : un formulaire, sa validation serveur, une liste, des droits par utilisateur et 4 à 6 critères (s02, s05, s06), soit une journée. Avec IA : le CRUD se génère vite, mais un piège par story (fuseau, jeton à usage unique) demande une demi-journée de vérification. |
| 3 | 2 | 0,75 | Sans IA : des règles métier à plusieurs états (séries, taux hebdo par fuseau, limite concurrente de 10), et les cas limites à tester valent autant que le code, soit le double d'un 2. Avec IA : le gain est moindre (÷2,7 au lieu de ÷2), car les règles se vérifient à la main contre les critères. |
| 4 | 4 | 1,5 | Sans IA : une intégration externe ou une brique nouvelle (paiement et notifications signées, push navigateur, temps réel, rôles concurrents) ; il faut lire la doc du prestataire, tester en mode sandbox et gérer idempotence et désordre, soit le double d'un 3. Avec IA : la doc se lit plus vite, mais les essais contre le vrai prestataire ne s'accélèrent pas (÷2,7). |
| 5 | Interdite : à découper avant de chiffrer (règle de Zero to Prod) | — | — |

Forfaits : aucun. La Fondation est la seule ligne hors grille, justifiée sous le tableau des stories.
Écart toléré au recalcul : 20 % · les stories notées 4 dépendent de prestataires externes (paiement, push) dont le temps d'essai varie, et une marge plus serrée serait une précision factice à ce stade.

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

Prix client : 15 000 € HT au forfait (25 j × 600 €), entre 11 250 € (18,75 j avec IA) et 28 200 € (47 j sans IA) · proche du coût réel avec IA, plus une marge d'environ 6 j pour le risque du paiement, du push et du temps réel, et pour les checkpoints humains de chaque story.
Recalcul à l'aveugle (jours-homme sans IA) : 48 j (42 j de stories + 6 j de Fondation) · écart : +2,1 % (48 contre 47), dans la tolérance de 20 %. Les deux totaux coïncident, mais la répartition diffère : le recalcul met plus haut s02 (2,5), s06 (2), s10 (3) et s17 (3,5), à cause des fuseaux et des effets transverses du gel, et plus bas s09 (2,5), s13 (0,5), s14 et s15 (3). Les risques de dépassement qu'il désigne sont s18 (push sur iOS, planification sans service payant) et s19 (temps réel sur un hébergement gratuit).