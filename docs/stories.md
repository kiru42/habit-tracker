# User Stories — habit-tracker

> One story = one shippable slice, written to be executed by an agent.
> Id format: `s<number>-<short-slug>` — reused in every pipeline file and in the branch name.

Source des stories s01 à s20 : `docs/prd.md` (commit `c7afd05`) ; s21 et s22 :
`docs/intents/i001-landing-waitlist.md`.

Hors stories : le calcul du signal de l'hypothèse (PRD, « Hypothesis to verify ») ne change
aucun comportement du produit ; il passe par `/ztp-chore` une fois les données de validation
en place (après s06, s17). De même, la suppression des adresses de la liste d'attente après le
lancement (intention i001, contrainte RGPD, question ouverte (b)) passe par `/ztp-chore` ou un
ticket une fois le lancement daté.

## Story s01-legal-pages — Pages CGU et politique de confidentialité
Source: docs/prd.md

**As a** visiteur **I want** lire les CGU et la politique de confidentialité **so that** je sache à quoi je m'engage avant de créer un compte.

### Complexity
1

### Acceptance criteria
- [ ] AC1 — La page CGU est accessible sans être connecté et affiche son contenu.
- [ ] AC2 — La page politique de confidentialité est accessible sans être connecté et affiche son contenu.
- [ ] AC3 — Les deux pages sont liées depuis le pied de page de toutes les pages publiques.

### Dependencies
Aucune.

### Agentic notes
Contenu statique en français. Texte juridique fourni par le membre ; un texte provisoire
clairement marqué comme tel suffit pour livrer. Mobile-first.

## Story s02-signup-login — Inscription et connexion par email
Source: docs/prd.md

**As a** étudiant **I want** créer un compte avec mon email et me connecter **so that** je retrouve mes habits sur mon téléphone.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Une inscription avec email valide, mot de passe, nom affiché et CGU acceptées crée le compte et connecte l'utilisateur.
- [ ] AC2 — Une inscription sans acceptation des CGU est refusée et ne crée aucun compte.
- [ ] AC3 — Une inscription avec un email déjà utilisé est refusée sans révéler d'autre information sur le compte existant.
- [ ] AC4 — Une connexion avec les bons identifiants ouvre la session ; avec de mauvais identifiants, un message générique s'affiche.
- [ ] AC5 — La déconnexion ferme la session : une page protégée redirige alors vers la connexion.
- [ ] AC6 — Un utilisateur qui se connecte depuis un navigateur réglé sur un autre fuseau voit ensuite son jour local calculé dans ce nouveau fuseau.

### Dependencies
s01-legal-pages (lien vers les CGU dans le formulaire).

### Agentic notes
Pas de vérification d'email, pas de connexion sociale (hors périmètre). Mot de passe jamais
stocké en clair. Le fuseau enregistré sert à toutes les règles « jour local » (s06, s07, s10,
s18). Q1 tranchée : enregistré à l'inscription (vérifié par s06 AC1), mis à jour à chaque
connexion (AC6).
Données minimales (RGPD).

## Story s03-password-reset — Mot de passe oublié
Source: docs/prd.md

**As a** utilisateur **I want** réinitialiser mon mot de passe par email **so that** je récupère mon compte.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Une demande pour un email existant envoie un lien de réinitialisation ; pour un email inconnu, la réponse affichée est identique et aucun email n'est envoyé.
- [ ] AC2 — Le lien permet de définir un nouveau mot de passe, qui permet ensuite de se connecter.
- [ ] AC3 — Un lien déjà utilisé est refusé.
- [ ] AC4 — Un lien expiré est refusé.

### Dependencies
s02-signup-login.

### Agentic notes
Jeton à usage unique, durée de validité courte. Envoi d'email : réutilise le port email et
l'ADR du prestataire posés par la première story qui envoie un email (s22 si elle est livrée
avant ; sinon cette story les pose et s22 les réutilise). Budget minimal. Ne pas révéler l'existence d'un compte.

## Story s04-edit-display-name — Modifier son nom affiché
Source: docs/prd.md

**As a** utilisateur **I want** modifier mon nom affiché **so that** mon groupe me reconnaisse dans le classement et le fil.

### Complexity
1

