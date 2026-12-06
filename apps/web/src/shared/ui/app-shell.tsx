import type { ReactNode } from 'react';
import { NavLink, Outlet } from 'react-router';
import { cn } from 'cn';

export type AppTab = { to: string; label: string; icon: ReactNode };

/**
 * Layout de l'app connectée (docs/design-system.md) : zone principale qui défile,
 * barre d'onglets fixée en bas, pensée pour le pouce. Les onglets sont fournis par
 * `app/router.tsx` à mesure que leurs routes existent.
 */
export function AppShell({ tabs }: { tabs: AppTab[] }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[480px] flex-col">
      <div className="flex-1">
        <Outlet />
      </div>
      {tabs.length > 0 && (
        <nav
          aria-label="Navigation principale"
          className="sticky bottom-0 flex justify-around border-t-2 border-border bg-card px-2 pt-2.5 pb-[max(20px,env(safe-area-inset-bottom))]"
        >
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={({ isActive }) =>
                cn(
                  'group grid min-w-16 justify-items-center gap-1 rounded-md px-2.5 py-1 text-[12px] font-extrabold text-muted-foreground',
                  isActive && 'text-link',
                )
              }
            >
              <span className="grid size-[26px] place-items-center rounded-sm bg-muted text-foreground group-aria-[current=page]:bg-primary group-aria-[current=page]:text-primary-foreground [&_svg]:size-4">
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
