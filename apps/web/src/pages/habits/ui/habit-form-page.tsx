import {
  Link,
  useActionData,
  useLoaderData,
  useNavigation,
  useSubmit,
} from 'react-router';

import { Button, buttonVariants } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Field, FormTemplate, PageHeader } from '@/shared/ui/page';

import type { HabitData, HabitFormError } from '../api/habits-api';

/**
 * Formulaire d'une habit (gabarit Formulaire). Sans loader : création ; avec le loader
 * de l'habit : modification.
 */
export function HabitFormPage() {
  const loaded = useLoaderData<HabitData | undefined>();
  const result = useActionData<HabitFormError>();
  const navigation = useNavigation();
  const submitting = navigation.state === 'submitting';
  const submit = useSubmit();

  const habit = loaded?.status === 'ready' ? loaded.habit : undefined;
  const editing = habit !== undefined;
  const back = editing
    ? { to: `/habits/${habit.id}`, label: habit.name }
    : { to: '/', label: 'Mes habits' };

  return (
    <FormTemplate
        method="post"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(event.currentTarget);
        }}
        back={back}
        header={<PageHeader title={editing ? 'Modifier l’habit' : 'Nouvelle habit'} />}
        fields={
          <Field
            label="Nom"
            htmlFor="habit-name"
            hint="Court et concret : « Lire 20 minutes »."
            error={result?.error}
          >
            <Input
              id="habit-name"
              name="name"
              autoComplete="off"
              required
              maxLength={60}
              defaultValue={habit?.name}
              aria-invalid={result?.error ? true : undefined}
            />
          </Field>
        }
        actions={
          <>
            <Button type="submit" disabled={submitting}>
              {editing
                ? submitting
                  ? 'Enregistrement…'
                  : 'Enregistrer'
                : submitting
                  ? 'Création…'
                  : 'Créer l’habit'}
            </Button>
            <Link to={back.to} className={buttonVariants({ variant: 'ghost' })}>
              Annuler
            </Link>
          </>
        }
      />
  );
}
