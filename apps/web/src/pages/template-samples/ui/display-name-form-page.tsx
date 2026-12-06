import { Link } from 'react-router';

import { Button, buttonVariants } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Field, FormTemplate, PageHeader } from '@/shared/ui/page';

import { sampleAccount } from '../model/samples';

/** Exemple du gabarit Formulaire : nom affiché, avec une erreur de champ (sans envoi). */
export function DisplayNameFormSamplePage() {
  return (
    <FormTemplate
      back={{ to: '/gabarits/habits', label: 'Retour' }}
      header={<PageHeader eyebrow="Profil" title="Nom affiché" />}
      onSubmit={(event) => event.preventDefault()}
      fields={
        <Field
          label="Nom affiché"
          htmlFor="display-name"
          error="Ce nom est déjà pris dans ton groupe."
        >
          <Input
            id="display-name"
            name="displayName"
            defaultValue={sampleAccount.name}
            aria-invalid="true"
          />
        </Field>
      }
      actions={
        <>
          <Button type="submit">Enregistrer</Button>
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
