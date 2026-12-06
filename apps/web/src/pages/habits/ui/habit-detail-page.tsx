import { Form, Link, useLoaderData, useNavigation } from 'react-router';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/ui/alert-dialog';
import { Button, buttonVariants } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { DetailTemplate, PageHeader } from '@/shared/ui/page';

import type { HabitData } from '../api/habits-api';
import { addedOn } from '../lib/format';

const back = { to: '/', label: 'Mes habits' };

/** Détail d'une habit (gabarit Détail) : modifier, supprimer après confirmation. */
export function HabitDetailPage() {
  const data = useLoaderData<HabitData>();
  const navigation = useNavigation();

  if (data.status === 'not-found') {
    return (
      <DetailTemplate back={back} header={<PageHeader title="Habit introuvable" />}>
        <p className="text-muted-foreground">
          Elle a peut-être été supprimée. Retourne à ta liste pour en choisir une autre.
        </p>
      </DetailTemplate>
    );
  }

  const { habit } = data;
  const deleting = navigation.state !== 'idle' && navigation.formMethod === 'DELETE';

  return (
    <DetailTemplate
      back={back}
      header={
        <PageHeader
          title={habit.name}
          action={
            <Link
              to={`/habits/${habit.id}/modifier`}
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
          <p>{addedOn(habit.createdAt)}</p>
          <p className="text-small font-bold text-muted-foreground">
            Le suivi jour par jour arrive avec les prochaines stories.
          </p>
        </CardContent>
      </Card>
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="ghost" />}>
          Supprimer l’habit
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer « {habit.name} » ?</AlertDialogTitle>
            <AlertDialogDescription>
              Elle disparaît de ta liste. Tu ne pourras pas la récupérer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="secondary">Garder</AlertDialogCancel>
            <Form method="delete" action={`/habits/${habit.id}/supprimer`}>
              <AlertDialogAction
                type="submit"
                variant="destructive"
                className="w-full"
                disabled={deleting}
              >
                {deleting ? 'Suppression…' : 'Supprimer'}
              </AlertDialogAction>
            </Form>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DetailTemplate>
  );
}
