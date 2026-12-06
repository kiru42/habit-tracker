---
paths:
  - "**/apps/web/src/app/**"
  - "**/apps/web/src/pages/**"
  - "**/apps/web/src/shared/ui/**"
---
# Web — design system

Source unique : `docs/design-system.md` (tokens, composants, gabarits, motifs, Do / Don't). Cette
rule n'en recopie aucune valeur : lire la section concernée avant d'écrire un écran. Les chemins
s'étendront à `widgets/`, `features/`, `entities/` quand ces couches apparaîtront.

## Quoi
- Couleurs, rayons, ombres, typographie, espacements de mise en page : uniquement les utilitaires
  des tokens (`bg-primary`, `rounded-md`, `text-title`, `max-w-app`…). Aucune valeur écrite en dur :
  ni hex, ni `rgb()`/`hsl()`/`oklch()`, ni valeur arbitraire `-[…]`, ni `style={{…}}`, ni
  `white`/`black`. (candidate contrôle auto : lint Tailwind / hook git)
- Composants : ceux de `@/shared/ui` (table « Available components »). Jamais d'élément natif
  stylé à la main à leur place (`<button>`, `<input>`, `<select>`, `<textarea>`, `<dialog>`).
  Un lien qui a l'air d'un bouton : `<Link className={buttonVariants(…)}>`. (candidate contrôle
  auto : lint)
- Icônes : `lucide-react` seulement.
- Écart (composant, token, variante ou motif absent, toast compris) : l'agent **s'arrête**, signale
  l'écart dans son rapport et propose l'ajout par `/ztp-design-system`. Il ne le comble jamais dans
  la story, ni par un composant local, ni par une valeur en dur.
- `shared/ui` est la source du design system : il ne change que par `/ztp-design-system`, jamais
  depuis une story. Ses résidus shadcn (valeurs arbitraires, `style` du `ProgressRing`) restent
  tels quels et sont hors des contrôles ci-dessous.

## Comment vérifier
Depuis la racine du dépôt ; chaque commande n'affiche rien quand c'est conforme.

```sh
grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\(|-\[|style=\{\{|(text|bg|border|ring|fill|stroke)-(white|black)\b' --include='*.tsx' --include='*.ts' apps/web/src/app apps/web/src/pages
grep -rnE '<(button|input|select|textarea|dialog)\b' --include='*.tsx' apps/web/src/app apps/web/src/pages
```
