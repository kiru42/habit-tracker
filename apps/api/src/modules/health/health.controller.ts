import { Controller, Get } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { ApiOkResponse } from '@nestjs/swagger';
import { sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { z } from 'zod';
import { toOpenApiSchema } from '../../common/openapi-schema.js';

export const healthResponseSchema = z.object({
  status: z.literal('ok'),
  database: z.literal('up'),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;

@Controller('health')
export class HealthController {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Vivacité de l'API et de sa base — utilisé par le smoke test de production. */
  @Get()
  @ApiOkResponse({ schema: toOpenApiSchema(healthResponseSchema) })
  async check(): Promise<HealthResponse> {
    await this.db.execute(sql`select 1`);
    return { status: 'ok', database: 'up' };
  }
}