### Acceptance criteria
- [ ] AC1 — Un nouveau nom valide est enregistré et affiché sur le profil.
- [ ] AC2 — Un nom vide est refusé et l'ancien nom est conservé.

### Dependencies
s02-signup-login.

### Agentic notes
Le nom est saisi à l'inscription (s02) ; cette story ajoute seulement sa modification.
Le classement et le fil (s10, s11) lisent ce nom.

## Story s05-manage-habits — Créer, modifier, archiver ses habits
Source: docs/prd.md

**As a** utilisateur **I want** gérer mes habits quotidiennes **so that** je suive ce que je veux installer.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Créer une habit avec un nom l'ajoute à la liste des habits actives.
- [ ] AC2 — Modifier le nom d'une habit met à jour la liste.
- [ ] AC3 — Archiver une habit la retire de la liste des habits actives.
- [ ] AC4 — Un utilisateur ne voit et ne modifie que ses propres habits.

### Dependencies
s02-signup-login.

### Agentic notes
Habits quotidiennes uniquement (hebdo hors périmètre). Pas de limite ici : elle arrive en
s13. La date de création et d'archivage compte pour les validations attendues du signal :
les conserver.

## Story s06-check-habit — Valider une habit du jour
Source: docs/prd.md

**As a** utilisateur **I want** valider mes habits du jour et voir mon historique **so that** je suive ma régularité.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Valider une habit active pour le jour local de l'utilisateur l'affiche comme faite aujourd'hui.
- [ ] AC2 — Une habit ne peut être validée qu'une fois par jour local.
- [ ] AC3 — Annuler une validation le jour même la remet à faire.
- [ ] AC4 — Une validation d'un jour passé ne peut être ni créée ni annulée.
- [ ] AC5 — L'historique d'une habit liste les jours validés.
- [ ] AC6 — L'historique d'une habit archivée reste consultable.

### Dependencies
s05-manage-habits.

### Agentic notes
« Jour local » = date dans le fuseau de l'utilisateur, jamais la date du serveur. Piège :
minuit local ≠ minuit UTC ; tester un utilisateur hors UTC.

## Story s07-points-streaks — Points et séries
Source: docs/prd.md

**As a** utilisateur **I want** gagner des points et voir mes séries **so that** je sois motivé à rester régulier.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Valider une habit ajoute 10 points au total affiché sur le profil ; annuler la validation les retire.
- [ ] AC2 — Une habit validée les deux jours locaux précédents et pas encore aujourd'hui affiche une série de 2 sur le profil ; après sa validation du jour, le profil affiche 3.
- [ ] AC3 — Une habit validée un jour local, puis non validée le lendemain, affiche une série de 0 sur le profil le surlendemain ; une validation ce jour-là la porte à 1.
- [ ] AC4 — Le profil affiche le total de points et la série de chaque habit active.

### Dependencies
s06-check-habit.

### Agentic notes
Barème (Q2, tranchée) : 10 points par validation, sans bonus ; une série par habit. Calcul
sur le jour local (Q1).

## Story s08-create-join-group — Créer un groupe et le rejoindre par lien
Source: docs/prd.md

**As a** étudiant **I want** créer un groupe et y inviter mes amis par un lien **so that** on se motive ensemble.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Créer un groupe en fait l'admin et génère un lien d'invitation permanent.
- [ ] AC2 — Un utilisateur connecté qui ouvre le lien rejoint le groupe comme membre.
- [ ] AC3 — Un visiteur non connecté qui ouvre le lien est invité à se connecter ou s'inscrire, puis rejoint le groupe.
- [ ] AC4 — Un utilisateur déjà dans un groupe ne peut ni en créer ni en rejoindre un autre.
- [ ] AC5 — Rejoindre un groupe de 10 membres est refusé avec un message.
- [ ] AC6 — Un membre voit la liste des membres de son groupe avec leur nom affiché et leur rôle.

### Dependencies
s02-signup-login.

### Agentic notes
Lien non devinable, sans expiration ni régénération (hors périmètre). Piège : deux
utilisateurs qui rejoignent en même temps un groupe de 9 — la limite doit tenir.

## Story s09-leave-group — Quitter un groupe, retirer un membre, transfert d'admin
Source: docs/prd.md

