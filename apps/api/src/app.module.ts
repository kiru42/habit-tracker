import { Module } from '@nestjs/common';
import { DbModule } from './db/db.module.js';
import { HealthModule } from './modules/health/index.js';

@Module({
  imports: [DbModule, HealthModule],
})
export class AppModule {}
