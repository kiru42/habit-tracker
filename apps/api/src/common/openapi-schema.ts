import type { ApiResponseSchemaHost } from '@nestjs/swagger';
import { z } from 'zod';

/**
 * Schéma Zod → schéma OpenAPI 3.0, pour décrire une réponse :
 * `@ApiOkResponse({ schema: toOpenApiSchema(monSchema) })`.
 * Les corps et paramètres d'entrée n'en ont pas besoin : `@Body({ schema })` suffit.
 */
export function toOpenApiSchema(schema: z.ZodType): ApiResponseSchemaHost['schema'] {
  const { $schema: _ignored, ...json } = z.toJSONSchema(schema, { target: 'openapi-3.0' });
  return json as ApiResponseSchemaHost['schema'];
}
