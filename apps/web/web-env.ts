import { z } from 'zod';

// Variables de l'outillage web (vite dev/preview, Playwright), lues dans apps/web/.env.local.
// La SPA elle-même n'en lit aucune : ni le build ni les tests unitaires n'en dépendent.
export const webEnvSchema = z.object({
  WEB_PORT: z.coerce.number().int().min(1).max(65535),
  API_URL: z.url(),
});

export type WebEnv = z.infer<typeof webEnvSchema>;

// Valide les variables chargées par `loadEnv` de Vite ; une variable absente ou invalide
// lève une erreur qui nomme la variable, ce qui fait échouer le démarrage.
export function readWebEnv(raw: Record<string, string | undefined>): WebEnv {
  const result = webEnvSchema.safeParse(raw);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');
    throw new Error(
      `Configuration web invalide (apps/web/.env.local) :\n${details}`,
    );
  }
  return result.data;
}
