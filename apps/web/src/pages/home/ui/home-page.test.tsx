import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { HomePage } from './home-page';

// Exemple de test de vue : la page rend ce que son loader lui donne.
test("affiche l'état de l'API fourni par le loader", async () => {
  const router = createMemoryRouter([
    { path: '/', Component: HomePage, loader: () => ({ apiStatus: 'ok' }) },
  ]);
  render(<RouterProvider router={router} />);
  expect(await screen.findByText('API : ok')).toBeInTheDocument();
});
