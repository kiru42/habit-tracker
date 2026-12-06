import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiNoContentResponse, ApiOkResponse } from '@nestjs/swagger';
import { toOpenApiSchema } from '../../common/openapi-schema.js';
import {
  type Habit,
  type HabitInput,
  habitIdSchema,
  habitInputSchema,
  habitListSchema,
  habitSchema,
} from './habits.schemas.js';
import { HabitsService } from './habits.service.js';

@Controller('habits')
export class HabitsController {
  constructor(private readonly habits: HabitsService) {}

  @Get()
  @ApiOkResponse({ schema: toOpenApiSchema(habitListSchema) })
  list(): Promise<Habit[]> {
    return this.habits.list();
  }

  @Get(':id')
  @ApiOkResponse({ schema: toOpenApiSchema(habitSchema) })
  get(@Param('id', { schema: habitIdSchema }) id: string): Promise<Habit> {
    return this.habits.get(id);
  }

  @Post()
  @ApiCreatedResponse({ schema: toOpenApiSchema(habitSchema) })
  create(@Body({ schema: habitInputSchema }) input: HabitInput): Promise<Habit> {
    return this.habits.create(input);
  }

  @Patch(':id')
  @ApiOkResponse({ schema: toOpenApiSchema(habitSchema) })
  update(
    @Param('id', { schema: habitIdSchema }) id: string,
    @Body({ schema: habitInputSchema }) input: HabitInput,
  ): Promise<Habit> {
    return this.habits.update(id, input);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  remove(@Param('id', { schema: habitIdSchema }) id: string): Promise<void> {
    return this.habits.remove(id);
  }
}
