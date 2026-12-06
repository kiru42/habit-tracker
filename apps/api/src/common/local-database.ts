const LOCAL_HOSTS = ['localhost', '127.0.0.1'];

/**
 * Garde partagée par la configuration de test et `db:reset` : refuse toute base non locale.
 * Renvoie l'URL analysée ; lève une erreur nommant `variable` (sans les identifiants) si l'URL est absente,
 * invalide ou vise un hôte autre que `localhost` / `127.0.0.1`.
 */
export function assertLocalDatabaseUrl(url: string | undefined, variable = 'DATABASE_URL'): URL {
  let parsed: URL;
  try {
    parsed = new URL(url ?? '');
  } catch {
    throw new Error(`${variable} invalide ou absente : base locale attendue`);
  }
  if (!LOCAL_HOSTS.includes(parsed.hostname)) {
    throw new Error(`${variable} : hôte de base non local refusé : ${parsed.hostname}`);
  }
  return parsed;
}
