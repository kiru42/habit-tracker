import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { z } from 'zod';
import { toOpenApiSchema } from '../../common/openapi-schema.js';
import { HealthService } from './health.service.js';

export const healthResponseSchema = z.object({
  status: z.literal('ok'),
  database: z.literal('up'),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;

@Controller('health')
export class HealthController {
  constructor(private readonly health: HealthService) {}

  /** Vivacité de l'API et de sa base — utilisé par le smoke test de production. */
  @Get()
  @ApiOkResponse({ schema: toOpenApiSchema(healthResponseSchema) })
  async check(): Promise<HealthResponse> {
    await this.health.pingDatabase();
    return { status: 'ok', database: 'up' };
  }
}
