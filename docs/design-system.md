# Design System — habit-tracker

## Direction
**Bonbon** (direction B, choisie par le membre parmi trois propositions faites avec le skill
`frontend-design`) : pastels pêche et menthe, gros boutons en relief, typographie ronde.
Ambiance « chaleureux et doux » ; références Duolingo (validation qui donne envie de
recommencer, ton complice) et Linear (sobriété de la mise en page). Cible : étudiants, téléphone,
usage quotidien.
Références détaillées (gardé / rejeté) : docs/design/references.md.
Vitrines : docs/design/ — références, régénérées quand ce fichier change ; jamais la source.
Directions écartées : docs/design/directions/ (a « Carnet », c « Jardin »).
Décision et raisons des rejets : docs/decisions/012-direction-visuelle-bonbon.md.

## Tokens
Définis dans : `apps/web/src/app/styles/index.css` (variables CSS, branchées sur Tailwind v4 par
`@theme inline` : `bg-primary`, `text-link`, `bg-tile-2`, `shadow-press`…). Noms alignés sur shadcn/ui.

- Couleurs (clair / sombre) :

| Token | Clair | Sombre | Usage |
|---|---|---|---|
| `background` / `foreground` | `#fff6ef` / `#3a2b2b` | `#221a1c` / `#fbeee8` | fond de page, texte |
| `card` (= `popover`) | `#ffffff` | `#2e2427` | cartes, dialogues, champs, barre d'onglets |
| `primary` / `primary-foreground` | `#ff8a65` / `#4a1d0e` | `#ff9a7a` / `#2a0f06` | action principale (texte foncé, jamais blanc) |
| `primary-edge` | `#e5683f` | `#c9603f` | relief du bouton principal |
| `link` | `#b03f24` | `#ff9a7a` | liens, bouton ghost, onglet actif |
| `secondary` (= `accent`) / `secondary-foreground` | `#ffe3d6` / `#3a2b2b` | `#4a2c25` / `#fbeee8` | bouton secondaire, bandeau d'encouragement |
| `muted` / `muted-foreground` | `#f1e2d6` / `#7a5f59` | `#40333a` / `#c0a8a2` | squelettes, pistes ; méta, aides, placeholder |
| `border` / `input` | `#f1e2d6` / `#ead7c8` | `#40333a` / `#54444b` | bordures 2px ; bord des champs, relief du secondaire |
| `ring` | `#ff8a65` | `#ff9a7a` | focus |
| `success` / `success-foreground` | `#4cc38a` / `#0f3b25` | `#5cd69b` / `#0a2a1a` | « fait » : bouton validé, anneau |
| `success-edge` / `success-soft` | `#2f9f69` / `#dcf5e8` | `#2f9f69` / `#1f3b2f` | relief ; fond d'une carte faite, badge |
| `destructive` / `destructive-soft` | `#b91c1c` / `#fde2df` | `#ff8a80` / `#3d1f1f` | action destructive (texte `background`), erreur ; fond d'alerte |
| `tile-1` … `tile-4` | `#ffe3d6` `#e6e1ff` `#d9f1fb` `#fff0c2` | `#4a2c25` `#352f52` `#213e4a` `#4a3f1d` | pastille d'initiale d'une habit, en rotation |

