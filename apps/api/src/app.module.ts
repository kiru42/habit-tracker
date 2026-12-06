import { Module } from '@nestjs/common';
import { DbModule } from './db/db.module.js';
import { HabitsModule } from './modules/habits/index.js';
import { HealthModule } from './modules/health/index.js';

@Module({
  imports: [DbModule, HealthModule, HabitsModule],
})
export class AppModule {}
