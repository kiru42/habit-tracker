import { createBrowserRouter } from 'react-router';
import { HomePage, homeLoader } from '@/pages/home';

// Toutes les routes sont déclarées ici, dans la couche app (ADR 005, mode data).
export const router = createBrowserRouter([
  {
    path: '/',
    Component: HomePage,
    loader: homeLoader,
    HydrateFallback: () => null,
  },
]);