**As a** membre ou admin **I want** quitter le groupe ou en retirer un membre **so that** le groupe reste celui de personnes qui jouent le jeu.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Un membre qui quitte le groupe n'en fait plus partie et peut en rejoindre un autre.
- [ ] AC2 — L'admin peut retirer un membre ; un simple membre ne le peut pas.
- [ ] AC3 — Quand l'admin quitte le groupe, le rôle d'admin passe au membre le plus ancien.
- [ ] AC4 — Quand le dernier membre quitte, le groupe est supprimé et son lien ne fonctionne plus.
- [ ] AC5 — Un membre retiré n'accède plus aux pages du groupe.

### Dependencies
s08-create-join-group.

### Agentic notes
Risque (4) : autorisation admin/membre et transitions d'état concurrentes (admin qui part
pendant qu'un membre est retiré). « Plus ancien » = date d'arrivée dans le groupe. Ces règles
de transfert sont réutilisées par s12. Le signal compte un membre jusqu'à son départ : garder
la date de départ.

## Story s10-weekly-leaderboard — Classement hebdomadaire du groupe
Source: docs/prd.md

**As a** membre **I want** voir le classement de mon groupe sur la semaine **so that** je compare ma régularité à celle de mes amis.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Le classement range les membres par taux de régularité de la semaine (validations faites / attendues), du plus haut au plus bas.
- [ ] AC2 — Deux membres au même taux partagent le même rang ; les points gagnés dans la semaine (lundi–dimanche local) sont affichés sans servir à départager.
- [ ] AC3 — Un membre dans le fuseau UTC-5 qui valide une habit le dimanche à 22 h, heure locale (lundi 3 h UTC), voit cette validation comptée dans le taux de la semaine qui se termine ; le lundi en heure locale, son taux de la nouvelle semaine ne la compte pas.
- [ ] AC4 — Quand un membre valide une habit, un autre membre qui ouvre ensuite l'écran du classement voit le taux du premier mis à jour.
- [ ] AC5 — Seuls les membres du groupe peuvent voir son classement.
- [ ] AC6 — Un membre sans habit active sur la semaine apparaît en dernier, sans taux ni rang.

### Dependencies
s07-points-streaks, s08-create-join-group.

### Agentic notes
Validations attendues = une par habit active et par jour de la semaine, du lundi au jour local en cours inclus (même règle que
le signal, PRD). Un membre sans habit : AC6 (Q3, tranchée). Piège : membres dans des fuseaux
différents.

## Story s11-activity-feed — Fil d'activité du groupe
Source: docs/prd.md

**As a** membre **I want** voir les validations récentes de mon groupe **so that** je voie que les autres avancent.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Le fil liste les validations des 7 derniers jours des membres du groupe, la plus récente en premier, avec le nom affiché et l'habit ; une validation plus ancienne n'y figure pas.
- [ ] AC2 — Une validation annulée disparaît du fil.
- [ ] AC3 — Quand un membre valide une habit, un autre membre qui ouvre ensuite l'écran du fil voit cette validation en tête.
- [ ] AC4 — Seuls les membres du groupe peuvent voir son fil.

### Dependencies
s06-check-habit, s08-create-join-group.

### Agentic notes
Borne : les 7 derniers jours (au plus 10 membres, volume borné), sans pagination. Pas de commentaires
ni réactions (hors périmètre).

## Story s12-delete-account — Supprimer son compte
Source: docs/prd.md

**As a** utilisateur **I want** supprimer mon compte et mes données **so that** plus rien ne reste de moi dans l'app.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Après confirmation, le compte, les habits, les validations et les points de l'utilisateur sont effacés et la session est fermée.
- [ ] AC2 — L'utilisateur est retiré de son groupe ; s'il était admin, le rôle passe au membre le plus ancien ; s'il était seul, le groupe est supprimé.
- [ ] AC3 — Ses validations n'apparaissent plus dans le fil ni dans le classement du groupe.
- [ ] AC4 — Se connecter avec ses anciens identifiants échoue.

### Dependencies
s09-leave-group, s10-weekly-leaderboard, s11-activity-feed.

### Agentic notes
Réutiliser les règles de départ de s09. RGPD : effacement réel, pas un simple drapeau.
Le cas d'un abonnement actif : suppression refusée dès s14, acceptée en s16 une fois la
résiliation programmée.

