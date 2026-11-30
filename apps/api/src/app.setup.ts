import { type INestApplication, StandardSchemaValidationPipe } from '@nestjs/common';

/** Configuration commune au serveur, aux tests et à la génération du contrat. */
export function setupApp(app: INestApplication): INestApplication {
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  return app;
}
