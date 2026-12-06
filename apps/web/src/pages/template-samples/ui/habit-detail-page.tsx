import { Link } from 'react-router';

import { buttonVariants } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { DetailTemplate, PageHeader } from '@/shared/ui/page';

import { sampleHabits } from '../model/samples';

/** Exemple du gabarit Détail : une habit. */
export function HabitDetailSamplePage() {
  const habit = sampleHabits[0];

  return (
    <DetailTemplate
      back={{ to: '/gabarits/habits', label: 'Mes habits' }}
      header={
        <PageHeader
          title={habit.name}
          action={
            <Link
              to="/gabarits/habits/nouvelle"
              className={buttonVariants({ variant: 'secondary' })}
            >
              Modifier
            </Link>
          }
        />
      }
    >
      <Card>
        <CardHeader>
          <CardTitle>Suivi</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-1">
          <p>{habit.since}</p>
          <p className="text-small font-bold text-muted-foreground">
            Faite 18 jours sur les 24 derniers.
          </p>
        </CardContent>
      </Card>
    </DetailTemplate>
  );
}
