import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { setupApp } from './app.setup.js';
import { loadEnv } from './config/env.js';

async function bootstrap() {
  const env = loadEnv();
  const app = setupApp(await NestFactory.create(AppModule));
  app.enableShutdownHooks();
  await app.listen(env.PORT);
}
await bootstrap();
