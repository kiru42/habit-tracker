import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { DetailTemplate, PageHeader } from '@/shared/ui/page';

import { sampleGroups } from '../model/samples';

/** Exemple du gabarit Détail : un groupe. */
export function GroupDetailSamplePage() {
  const group = sampleGroups[0];

  return (
    <DetailTemplate
      back={{ to: '/gabarits/groupes', label: 'Mes groupes' }}
      header={
        <PageHeader eyebrow={`${group.members.length} membres`} title={group.name} />
      }
    >
      <Card>
        <CardHeader>
          <CardTitle>Membres</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-2">
            {group.members.map((member) => (
              <li key={member} className="font-bold">
                {member}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </DetailTemplate>
  );
}
