import type * as React from 'react';
import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router';
import { cn } from 'cn';

import { Alert, AlertDescription } from '@/shared/ui/alert';
import { Button, buttonVariants } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import { Label } from '@/shared/ui/label';
import { Skeleton } from '@/shared/ui/skeleton';

/**
 * Gabarits de page du design system « Bonbon » (docs/design-system.md).
 * Un écran de story part de l'un d'eux : liste, détail ou formulaire.
 * Les états vide / chargement / erreur / rempli sont ceux de docs/design/blocks.html.
 *
 * Zones fixes, repérées par `data-slot` (premier niveau, dans l'ordre) :
 * - liste : `page-header`, `page-body` (l'état vide de `PageList` : `page-empty`) ;
 * - détail et formulaire : `page-back`, `page-header`, `page-body`.
 * Ni fil d'Ariane, ni recherche, ni pagination.
 */

type PageBackLink = { to: string; label: string };

/** Retour vers l'écran parent, au-dessus de l'en-tête (détail, formulaire). */
function PageBack({ to, label }: PageBackLink) {
  return (
    <div data-slot="page-back" className="px-2 pt-2">
      <Link
        to={to}
        className={buttonVariants({ variant: 'ghost', className: 'px-3' })}
      >
        <ChevronLeft aria-hidden="true" />
        {label}
      </Link>
    </div>
  );
}

function PageHeader({
  title,
  eyebrow,
  leading,
  action,
  className,
}: {
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  leading?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      data-slot="page-header"
      className={cn('flex items-center gap-4 px-5 pt-4 pb-2', className)}
    >
      {leading}
      <div className="min-w-0 flex-1">
        {eyebrow && (
          <p className="text-small font-bold text-muted-foreground">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading text-display font-extrabold">{title}</h1>
      </div>
      {action}
    </header>
  );
}

function PageBody({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="page-body"
      className={cn('grid content-start gap-3 px-4 pt-2 pb-6', className)}
      {...props}
    />
  );
}

type ListState =
  | { status: 'loading' }
  | { status: 'error'; message: string; onRetry?: () => void }
  | {
      status: 'empty';
      title: string;
      description?: string;
      action?: React.ReactNode;
    }
  | { status: 'ready'; children: React.ReactNode };

/** Une liste et ses quatre états. `ready` reçoit les éléments `<li>`. */
function PageList(props: ListState) {
  switch (props.status) {
    case 'loading':
      return (
        <ul aria-busy="true" className="grid gap-3">
          {[0, 1, 2].map((i) => (
            <li key={i}>
              <Skeleton className="h-row rounded-lg" />
            </li>
          ))}
        </ul>
      );
    case 'error':
      return (
        <div className="grid gap-3">
          <Alert variant="destructive">
            <AlertDescription className="font-bold text-foreground">
              {props.message}
            </AlertDescription>
          </Alert>
          {props.onRetry && (
            <Button variant="secondary" onClick={props.onRetry}>
              Réessayer
            </Button>
          )}
        </div>
      );
    case 'empty':
      return (
        <Card
          data-slot="page-empty"
          className="items-center px-4 py-6 text-center"
        >
          <p className="font-heading text-title font-extrabold">
            {props.title}
          </p>
          {props.description && (
            <p className="text-muted-foreground">{props.description}</p>
          )}
          {props.action}
        </Card>
      );
    case 'ready':
      return <ul className="grid gap-3">{props.children}</ul>;
  }
}

/** Gabarit liste : en-tête, puis une liste avec ses états. */
function ListTemplate({
  header,
  list,
  footer,
}: {
  header: React.ReactNode;
  list: ListState;
  footer?: React.ReactNode;
}) {
  return (
    <>
      {header}
      <PageBody>
        <PageList {...list} />
        {footer}
      </PageBody>
    </>
  );
}

/** Gabarit détail : retour, en-tête, puis le contenu. */
function DetailTemplate({
  back,
  header,
  children,
}: {
  back: PageBackLink;
  header: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageBack {...back} />
      {header}
      <PageBody>{children}</PageBody>
    </>
  );
}

/** Gabarit formulaire : retour, en-tête, champs empilés, actions en bas, pleine largeur. */
function FormTemplate({
  back,
  header,
  fields,
  actions,
  ...props
}: Omit<React.ComponentProps<'form'>, 'children'> & {
  back: PageBackLink;
  header: React.ReactNode;
  fields: React.ReactNode;
  actions: React.ReactNode;
}) {
  return (
    <>
      <PageBack {...back} />
      {header}
      <form
        data-slot="page-body"
        className="grid content-start gap-4 px-5 pt-2 pb-6"
        {...props}
      >
        {fields}
        <div className="grid gap-2.5 pt-2">{actions}</div>
      </form>
    </>
  );
}

/**
 * Gabarit document (texte long : CGU, confidentialité) : en-tête, bandeau facultatif
 * (`page-notice`, ex. « Texte provisoire »), puis des `DocumentSection`. Pas de retour :
 * on en sort par la marque ou le pied de page du layout public.
 */
function DocumentTemplate({
  header,
  notice,
  children,
}: {
  header: React.ReactNode;
  notice?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      {header}
      {notice && (
        <div data-slot="page-notice" className="px-5 pt-2">
          <p className="rounded-md bg-secondary px-4 py-3 font-bold text-secondary-foreground">
            {notice}
          </p>
        </div>
      )}
      <article
        data-slot="page-body"
        className="grid content-start gap-6 px-5 pt-4 pb-8"
      >
        {children}
      </article>
    </>
  );
}

/** Une section d'un document : titre, puis paragraphes `<p>` ou listes `<ul>`. */
function DocumentSection({
  title,
  children,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-2 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5">
      <h2 className="font-heading text-title font-extrabold">{title}</h2>
      {children}
    </section>
  );
}

/** Un champ : libellé, contrôle, aide ou erreur dessous. */
function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
}: {
  label: React.ReactNode;
  htmlFor: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div data-slot="field" className="grid gap-1.5">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error ? (
        <p className="text-small font-bold text-destructive">{error}</p>
      ) : (
        hint && (
          <p className="text-small font-bold text-muted-foreground">{hint}</p>
        )
      )}
    </div>
  );
}

export {
  PageBack,
  PageHeader,
  PageBody,
  PageList,
  ListTemplate,
  DetailTemplate,
  FormTemplate,
  DocumentTemplate,
  DocumentSection,
  Field,
};
export type { ListState, PageBackLink };
