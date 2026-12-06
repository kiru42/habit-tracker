import { Link } from 'react-router';

import { buttonVariants } from '@/shared/ui/button';
import { ListTemplate, PageHeader } from '@/shared/ui/page';

import { sampleHabits } from '../model/samples';
import { SampleRow } from './sample-row';

/** Exemple du gabarit Liste : les habits. */
export function HabitsListSamplePage() {
  return (
    <ListTemplate
      header={
        <PageHeader
          title="Mes habits"
          action={
            <Link to="/gabarits/habits/nouvelle" className={buttonVariants()}>
              Ajouter
            </Link>
          }
        />
      }
      list={{
        status: 'ready',
        children: sampleHabits.map((habit) => (
          <SampleRow
            key={habit.id}
            name={habit.name}
            meta={habit.since}
            tile={habit.tile}
            action={
              <Link
                to="/gabarits/habits/detail"
                className={buttonVariants({ variant: 'secondary' })}
              >
                Voir
              </Link>
            }
          />
        )),
      }}
    />
  );
}
