import { Link, NavLink, Outlet } from 'react-router';

export type PublicLink = { to: string; label: string };

/**
 * Layout des pages hors connexion (docs/design-system.md, « Layout and page templates ») :
 * pages légales, connexion, inscription, landing. Route-layout sans chemin dans `app/router.tsx`.
 *
 * Zones (`data-slot`) : `public-topbar` (marque, lien vers l'accueil), `public-main` (la page),
 * `public-footer` (liens fournis par `app/router.tsx`, le lien de la page courante est atténué).
 * Le shell ne connaît aucune route.
 */
export function PublicShell({ links }: { links: PublicLink[] }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-app flex-col">
      <header data-slot="public-topbar" className="px-5 pt-4">
        <Link
          to="/"
          className="inline-flex h-12 items-center gap-2.5 rounded-md font-heading text-title text-foreground"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-sm bg-primary text-primary-foreground shadow-press"
          >
            h
          </span>
          habit-tracker
        </Link>
      </header>
      <main data-slot="public-main" className="min-w-0 flex-1">
        <Outlet />
      </main>
      {links.length > 0 && (
        <footer
          data-slot="public-footer"
          className="flex justify-center gap-1 border-t-2 border-border px-3 pt-2 pb-tabbar-bottom"
        >
          <nav
            aria-label="Liens utiles"
            className="flex flex-wrap justify-center gap-1"
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                className="inline-flex h-12 items-center rounded-md px-3 text-small font-extrabold text-link aria-[current=page]:text-muted-foreground"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </footer>
      )}
    </div>
  );
}
