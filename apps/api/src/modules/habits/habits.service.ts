import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import type { Habit, HabitInput } from './habits.schemas.js';
import { habits } from './schema.js';

type Row = typeof habits.$inferSelect;

function toHabit(row: Row): Habit {
  return { id: row.id, name: row.name, createdAt: row.createdAt.toISOString() };
}

/** CRUD de démonstration. Habit absente → NotFoundException. */
@Injectable()
export class HabitsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async list(): Promise<Habit[]> {
    const rows = await this.db.select().from(habits).orderBy(desc(habits.createdAt));
    return rows.map(toHabit);
  }

  async get(id: string): Promise<Habit> {
    const [row] = await this.db.select().from(habits).where(eq(habits.id, id));
    if (!row) throw new NotFoundException('Habit introuvable');
    return toHabit(row);
  }

  async create(input: HabitInput): Promise<Habit> {
    const [row] = await this.db.insert(habits).values({ name: input.name }).returning();
    return toHabit(row);
  }

  async update(id: string, input: HabitInput): Promise<Habit> {
    const [row] = await this.db
      .update(habits)
      .set({ name: input.name })
      .where(eq(habits.id, id))
      .returning();
    if (!row) throw new NotFoundException('Habit introuvable');
    return toHabit(row);
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.db.delete(habits).where(eq(habits.id, id)).returning({ id: habits.id });
    if (deleted.length === 0) throw new NotFoundException('Habit introuvable');
  }
}
