---
story: s01-legal-pages
screen: derived
validated: yes
---

# Design — s01-legal-pages

## New or derived
**Dérivé.** Les deux pages composent ce que le produit livre déjà : le gabarit `DocumentTemplate`
sous le layout `PublicShell`, ajoutés au design system le 6 décembre 2026 (PR #23) et montrés sur
`/gabarits/document` et `/gabarits/document/autre`. Aucune maquette : l'écran de référence existe.

La research (« écart du design system », questions ouvertes 1) est antérieure à cet ajout :
l'écart est comblé, il n'y en a plus.

## Reference screen
- Layout : `PublicShell` (`@/shared/ui/public-shell`) — zones `public-topbar`, `public-main`,
  `public-footer`.
- Gabarit : `DocumentTemplate` + `PageHeader` + `DocumentSection` (`@/shared/ui/page`), tel que
  `pages/template-samples/ui/document-page.tsx`.

## Screens and deltas

### CGU — route `/cgu`
| Zone | Contenu |
|---|---|
| `public-topbar` | inchangé (marque → `/`) |
| `page-header` | `eyebrow` « Mis à jour le <date> » · titre « Conditions générales d'utilisation » |
| `page-notice` | « Texte provisoire : la version définitive arrive avant l'ouverture. » — présent tant que le texte juridique n'est pas fourni ; retiré (prop absente) ensuite |
| `page-body` | `<article>` de `DocumentSection` : un titre `text-title` par article (Objet, Accès au service, Compte, Utilisation, Abonnement, Responsabilité, Modification, Contact), paragraphes et listes à puces |
| `public-footer` | liens CGU et Confidentialité ; « CGU » en `muted-foreground` (page courante, `aria-current`) |

### Politique de confidentialité — route `/confidentialite`
Même structure. Titre « Politique de confidentialité » ; sections : Données collectées
(données minimales : email, nom affiché, fuseau), Finalités, Base légale, Durée de conservation,
Destinataires, Tes droits, Contact. « Confidentialité » est le lien courant du pied de page.

### Pied de page de toutes les pages publiques (AC3)
- `app/router.tsx` : un groupe `PublicShell` avec `links = [{ to: '/cgu', label: 'CGU' },
  { to: '/confidentialite', label: 'Confidentialité' }]` porte `/cgu` et `/confidentialite`.
- `/` (accueil provisoire) est une page publique : il passe sous ce même `PublicShell`.
  Piège : `HomePage` rend son propre `<main>`, imbriqué dans `public-main` → le remplacer par un
  conteneur neutre. Le smoke (`smoke.spec.ts`) cherche le **heading** « habit-tracker » et
  « API : ok » : la marque du shell est un lien, pas un heading, donc pas de doublon ; le `<h1>`
  de `HomePage` reste.
- Les futures pages publiques (connexion, inscription, mot de passe oublié — s02, s03) se rangent
  dans ce groupe et héritent du pied de page.
- Les pages d'exemple `/gabarits/document*` gardent leurs propres liens (dev seulement), hors périmètre.

### Drawer du shell connecté
Les liens d'exemple `#cgu` / `#confidentialite` de `sampleAccountMenu` pointent désormais sur
`/cgu` et `/confidentialite`.

## States
Contenu statique, embarqué dans la slice (`model/`) : pas de chargement, pas d'erreur réseau,
pas d'état vide.
- **Provisoire** : bandeau `page-notice` visible.
- **Définitif** : sans bandeau.
- **Refusé** : sans objet — les pages sont publiques, connecté ou non.
- **Route inconnue** : hors périmètre (pas de 404 dans le design system).

## Copy
Français, tutoiement, y compris dans le texte juridique (cohérence avec l'interface ; à confirmer
par le membre lorsqu'il fournit le texte définitif). Aucun lorem ipsum : le texte provisoire est
un vrai brouillon, marqué comme tel par le bandeau.

## Themes and form factors
Clair et sombre (`prefers-color-scheme`), mobile 412px, colonne `max-w-app` au-delà — hérités
du layout et du gabarit, déjà vérifiés sur `/gabarits/document` par `/ztp-design-system`. Rendu
réel des deux pages : à la fin d'Execute, via Playwright (profil Pixel 7).

## Components used
`PublicShell`, `DocumentTemplate`, `PageHeader`, `DocumentSection`. Aucun token ni composant ajouté ;
aucun `data-slot` ajouté dans `pages/`.

## Design system gaps
Aucun.
