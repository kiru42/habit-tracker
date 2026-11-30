import createClient from 'openapi-fetch';
import type { paths } from './schema.js';

export type { paths, components } from './schema.js';

/**
 * Client typé, généré depuis le contrat OpenAPI de l'API (ADR 003).
 * Toute route appelée par le front passe par lui : une route absente du contrat ne compile pas.
 */
export function createApiClient(baseUrl = '') {
  return createClient<paths>({ baseUrl, credentials: 'include' });
}

export type ApiClient = ReturnType<typeof createApiClient>;