## Story s13-free-habit-limit — Limite de 3 habits en gratuit
Source: docs/prd.md

**As a** utilisateur gratuit **I want** savoir que je suis limité à 3 habits actives **so that** je comprenne ce qu'apporte le premium.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Un utilisateur gratuit avec 3 habits actives ne peut pas en créer une quatrième ; un message l'explique.
- [ ] AC2 — Les habits archivées ne comptent pas dans la limite.

### Dependencies
s05-manage-habits.

### Agentic notes
Contrôle côté serveur, pas seulement à l'écran. Le lien vers le premium arrive en s14.
Le gel en cas de downgrade est en s17.

## Story s14-subscribe-premium — S'abonner au premium
Source: docs/prd.md

**As a** utilisateur gratuit **I want** m'abonner au premium **so that** je crée autant d'habits que je veux.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Depuis l'app, l'utilisateur est redirigé vers la page de paiement hébergée du prestataire, pour l'offre mensuelle à prix unique, sans essai.
- [ ] AC2 — À la réception de la notification de paiement réussi, le compte devient premium.
- [ ] AC3 — Une notification dont la signature est invalide est rejetée et ne change rien.
- [ ] AC4 — Un utilisateur premium peut créer plus de 3 habits actives.
- [ ] AC5 — Le retour depuis la page de paiement, avant la notification, n'active pas le premium.
- [ ] AC6 — Un utilisateur premium qui demande la suppression de son compte la voit refusée ; un message explique qu'il doit d'abord résilier son abonnement.

### Dependencies
s13-free-habit-limit, s12-delete-account.

### Agentic notes
Risque (4) : intégration de paiement externe. Le statut ne vient que des notifications
signées, jamais de l'URL de retour. Clés dans `.env.local`, mode test du prestataire en
développement. AC6 : l'app ne résilie jamais elle-même ; sans ce refus, un compte supprimé
resterait prélevé jusqu'à s16. s16 assouplit la règle pour une résiliation programmée.
État transitoire accepté : entre s14 et s16, un premium ne peut pas supprimer son compte ;
s14, s15 et s16 sont livrées avant l'ouverture au panel.

## Story s15-subscription-sync — Synchroniser échecs et annulations
Source: docs/prd.md

**As a** utilisateur premium **I want** que mon statut suive mon abonnement réel **so that** je ne perde pas le premium par erreur ni ne le garde sans payer.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Après une notification d'échec de paiement, le compte reste premium tant que le prestataire relance ; à l'annulation définitive, il repasse en gratuit.
- [ ] AC2 — Une notification d'annulation fait repasser le compte en gratuit à la fin de la période payée.
- [ ] AC3 — Une même notification reçue deux fois ne produit qu'un seul effet.
- [ ] AC4 — Des notifications reçues dans le désordre aboutissent au statut correspondant au dernier état réel.
- [ ] AC5 — Une notification qui vise un compte supprimé est acceptée comme reçue par le prestataire et ne produit aucun effet.

### Dependencies
s14-subscribe-premium.

### Agentic notes
Risque (4) : idempotence et ordre des événements. Se fier à l'état fourni par le prestataire
plutôt qu'à l'ordre d'arrivée. Le passage en gratuit déclenche le gel de s17.

## Story s16-manage-subscription — Gérer son abonnement
Source: docs/prd.md

**As a** utilisateur premium **I want** résilier, changer de carte et voir mes factures **so that** je garde la main sur mon paiement.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Un utilisateur premium est redirigé vers l'espace client du prestataire depuis l'app.
- [ ] AC2 — Un utilisateur qui n'a jamais été abonné ne voit pas cet accès ; un ex-premium repassé en gratuit le voit toujours, pour ses factures.
- [ ] AC3 — Le retour depuis l'espace client ramène l'utilisateur dans l'app.
- [ ] AC4 — Le message de refus de suppression du compte (s14 AC6) renvoie vers l'espace client.
- [ ] AC5 — Avec une résiliation programmée, la suppression du compte est acceptée.

### Dependencies
s15-subscription-sync, s12-delete-account.

### Agentic notes
Aucune résiliation ni facturation dans l'app (hors périmètre) : l'app ne résilie jamais
l'abonnement elle-même, y compris à la suppression du compte. Décision produit : la
suppression d'un compte premium exige une résiliation programmée (refus posé en s14).

