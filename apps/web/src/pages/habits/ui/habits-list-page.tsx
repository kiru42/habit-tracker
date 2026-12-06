import { Link, useLoaderData, useRevalidator } from 'react-router';

import { buttonVariants } from '@/shared/ui/button';
import { ListTemplate, PageHeader, type ListState } from '@/shared/ui/page';

import type { HabitsListData } from '../api/habits-api';
import { HabitRow } from './habit-row';

/** Liste des habits (gabarit Liste), à la racine de l'app. */
export function HabitsListPage() {
  const data = useLoaderData<HabitsListData>();
  const revalidator = useRevalidator();

  const list: ListState =
    revalidator.state === 'loading'
      ? { status: 'loading' }
      : data.status === 'error'
        ? {
            status: 'error',
            message: 'Impossible de charger tes habits pour le moment.',
            onRetry: () => void revalidator.revalidate(),
          }
        : data.habits.length === 0
          ? {
              status: 'empty',
              title: 'Aucune habit pour l’instant',
              description: 'Commence petit : une habit que tu peux tenir chaque jour.',
              action: (
                <Link to="/habits/nouvelle" className={buttonVariants()}>
                  Créer ma première habit
                </Link>
              ),
            }
          : {
              status: 'ready',
              children: data.habits.map((habit, index) => (
                <HabitRow key={habit.id} habit={habit} index={index} />
              )),
            };

  const showAdd = data.status === 'ready' && data.habits.length > 0;

  return (
    <ListTemplate
      header={
        <PageHeader
          title="Mes habits"
          action={
            showAdd && (
              <Link to="/habits/nouvelle" className={buttonVariants()}>
                Ajouter
              </Link>
            )
          }
        />
      }
      list={list}
    />
  );
}