- Typographie : titres **Baloo 2** 800 (`font-heading`), texte **Nunito** variable (`font-sans`),
  auto-hébergées (Fontsource, aucune requête vers un tiers). Échelle : `text-display` 32px (titre
  d'écran, Baloo) · `text-title` 22px (titre de section/carte, Baloo) · `text-body` 17px Nunito 800
  (nom d'habit) · `text-base` 16px Nunito 500 (texte, champs, boutons en 800) · `text-small` 13px
  Nunito 700 (méta, aides, erreurs) · `text-caption` 12px (libellé d'onglet).
- Espacement / rayons : échelle Tailwind (pas de 4px ; usage 4·8·12·16·20·24·32). Rayons
  `rounded-sm` 10px · `rounded-md` 16px (boutons, champs, alertes) · `rounded-lg` 22px (cartes,
  dialogues) · `rounded-full`. Relief : `--press` 4px, ombre pleine `shadow-press(-success|-secondary)`,
  le bouton s'enfonce à l'appui.
- Mise en page (dans `@theme inline`, jamais de valeur `-[…px]` dans le layout ni les gabarits) :

| Token | Valeur | Utilitaire | Usage |
|---|---|---|---|
| `--container-app` | 30rem (480px) | `max-w-app` | colonne de l'app, centrée au-delà |
| `--text-caption` | 0.75rem (12px) | `text-caption` | libellé d'onglet |
| `--spacing-tab-icon` | 1.625rem (26px) | `size-tab-icon` | pastille d'icône d'onglet |
| `--spacing-row` | 4.625rem (74px) | `h-row` | hauteur d'une rangée de liste (squelette) |
| `--spacing-tabbar-bottom` | `max(1.25rem, env(safe-area-inset-bottom))` | `pb-tabbar-bottom` | marge basse de la barre d'onglets (encoche) |
| `--spacing-drawer` | `min(20rem, 85vw)` | `w-drawer` | largeur du drawer latéral |

## Available components
| Component | Source (installed here / already in the code) | Usage |
|---|---|---|
| `Button` | shadcn (Base UI), `@/shared/ui/button` — adapté | variantes `default` (action principale, relief), `success` (habit faite), `secondary`, `ghost` (action tertiaire), `destructive`, `link` ; tailles `default` 48px, `lg` 56px, `icon` 48px |
| `Card` | shadcn, `@/shared/ui/card` — adapté | conteneur d'une ligne ou d'un bloc ; carte faite : `bg-success-soft border-transparent` |
| `Input` | shadcn (Base UI), `@/shared/ui/input` — adapté | champ 48px ; `aria-invalid` pour l'erreur |
| `Label` | shadcn, `@/shared/ui/label` — adapté | libellé de champ (via `Field`) |
| `Alert` | shadcn, `@/shared/ui/alert` — adapté | erreur de chargement : `variant="destructive"` |
| `Skeleton` | shadcn, `@/shared/ui/skeleton` | état chargement |
| `Badge` | shadcn (Base UI), `@/shared/ui/badge` — adapté | statut court ; `success` pour « Faite » |
| `Sheet` | shadcn (Base UI Dialog), `@/shared/ui/sheet` — adapté | drawer latéral (`side="right"`) : menu utilisateur du shell ; bord 2px, sans relief |
| `AlertDialog` | shadcn (Base UI), `@/shared/ui/alert-dialog` — adapté | confirmation d'une action destructive (`AlertDialogAction variant="destructive"`) |
| `ProgressRing` | créé ici, `@/shared/ui/progress-ring` | progression du jour (`value`/`max`), en tête de l'écran du jour |
| `PageBack`, `PageHeader`, `PageBody`, `PageList`, `Field` | créés ici, `@/shared/ui/page` | retour, en-tête d'écran, corps, liste à 4 états, champ libellé + aide/erreur |
| `DocumentSection` | créé ici, `@/shared/ui/page` | section d'un document : titre `text-title`, puis `<p>` ou `<ul>` (puces), interligne aéré |
| `PublicShell` | créé ici, `@/shared/ui/public-shell` | layout des pages hors connexion (voir « Layout and page templates ») |

Ajouter un composant shadcn : `pnpm dlx shadcn@latest add <nom>` dans `apps/web` (alias FSD
déjà réglés dans `components.json`), puis l'adapter aux tokens comme ceux ci-dessus. Icônes :
`lucide-react`.

## Layout and page templates
Référence : docs/design/app.html. Chaque zone porte un `data-slot` fixe ; un écran n'en ajoute pas.

**Layout** — `@/shared/ui/app-shell` (`AppShell`), route-layout **sans chemin** dans
`app/router.tsx` : il reste monté quand on change d'onglet, seul l'`<Outlet />` change.
Colonne `max-w-app`, centrée au-delà.

| Zone (`data-slot`) | Contenu |
|---|---|
| `app-topbar` | en haut, collée : bouton avatar (initiale sur `tile-2`, `aria-label="Menu utilisateur"`) |
| `app-drawer` | `Sheet` à droite ouvert par l'avatar : nom affiché, puis liens Profil, CGU, Confidentialité, Déconnexion. Un lien ferme le drawer |
| `app-main` | la page, qui défile |
| `app-tabs` | onglets fixés en bas (pouce) : Aujourd'hui, Habits, Groupe ; actif = pastille `primary`, libellé `link` |

Onglets (`{ to, label, icon }`) et compte (`{ name, links }`) sont passés par `app/router.tsx` : le
shell ne connaît aucune route. Les écrans hors connexion (connexion, inscription, pages légales)
n'utilisent pas `AppShell` : ils sont sous `PublicShell`.

**Layout public** — `@/shared/ui/public-shell` (`PublicShell`), route-layout **sans chemin** pour
toutes les pages hors connexion (pages légales, connexion, inscription, mot de passe oublié,
landing). Même colonne `max-w-app`.

| Zone (`data-slot`) | Contenu |
|---|---|
| `public-topbar` | marque : pastille « h » `primary` en relief + « habit-tracker » (`font-heading`, `text-title`), lien vers `/` |
| `public-main` | la page, qui défile |
| `public-footer` | bordure haute 2px, liens centrés (`text-small`, `link`, cible 48px) ; la page courante est en `muted-foreground` |

Les liens du pied de page (`{ to, label }` : CGU, Confidentialité) sont passés par
`app/router.tsx` : le shell ne connaît aucune route.

**Gabarits** — `@/shared/ui/page`. Zones de premier niveau, dans l'ordre ; ni fil d'Ariane, ni
recherche, ni pagination.

| Gabarit | Zones | Notes |
|---|---|---|
| `ListTemplate` | `page-header`, `page-body` | `page-body` contient `PageList` (4 états) ; l'état vide est `page-empty` |
| `DetailTemplate` | `page-back`, `page-header`, `page-body` | `back={{ to, label }}` obligatoire |
| `FormTemplate` | `page-back`, `page-header`, `page-body` | `page-body` est le `<form>` : champs `Field`, actions pleine largeur |
| `DocumentTemplate` | `page-header`, `page-notice` (facultatif), `page-body` | texte long (CGU, confidentialité). Pas de retour. `page-header` : date de mise à jour en `eyebrow` ; `page-notice` : bandeau `secondary` (ex. « Texte provisoire ») ; `page-body` est un `<article>` de `DocumentSection` |

`page-header` = `PageHeader` (titre, `eyebrow` et `action` facultatifs).

**Pages d'exemple** — slice `pages/template-samples`, données statiques, routées **en développement
seulement** (`import.meta.env.DEV`) sous `AppShell`, sauf le document, sous `PublicShell` :

| Gabarit | Routes |
|---|---|
| Liste | `/gabarits/habits` · `/gabarits/groupes` (`?etat=vide` : état vide) |
| Détail | `/gabarits/habits/detail` · `/gabarits/groupes/detail` |
| Formulaire | `/gabarits/habits/nouvelle` · `/gabarits/profil/nom` (avec erreur de champ) |
| Document | `/gabarits/document` · `/gabarits/document/autre` (les deux liens du pied de page) |

A story's screen starts from one of these; a screen that fits none is a design system gap.

## Themes and form factors
- Clair et sombre, choisis par le réglage du téléphone (`prefers-color-scheme`) ; aucune bascule
  dans l'app. Variante Tailwind `dark:` = cette media query.
- Mobile d'abord : vérifié en 412px (profil Pixel 7 de `UI check`). Au-delà, la colonne reste
  centrée à 480px max.

## UI patterns
- Formulaires : `FormTemplate` + `Field` ; un champ par ligne, pleine largeur ; l'erreur remplace
  l'aide sous le champ, en `text-destructive` ; bouton de validation pleine largeur, désactivé
  pendant l'envoi avec un libellé « …ion… » (« Création… »).
- États (vide / chargement / erreur / rempli) : ceux de `PageList` — vide = carte centrée (titre,
  une phrase, une action) ; chargement = 3 squelettes ; erreur = `Alert` destructive + « Réessayer »
  en secondaire ; rempli = liste de cartes espacées de 12px.
- Feedback : immédiat et en place — la carte passe en `success-soft` et le bouton en `success` ✓ ;
  « annuler » en lien sous le nom le jour même. Encouragement dans un bandeau `secondary`, ton
  complice et tutoiement. Pas de toast installé : un besoin de toast est un manque à signaler.

## Do / Don't
- ✅ Tutoyer, phrases courtes et encourageantes (« Encore deux et ta journée est complète »).
- ✅ Une seule action principale (relief `primary`) par écran ou par carte.
- ✅ Texte foncé sur `primary` et `success` : les paires mesurées le supposent.
- ✅ Cibles tactiles de 48px minimum.
- ❌ Texte blanc sur pêche ou menthe (2,3:1).
- ❌ Couleur ou rayon écrit en dur : toujours un token (`bg-tile-3`, pas `bg-[#d9f1fb]`).
- ❌ Emoji ou icône par habit : une habit n'a qu'un nom, la pastille montre son initiale.
- ❌ Relief sur les boutons destructifs.

## Contrastes (mesurés une fois, ici)
Mesurés sur le rendu réel (SPA + feuille de styles, Chromium, 412px), clair et sombre, sur
chaque paire texte/surface des composants et gabarits, puis par calcul sur les paires de tokens
absentes de l'aperçu (tuiles 2 à 4, `success-foreground`, liens sur `secondary`/`muted`). Seuil
4,5:1, 3:1 pour le grand texte. Paire la plus juste : `link` sur `muted` en clair, 4,63:1.
Correction faite : `link` clair `#c2492a` → `#b03f24` (4,02:1 sur `secondary`).
Layout public et gabarit document (ajout du 6 décembre 2026) : mesurés sur `/gabarits/document`,
même méthode, clair et sombre ; aucun nouveau token. Plus juste : `muted-foreground` sur
`background` (eyebrow, lien courant du pied de page) en clair, 5,45:1 ; `link` sur `background`
5,49:1 ; pastille de marque (`primary-foreground` sur `primary`) 6,16:1.