## Story s17-downgrade-freeze — Geler les habits en trop au downgrade
Source: docs/prd.md

**As a** utilisateur repassé en gratuit **I want** garder 3 habits actives et retrouver les autres si je me réabonne **so that** je ne perde pas mon historique.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Au passage en gratuit avec plus de 3 habits actives, les 3 plus anciennes (date de création) restent actives et les autres apparaissent comme gelées.
- [ ] AC2 — Une habit gelée ne peut pas être validée et ne compte pas dans les validations attendues.
- [ ] AC3 — Le gel ne casse pas la série et ne retire aucun point.
- [ ] AC4 — Au réabonnement, les habits gelées redeviennent actives et leur série reprend à sa valeur d'avant le gel : les jours gelés ne comptent pas comme manqués.
- [ ] AC5 — Une habit gelée conserve son historique.
- [ ] AC6 — Un utilisateur gratuit avec 3 habits actives et des habits gelées archive une habit active : aucune habit gelée ne redevient active, et il peut créer une nouvelle habit.
- [ ] AC7 — Une habit gelée peut être archivée mais pas renommée.

### Dependencies
s15-subscription-sync, s07-points-streaks.

### Agentic notes
Risque (4) : plusieurs états (active, archivée, gelée), effet sur séries, classement (s10) et
signal de l'hypothèse. Garder la date de gel et de dégel.

## Story s18-habit-reminders — Rappels push
Source: docs/prd.md

**As a** utilisateur **I want** recevoir un rappel à l'heure choisie si je n'ai pas encore validé **so that** je n'oublie pas mon habit.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — L'utilisateur peut définir ou retirer une heure de rappel sur une habit.
- [ ] AC2 — À l'heure choisie dans le fuseau de l'utilisateur, un rappel est envoyé si l'habit n'est pas validée ce jour local.
- [ ] AC3 — Aucun rappel n'est envoyé si l'habit est déjà validée, archivée ou gelée.
- [ ] AC4 — Si la permission de notification est refusée, l'app fonctionne sans rappel et explique pourquoi il n'y en a pas.

### Dependencies
s06-check-habit, s17-downgrade-freeze.

### Agentic notes
Risque (4) : notifications du navigateur sur téléphone (support variable selon OS et
navigateur), planification, fuseaux. Aucun service à abonnement fixe (budget). Aucune autre
notification push (hors périmètre).

## Story s19-live-leaderboard — Classement en direct
Source: docs/prd.md

**As a** membre **I want** voir le classement bouger dès qu'un ami valide **so that** la pression sociale soit immédiate.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Quand un membre valide ou annule une habit, le classement ouvert par les autres membres du groupe se met à jour sans recharger.
- [ ] AC2 — Un utilisateur ne reçoit que les mises à jour de son propre groupe.
- [ ] AC3 — Un membre qui quitte ou est retiré du groupe cesse de recevoir ses mises à jour.
- [ ] AC4 — Une validation faite par un membre pendant la coupure de connexion d'un autre membre apparaît dans le classement ouvert de ce dernier dès le retour de la connexion, sans recharger.

### Dependencies
s10-weekly-leaderboard, s09-leave-group.

