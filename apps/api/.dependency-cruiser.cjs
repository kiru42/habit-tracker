/** Frontières de l'API, vérifiées dans `pnpm lint` (ADR 002). */
module.exports = {
  forbidden: [
    {
      name: 'no-cross-module-internals',
      severity: 'error',
      comment:
        "Un module n'importe d'un autre module que son interface publique src/modules/<module>/index.ts.",
      from: { path: '^src/modules/([^/]+)/' },
      to: {
        path: '^src/modules/([^/]+)/',
        pathNot: ['^src/modules/$1/', '^src/modules/[^/]+/index\\.ts$'],
      },
    },
    {
      name: 'modules-only-through-index',
      severity: 'error',
      comment: 'Hors des modules (app.module, db, config…), un module ne s’importe que par son index.ts.',
      from: { pathNot: '^src/modules/' },
      to: { path: '^src/modules/[^/]+/', pathNot: '^src/modules/[^/]+/index\\.ts$' },
    },
    {
      name: 'no-db-from-controller',
      severity: 'error',
      comment:
        "Un contrôleur (adapter HTTP) passe par le service de son module : ni src/db/, ni schema.ts d'un module, ni drizzle-orm.",
      from: { path: '\\.controller\\.ts$' },
      to: {
        path: [
          '^src/db/',
          '^src/modules/[^/]+/schema\\.ts$',
          '(^|/)node_modules/.*drizzle-orm/',
        ],
      },
    },
    {
      name: 'no-circular',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '\\.spec\\.ts$' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
  },
};
