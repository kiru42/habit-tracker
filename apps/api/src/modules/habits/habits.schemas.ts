import { z } from 'zod';

export const habitSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
});
export type Habit = z.infer<typeof habitSchema>;

export const habitListSchema = z.array(habitSchema);

export const habitInputSchema = z.object({
  name: z.string().trim().min(1).max(60),
});
export type HabitInput = z.infer<typeof habitInputSchema>;

export const habitIdSchema = z.uuid();
