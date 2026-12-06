# Research — Story s01-legal-pages

## The five structuring facts
1. **Aucun layout public n'existe** : le seul layout est `AppShell` (`apps/web/src/shared/ui/app-shell.tsx:27`), réservé aux écrans connectés ; la rule `layout-gabarits` exclut explicitement les pages légales d'`AppShell` (`.claude/rules/layout-gabarits.md:13`). Le « pied de page de toutes les pages publiques » (AC3) n'a donc ni bloc ni zone `data-slot` → **écart du design system**.
2. **Aucun gabarit ne porte une page de texte long** : `ListTemplate`, `DetailTemplate` (retour obligatoire), `FormTemplate` (`apps/web/src/shared/ui/page.tsx:139-201`) ; pas de style de titre de section ni de paragraphe de document. Une page légale ouverte sans lien de retour ne rentre dans aucun → **écart**, à proposer par `/ztp-design-system` (`.claude/rules/design-system.md:25`, `docs/design-system.md` « A story's screen starts from one of these »).
3. `shared/ui` ne change **que** par `/ztp-design-system`, jamais depuis une story (`.claude/rules/design-system.md:28`). La story ne peut donc pas créer le layout public ni le pied de page elle-même.
4. Le test d'AC3 est déjà fixé par la stratégie : test composant `*.test.tsx`, liens CGU et confidentialité dans le pied de page public (`.claude/rules/tests/web-component.md:12`). Un texte simplement visible n'est pas une assertion E2E (`.claude/rules/web-e2e.md:8`).
5. Routage : toutes les routes dans `apps/web/src/app/router.tsx:51` (mode data) ; aucune authentification n'existe encore (pas de module `auth`, seul `health` côté API) : « accessible sans être connecté » = route publique hors de tout futur garde, pas encore testable par contraste.

## Target story
s01-legal-pages — Pages CGU et politique de confidentialité (complexité 1, aucune dépendance).
- AC1 — La page CGU est accessible sans être connecté et affiche son contenu.
- AC2 — La page politique de confidentialité est accessible sans être connecté et affiche son contenu.
- AC3 — Les deux pages sont liées depuis le pied de page de toutes les pages publiques.
Notes : contenu statique en français, texte fourni par le membre ou provisoire clairement marqué, mobile-first.

## Current state of the code
- `apps/web/src/app/router.tsx` : `/` → `HomePage` (provisoire, sans gabarit ni shell, exception nommée) ; routes `/gabarits/*` sous `AppShell` en développement seulement. Le compte d'exemple pointe CGU et Confidentialité sur `#cgu` / `#confidentialite` (lignes 27-28).
- `apps/web/src/pages/home/` : page provisoire de la fondation, appelle `/api/health` ; ancre du smoke E2E (`apps/web/e2e/smoke.spec.ts`).
- `apps/web/src/shared/ui/page.tsx` : gabarits et `PageHeader`/`PageBody`.
- `docs/design/app.html:53` : la maquette de référence dessine l'écran de connexion (s02), sans pied de page public ni page légale.

## Anchor points
- Nouvelle slice `apps/web/src/pages/legal/` (ou deux slices) : `ui/terms-page.tsx`, `ui/privacy-page.tsx`, contenu en `model/`.
- `apps/web/src/app/router.tsx` : routes publiques (ex. `/cgu`, `/confidentialite`) sous le futur layout public ; liens CGU/Confidentialité du drawer d'exemple à rebrancher.
- `@/shared/ui/<layout public>` : à créer par `/ztp-design-system`, avec sa zone de pied de page.

## Verified APIs / functions
- `PageHeader({ title, eyebrow?, leading?, action?, className? })` — `page.tsx:40`.
- `PageBody(props: ComponentProps<'div'>)` — `page.tsx:72`.
- `DetailTemplate({ back, header, children })`, `back` obligatoire — `page.tsx:160`.
- `AppShell({ tabs, account })`, `AppLink = { to, label }` — `app-shell.tsx:15-33`.
- `buttonVariants({ variant: 'link' | 'ghost' … })` pour un lien — `button.tsx`.

## Traps & constraints
- Smoke E2E sur `/` (`smoke.spec.ts:8`) : ne pas casser l'en-tête `habit-tracker` ni « API : ok » si `/` reçoit le pied de page.
- « Toutes les pages publiques » aujourd'hui : CGU, confidentialité, et `/` provisoire ; demain connexion, inscription, mot de passe oublié (s02, s03) — le layout public les portera.
- Contrôles de la rule design-system : aucune valeur en dur, aucun `data-slot` ajouté dans `pages/`.
- Tutoiement dans les textes de l'interface ; le texte juridique lui-même aussi, par cohérence (à confirmer).

## Open questions
1. Écart design system : un layout public (`PublicShell` ? colonne `max-w-app`, pied de page `public-footer`) et un gabarit « document » (titre, sections, paragraphes, sans retour obligatoire) — à ajouter par `/ztp-design-system` avant le design de la story.
2. Texte juridique : fourni par le membre, ou provisoire marqué ?
3. Chemins des routes (`/cgu`, `/confidentialite` proposés).
4. `/` provisoire porte-t-il le pied de page public ?

## Real complexity
1, comme noté : deux pages statiques et un test composant, **une fois l'écart comblé**. Le layout public et le gabarit document sont un travail du design system, hors story.
