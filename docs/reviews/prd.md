# Relecture du PRD — habit-tracker

Relecture de `docs/prd.md` (commit `3858eff`) et `docs/brief.md`, en session neuve.
Chaque point se clôt par **Corrigé** ou **Refusé : <raison>**.

## Grille

- [x] `docs/brief.md` existe.
- [x] Le périmètre contient AuthN (l.39), des rôles (l.46), une intégration externe (Stripe, l.50-52) et au moins 2 briques au choix (paiement, push planifié l.54, temps réel l.55) — à confronter à la liste de la leçon.
- [x] Au moins 4 features notées 4 ou plus (7 : l.46, 50-55).
- [x] Le problème dit ce que les utilisateurs font aujourd'hui et ce que ça leur coûte (l.5-7) — coût qualitatif, voir point 5.
- [x] Les utilisateurs sont un segment nommé (l.10-11).
- [x] L'hypothèse tient en une phrase (l.14), avec un signal mesurable (l.17-24), et dit si elle est vérifiée (l.26).
- [x] Chaque feature a une complexité de 1 à 5, chaque 4 ou 5 a sa raison — deux notes discutables, voir point 3.
- [x] Le périmètre peut porter au moins 15 stories, dont au moins 5 de complexité 4 ou plus (17 features, 7 notées ≥ 4) — marge fragile, voir point 3.
- [x] Le hors-périmètre est exhaustif : 22 lignes (l.60-80), refus du brief tracés.
- [x] Les critères de succès sont mesurables, et l'un d'eux reprend le signal (critère 3, l.99) — voir point 2.
- [ ] Aucun comment : ni stack, ni schéma de données, ni librairie — voir point 1.
- [x] Pas de relecture précédente.

## Points

1. **Aucun comment** — plusieurs lignes décrivent le comment :
   - l.88 « Node / Nest / React Router, pnpm » : choix de stack → retirer, ou réduire à « développeur solo » ; la stack relève de `/ztp-architect`.
   - l.55 « WebSocket, salons par groupe » → « mise à jour en direct du classement et du fil pour les membres du groupe ».
   - l.54 « Web Push » → « notification sur le téléphone, depuis le navigateur ».
   - l.44 « une ligne par jour » et l.49 « effacement en cascade » (schéma de données) → « une validation par habit et par jour » et « toutes ses données sont effacées ».
   - l.47-48 « calculé / affiché à la consultation » → « à jour à chaque ouverture de l'écran ».
   - l.24 « script versionné dans le repo » et l.93 « `.env.local` » (outillage) → « calculé de façon reproductible sur les données de production » ; la règle des secrets va dans l'architecture.
   - À trancher : le nom « Stripe » (l.50-53, 91) — acceptable selon moi (intégration externe exigée, le Customer Portal façonne l'expérience), sinon « prestataire de paiement ».

   Statut : Corrigé (stack, WebSocket, Web Push, schéma, consultation, script, `.env.local`). Nom « Stripe » remplacé par « prestataire de paiement ».

2. **Critères de succès mesurables** — l.97 (ex-l.98) : « actifs » n'est pas défini. Proposition : « ≥ 3 membres ayant au moins une validation chaque semaine pendant les 4 semaines », ou un autre seuil chiffré.

   Statut : Corrigé.

3. **Raison des 4 et 5** — l.52 : le Customer Portal est surtout une redirection ; la raison « retour du statut par webhook » recoupe la l.51 → 2 ou 3. l.53 : « plusieurs états » correspond à un 3 sur l'échelle (l.57). Si les deux baissent, il reste 5 features ≥ 4 : la case « 5 stories ≥ 4 » tient sans marge. Proposition : justifier ces deux 4 par une difficulté propre, ou accepter la baisse.

   Statut : Corrigé. Portal passé à 3 ; Limite + downgrade gardée à 4 avec une raison propre. Il reste 6 features ≥ 4.

4. **Hypothèse** — l.18 : un membre « inscrit depuis au moins 7 jours » arrivé en semaine 4 pèse autant dans la médiane qu'un membre présent 4 semaines. Proposition : durée minimale d'observation (ex. 14 jours), ou pondération.

   Statut : Corrigé. Population limitée aux membres observés au moins 14 jours sur les 4 semaines (arrivée → fin de période ou départ).

5. **Problème (facultatif)** — l.5-7 : le coût n'est pas chiffré. Proposition : un ordre de grandeur si tu en as un (durée avant abandon de l'app solo, révisions manquées) ; sinon laisser tel quel.

   Statut : Refusé : pas de donnée fiable disponible, le coût qualitatif est jugé suffisant.
