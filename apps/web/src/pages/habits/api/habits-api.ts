import { redirect, type ActionFunctionArgs, type LoaderFunctionArgs } from 'react-router';
import { api } from '@/shared/api';

export type Habit = { id: string; name: string; createdAt: string };

export type HabitsListData =
  | { status: 'ready'; habits: Habit[] }
  | { status: 'error' };

export type HabitData = { status: 'ready'; habit: Habit } | { status: 'not-found' };

export type HabitFormError = { error: string } | undefined;

const nameError = 'Donne un nom à ton habit, 60 caractères au plus.';

/** Liste : une API injoignable est un état de la page (erreur + « Réessayer »). */
export async function habitsListLoader(): Promise<HabitsListData> {
  try {
    const { data } = await api.GET('/api/habits');
    return data ? { status: 'ready', habits: data } : { status: 'error' };
  } catch {
    return { status: 'error' };
  }
}

export async function habitLoader({ params }: LoaderFunctionArgs): Promise<HabitData> {
  const { data, response } = await api.GET('/api/habits/{id}', {
    params: { path: { id: params.id ?? '' } },
  });
  if (data) return { status: 'ready', habit: data };
  if (response.status === 404 || response.status === 400) return { status: 'not-found' };
  throw new Error(`Habit illisible (${response.status})`);
}

function nameFrom(formData: FormData): string {
  return String(formData.get('name') ?? '');
}

export async function createHabitAction({ request }: ActionFunctionArgs) {
  const name = nameFrom(await request.formData());
  const { data } = await api.POST('/api/habits', { body: { name } });
  if (!data) return { error: nameError } satisfies HabitFormError;
  return redirect('/');
}

export async function updateHabitAction({ request, params }: ActionFunctionArgs) {
  const id = params.id ?? '';
  const name = nameFrom(await request.formData());
  const { data } = await api.PATCH('/api/habits/{id}', {
    params: { path: { id } },
    body: { name },
  });
  if (!data) return { error: nameError } satisfies HabitFormError;
  return redirect(`/habits/${id}`);
}

export async function deleteHabitAction({ params }: ActionFunctionArgs) {
  const { response } = await api.DELETE('/api/habits/{id}', {
    params: { path: { id: params.id ?? '' } },
  });
  if (!response.ok && response.status !== 404) {
    throw new Error(`Suppression impossible (${response.status})`);
  }
  return redirect('/');
}
