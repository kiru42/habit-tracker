---
id: i001-landing-waitlist
validated: yes
source: repo
author: Kiruban Premkumar
validated-by: Kiruban Premkumar
validated-at: 2026-12-06T22:26:43Z
---
# Intent — Landing publique avec liste d'attente

## Problem
L'hypothèse ne se vérifie que sur un panel réel d'au moins 3 groupes d'étudiants actifs pendant
4 semaines (PRD, critère de succès 2). Aujourd'hui, rien ne permet de faire connaître le produit
ni de repérer des étudiants intéressés avant qu'il soit prêt : le recrutement du panel
commencerait à zéro, à la livraison.

## Expected outcome
Au lancement de l'app, la liste d'attente compte assez d'inscrits pour former au moins 3 groupes
pilotes. Signal : **30 inscrits confirmés au lancement**.

## Affected users
Étudiants qui procrastinent, souvent en groupe d'amis ou de camarades (3 à 10), qui arrivent
sur la landing depuis leur téléphone par un lien partagé (réseaux, groupe de classe,
bouche-à-oreille), et laissent leur email pour être prévenus du lancement.

## Constraints
- RGPD : l'email seul est collecté, avec un consentement explicite et une finalité annoncée
  (« te prévenir du lancement ») ; les adresses sont supprimées après le lancement.
- Double opt-in : une inscription ne compte qu'après le clic sur l'email de confirmation.
- Le nombre d'inscrits confirmés se lit hors de l'app (requête SQL ou rapport `/ztp-ops`) :
  aucun écran de statistiques ni back-office.
- La landing remplace la page provisoire `/`. Elle utilise les tokens du design system Bonbon et
  s'inspire de Magic UI, Aceternity UI et shadcn blocks. Elle dépend du layout public à ajouter
  par `/ztp-design-system`.
- Budget minimal : aucun service tiers payant. L'email de confirmation passe par le prestataire
  d'email gratuit ou bas coût qui servira aussi à s03.
- La landing se fait à part des stories du cœur de boucle, sans se glisser dans l'une d'elles.

## Open questions
Toutes reportées, aucune bloquante :
- (a) Choix du prestataire d'email : ADR à la première story qui envoie un email, ici la liste
  d'attente, avant s03.
- (b) Délai exact de suppression des adresses après le lancement.
- (c) Moment du « lancement » (livraison de s01 à s11 ?) et envoi de l'email qui l'annonce.

## Scope decisions
L'exclusion « Vérification de l'email » du PRD est maintenue pour les comptes. Le double opt-in
est accepté pour la liste d'attente seulement. La landing et sa liste d'attente s'ajoutent au
périmètre, hors des 17 features du cœur de boucle. Décision de Kiruban Premkumar, 2026-12-06.

## Origin
Choix de la stratégie de landing en session du 2026-12-06 : lancement rapide, la landing
d'abord, pour recruter le panel du critère de succès 2.

## Stories
- s21-landing-page
- s22-waitlist-signup
