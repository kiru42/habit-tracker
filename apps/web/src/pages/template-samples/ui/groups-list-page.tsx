import { Link, useSearchParams } from 'react-router';

import { buttonVariants } from '@/shared/ui/button';
import { ListTemplate, PageHeader } from '@/shared/ui/page';

import { sampleGroups } from '../model/samples';
import { SampleRow } from './sample-row';

/** Exemple du gabarit Liste : les groupes. `?etat=vide` montre l'état vide. */
export function GroupsListSamplePage() {
  const [params] = useSearchParams();
  const empty = params.get('etat') === 'vide';

  return (
    <ListTemplate
      header={<PageHeader title="Mes groupes" />}
      list={
        empty
          ? {
              status: 'empty',
              title: 'Pas encore de groupe',
              description: 'Crée un groupe et invite tes amis à te suivre.',
              action: (
                <Link to="/gabarits/groupes" className={buttonVariants()}>
                  Créer un groupe
                </Link>
              ),
            }
          : {
              status: 'ready',
              children: sampleGroups.map((group) => (
                <SampleRow
                  key={group.id}
                  name={group.name}
                  meta={`${group.members.length} membres`}
                  tile={group.tile}
                  action={
                    <Link
                      to="/gabarits/groupes/detail"
                      className={buttonVariants({ variant: 'secondary' })}
                    >
                      Voir
                    </Link>
                  }
                />
              )),
            }
      }
    />
  );
}
