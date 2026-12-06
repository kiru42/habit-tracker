import { Link } from 'react-router';

import { buttonVariants } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';

import type { Habit } from '../api/habits-api';
import { addedOn, tileFor } from '../lib/format';

/** Une habit dans la liste : pastille d'initiale, nom, date d'ajout, « Voir ». */
export function HabitRow({ habit, index }: { habit: Habit; index: number }) {
  return (
    <li className="min-w-0">
      <Card size="sm" className="flex-row items-center gap-3 px-4">
        <span
          aria-hidden="true"
          className={`grid size-11 shrink-0 place-items-center rounded-sm font-heading text-title text-foreground ${tileFor(index)}`}
        >
          {habit.name.charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-body font-extrabold">{habit.name}</span>
          <span className="block text-small font-bold text-muted-foreground">
            {addedOn(habit.createdAt)}
          </span>
        </span>
        <Link
          to={`/habits/${habit.id}`}
          aria-label={`Voir ${habit.name}`}
          className={buttonVariants({ variant: 'secondary' })}
        >
          Voir
        </Link>
      </Card>
    </li>
  );
}
