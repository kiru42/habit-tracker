import { Link } from 'react-router';

import { Button, buttonVariants } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Field, FormTemplate, PageHeader } from '@/shared/ui/page';

/** Exemple du gabarit Formulaire : nouvelle habit (sans envoi). */
export function HabitFormSamplePage() {
  return (
    <FormTemplate
      back={{ to: '/gabarits/habits', label: 'Mes habits' }}
      header={<PageHeader title="Nouvelle habit" />}
      onSubmit={(event) => event.preventDefault()}
      fields={
        <Field
          label="Nom"
          htmlFor="habit-name"
          hint="Court et concret : « Lire 20 minutes »."
        >
          <Input id="habit-name" name="name" autoComplete="off" />
        </Field>
      }
      actions={
        <>
          <Button type="submit">Créer l'habit</Button>
          <Link
            to="/gabarits/habits"
            className={buttonVariants({ variant: 'ghost' })}
          >
            Annuler
          </Link>
        </>
      }
    />
  );
}
