import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../app.module.js';
import { setupApp } from '../../app.setup.js';

async function startApp(): Promise<INestApplication> {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
  const app = setupApp(moduleRef.createNestApplication());
  await app.init();
  return app;
}

// Exemple de test à l'interface : vraie application, vraie base de la sandbox.
describe('GET /api/health', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await startApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('répond ok quand la base répond', async () => {
    const response = await request(app.getHttpServer()).get('/api/health').expect(200);
    expect(response.body).toEqual({ status: 'ok', database: 'up' });
  });
});

// La sonde doit vraiment joindre la base : une base locale injoignable (port fermé) fait
// répondre 500 (Nest sans filtre d'exception : l'erreur non-HTTP de Drizzle devient 500).
// Un 404 (route ou préfixe cassé) rend ce test rouge. Sans mock : la même application,
// montée sur une URL qui ne mène à rien.
describe('GET /api/health, base injoignable', () => {
  const originalUrl = process.env.DATABASE_URL;
  let app: INestApplication;

  beforeAll(async () => {
    const unreachable = new URL(originalUrl ?? 'postgres://user:pass@127.0.0.1/db');
    unreachable.hostname = '127.0.0.1';
    unreachable.port = '1';
    process.env.DATABASE_URL = unreachable.toString();
    app = await startApp();
  });

  afterAll(async () => {
    await app?.close();
    if (originalUrl === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = originalUrl;
  });

  it('répond 500 quand la base ne répond pas', async () => {
    const response = await request(app.getHttpServer()).get('/api/health');
    expect(response.status).toBe(500);
  });
});
