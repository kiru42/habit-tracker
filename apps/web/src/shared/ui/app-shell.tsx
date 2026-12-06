import { useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { cn } from 'cn';

import { Button } from '@/shared/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/shared/ui/sheet';

export type AppTab = { to: string; label: string; icon: ReactNode };
export type AppLink = { to: string; label: string };
export type AppAccount = { name: string; links: AppLink[] };

/**
 * Layout de l'app connectée (docs/design-system.md, « Layout and page templates »).
 * Route-layout sans chemin : il reste monté quand on change d'onglet, seul l'`<Outlet />` change.
 *
 * Zones (`data-slot`) : `app-topbar` (bouton avatar « Menu utilisateur » → drawer `app-drawer`),
 * `app-main` (la page, qui défile), `app-tabs` (onglets fixés en bas, pensés pour le pouce).
 * Onglets et liens du drawer sont fournis par `app/router.tsx` : le shell ne connaît aucune route.
 * Un lien du drawer ferme le drawer.
 */
export function AppShell({
  tabs,
  account,
}: {
  tabs: AppTab[];
  account: AppAccount;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const initial = account.name.trim().charAt(0).toUpperCase();

  return (
    <div className="mx-auto flex min-h-dvh max-w-app flex-col">
      <header
        data-slot="app-topbar"
        className="sticky top-0 z-10 flex justify-end bg-background px-4 pt-3"
      >
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Menu utilisateur"
            className="rounded-full"
            onClick={() => setMenuOpen(true)}
          >
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-full bg-tile-2 font-heading text-title text-foreground"
            >
              {initial}
            </span>
          </Button>
          <SheetContent side="right" data-slot="app-drawer">
            <SheetHeader>
              <SheetTitle>{account.name}</SheetTitle>
              <SheetDescription>Ton compte</SheetDescription>
            </SheetHeader>
            <nav aria-label="Menu utilisateur" className="grid gap-1 px-3">
              {account.links.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-12 items-center rounded-md px-3 font-extrabold text-link hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </header>
      <main data-slot="app-main" className="min-w-0 flex-1">
        <Outlet />
      </main>
      {tabs.length > 0 && (
        <nav
          data-slot="app-tabs"
          aria-label="Navigation principale"
          className="sticky bottom-0 flex justify-around border-t-2 border-border bg-card px-2 pt-2.5 pb-tabbar-bottom"
        >
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={({ isActive }) =>
                cn(
                  'group grid min-w-16 justify-items-center gap-1 rounded-md px-2.5 py-1 text-caption font-extrabold text-muted-foreground',
                  isActive && 'text-link',
                )
              }
            >
              <span className="grid size-tab-icon place-items-center rounded-sm bg-muted text-foreground group-aria-[current=page]:bg-primary group-aria-[current=page]:text-primary-foreground [&_svg]:size-4">
                {tab.icon}
              </span>
              {tab.label}
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}