### Agentic notes
Risque (4) : première brique temps réel du produit (cette story l'installe). Issu du split de
la feature temps réel (5) du PRD. Le classement de base (s10) reste la source de vérité.

## Story s20-live-feed — Fil d'activité en direct
Source: docs/prd.md

**As a** membre **I want** voir les validations du groupe arriver en direct **so that** je sache tout de suite quand un ami avance.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Une nouvelle validation d'un membre apparaît dans le fil ouvert des autres membres sans recharger.
- [ ] AC2 — Une validation annulée disparaît du fil ouvert des autres membres sans recharger.
- [ ] AC3 — Un utilisateur ne reçoit que le fil de son propre groupe.
- [ ] AC4 — Un membre qui quitte ou est retiré du groupe cesse de recevoir son fil.
- [ ] AC5 — Une validation faite par un membre pendant la coupure de connexion d'un autre membre apparaît dans le fil ouvert de ce dernier dès le retour de la connexion, sans recharger.

### Dependencies
s19-live-leaderboard, s11-activity-feed.

### Agentic notes
Réutilise la brique temps réel de s19. Pas de notification quand un ami valide (hors périmètre).

## Story s21-landing-page — Présenter le produit sur la landing
Source: docs/intents/i001-landing-waitlist.md

**As a** étudiant arrivé par un lien partagé **I want** comprendre en un coup d'œil ce que fait l'app **so that** j'aie envie de m'inscrire avec mon groupe.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — La racine `/` affiche la landing sans être connecté : ce que fait l'app et le principe du groupe (points, séries, classement).
- [ ] AC2 — La landing porte le pied de page public, avec les liens CGU et confidentialité.

### Dependencies
s01-legal-pages (layout public et pied de page). Prérequis hors story : le layout public et
les blocs de landing ajoutés par `/ztp-design-system`.

### Agentic notes
Remplace la page provisoire `pages/home` (exception nommée de la rule layout-gabarits, à
retirer). Le smoke E2E (`apps/web/e2e/smoke.spec.ts`) vérifie « API : ok » sur `/` : il est
à réécrire dans cette story pour garder un parcours qui joint l'API. Tokens Bonbon seulement ;
blocs inspirés de Magic UI, Aceternity UI et shadcn blocks, adaptés par `/ztp-design-system`,
jamais copiés dans la story. Tutoiement. Itérer une section à la fois avec relecture du membre.
L'appel à rejoindre la liste d'attente et son formulaire arrivent avec s22 : aucun bouton ni
ancre vers un formulaire absent dans cette story.

## Story s22-waitlist-signup — S'inscrire sur la liste d'attente
Source: docs/intents/i001-landing-waitlist.md

**As a** étudiant intéressé **I want** laisser mon email pour être prévenu du lancement **so that** mon groupe et moi puissions démarrer dès l'ouverture.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — L'appel à rejoindre la liste d'attente, sur la landing, mène au formulaire d'inscription, qui affiche la finalité « te prévenir du lancement » à côté de la case de consentement.
- [ ] AC2 — Un email valide avec le consentement coché enregistre une inscription en attente et envoie un email de confirmation ; la page affiche de vérifier sa boîte.
- [ ] AC3 — Sans consentement coché, l'inscription est refusée et rien n'est enregistré ni envoyé.
- [ ] AC4 — Le lien de confirmation passe l'inscription de « en attente » à « confirmée » et affiche une confirmation.
- [ ] AC5 — Un lien de confirmation inconnu ou déjà utilisé est refusé sans rien modifier.
- [ ] AC6 — Une deuxième inscription avec un email déjà inscrit affiche la même réponse qu'une nouvelle inscription et ne crée pas de doublon.

### Dependencies
s21-landing-page.

### Agentic notes
Risque (4) : première story qui envoie un email. Le prestataire (gratuit ou bas coût, réutilisé
par s03) se tranche par une ADR dans cette story, derrière un port email (deux adapters :
production + test, conventions du projet). Double opt-in pour la liste d'attente seulement :
l'exclusion « Vérification de l'email » du PRD reste vraie pour les comptes (décision de
périmètre de l'intention). RGPD : email seul, finalité « te prévenir du lancement » affichée à
côté du consentement ; ne pas révéler si un email est déjà inscrit. Route publique soumise à
la limitation de débit comme connexion et inscription (docs/architecture.md). Nouvelle table :
migration et base dédiée de sandbox. Le nombre d'inscrits confirmés se lit hors de l'app
(SQL ou `/ztp-ops`) : aucun écran. Suppression des adresses après le lancement et email
d'annonce : questions reportées de l'intention, hors de cette story.

## Questions ouvertes (à trancher avant le plan de la story concernée)

- **Q1 (s02, s06)** — Tranchée : fuseau du navigateur enregistré à l'inscription, mis à jour à chaque connexion (s02 AC6).
- **Q2 (s07)** — Tranchée : 10 points par validation, sans bonus ; série par habit (s07 AC1).
- **Q3 (s10)** — Tranchée : affiché en dernier, sans taux ni rang (s10 AC6).
- **Q4 (s17)** — Tranchée : les 3 plus anciennes restent actives, sans choix de l'utilisateur (s17 AC1).
- **Q5 (s15)** — Tranchée : premium conservé pendant les relances, gratuit à l'annulation définitive (s15 AC1).
