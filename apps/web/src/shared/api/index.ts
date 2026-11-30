import { createApiClient } from '@habit-tracker/api-client';

/**
 * Client de l'API, même origine : `/api/*` est servi par le proxy (Vite en dev,
 * reverse proxy Dokploy en production). Jamais de `fetch` écrit à la main vers l'API.
 */
export const api = createApiClient();
