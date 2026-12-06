import type { ReactNode } from 'react';

import { Card } from '@/shared/ui/card';

import { tileClass } from '../model/samples';

/** Une ligne de liste d'exemple : pastille d'initiale, nom, méta, une action. */
export function SampleRow({
  name,
  meta,
  tile,
  action,
}: {
  name: string;
  meta: string;
  tile: keyof typeof tileClass;
  action: ReactNode;
}) {
  return (
    <li>
      <Card size="sm" className="flex-row items-center gap-3 px-4">
        <span
          aria-hidden="true"
          className={`grid size-11 shrink-0 place-items-center rounded-sm font-heading text-title text-foreground ${tileClass[tile]}`}
        >
          {name.charAt(0)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-body font-extrabold">{name}</span>
          <span className="block text-small font-bold text-muted-foreground">
            {meta}
          </span>
        </span>
        {action}
      </Card>
    </li>
  );
}
