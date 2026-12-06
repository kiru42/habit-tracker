import { render, screen, within } from '@testing-library/react';
import {
  createMemoryRouter,
  RouterProvider,
  type RouteObject,
} from 'react-router';
import { routes } from './router';

// Monte la vraie table `routes` de `app/router.tsx` dans un routeur mémoire. Seul le loader
// de `/` est remplacé (il appellerait l'API) ; le reste de la table est intact.
// Aucune session n'est fournie : les pages sont lues comme un visiteur non connecté.
function withStubbedHomeLoader(list: RouteObject[]): RouteObject[] {
  return list.map((route) => {
    if (route.path === '/') {
      return { ...route, loader: () => ({ apiStatus: 'ok' as const }) };
    }
    if (route.children) {
      return { ...route, children: withStubbedHomeLoader(route.children) };
    }
    return route;
  });
}

function renderAt(path: string) {
  const router = createMemoryRouter(withStubbedHomeLoader(routes), {
    initialEntries: [path],
  });
  return render(<RouterProvider router={router} />);
}

describe('pages publiques et pages légales', () => {
  it('AC1 — /cgu affiche les CGU sans session', async () => {
    renderAt('/cgu');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Conditions générales d['’]utilisation/,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(
      0,
    );
  });

  it('AC2 — /confidentialite affiche la politique de confidentialité sans session', async () => {
    renderAt('/confidentialite');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Politique de confidentialité',
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(
      0,
    );
  });

  it('AC3 — le pied de page de /cgu et /confidentialite lie les deux pages', async () => {
    // Démo demo/crud-design : / est la liste des habits, sous AppShell (sans pied de page).
    for (const path of ['/cgu', '/confidentialite']) {
      const { unmount } = renderAt(path);

      const footerNav = await screen.findByRole('navigation', {
        name: 'Liens utiles',
      });
      expect(
        within(footerNav).getByRole('link', { name: 'CGU' }),
        `lien CGU sur ${path}`,
      ).toHaveAttribute('href', '/cgu');
      expect(
        within(footerNav).getByRole('link', { name: 'Confidentialité' }),
        `lien Confidentialité sur ${path}`,
      ).toHaveAttribute('href', '/confidentialite');

      unmount();
    }
  });
});
