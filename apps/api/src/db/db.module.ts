import { Global, Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import { loadEnv } from '../config/env.js';

/**
 * Connexion applicative (rôle soumis au RLS). Injection : `@InjectDrizzle()`.
 * Le pool privilégié (acteurs système) sera ajouté par la première story qui en a besoin,
 * sous le nom `privileged` (ADR 008).
 */
@Global()
@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () => ({
        drizzle,
        connection: loadEnv().DATABASE_URL,
      }),
    }),
  ],
})
export class DbModule {}
