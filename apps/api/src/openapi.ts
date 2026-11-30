import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { setupApp } from './app.setup.js';

/**
 * Écrit le contrat OpenAPI dans packages/api-client/openapi.json.
 * Le fichier est versionné : `pnpm contract:check` échoue s'il n'est plus à jour.
 * Aucune base n'est contactée (le pool pg se connecte à la première requête) :
 * une URL factice suffit quand l'environnement n'en fournit pas.
 */
async function generate() {
  process.env.DATABASE_URL ??= 'postgres://contract@localhost:1/contract';
  const app = setupApp(await NestFactory.create(AppModule, { logger: ['error'] }));
  const config = new DocumentBuilder().setTitle('habit-tracker API').setVersion('1.0').build();
  const document = SwaggerModule.createDocument(app, config);
  const target = resolve(import.meta.dirname, '../../../packages/api-client/openapi.json');
  writeFileSync(target, JSON.stringify(document, null, 2) + '\n');
  await app.close();
}
await generate();
