import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

/** Sonde la base : lève si PostgreSQL ne répond pas. */
@Injectable()
export class HealthService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async pingDatabase(): Promise<void> {
    await this.db.execute(sql`select 1`);
  }
}
