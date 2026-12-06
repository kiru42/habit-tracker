// Données d'exemple statiques des gabarits (docs/design-system.md). Aucun appel réseau.

export type SampleHabit = {
  id: string;
  name: string;
  since: string;
  tile: 1 | 2 | 3 | 4;
};

export type SampleGroup = {
  id: string;
  name: string;
  members: string[];
  tile: 1 | 2 | 3 | 4;
};

export const sampleAccount = { name: 'Léa Martin' };

export const sampleHabits: SampleHabit[] = [
  {
    id: 'lire',
    name: 'Lire 20 minutes',
    since: 'Depuis le 12 novembre',
    tile: 1,
  },
  {
    id: 'reviser',
    name: 'Réviser 30 min sans téléphone',
    since: 'Depuis le 18 novembre',
    tile: 2,
  },
  {
    id: 'eau',
    name: "Boire 1,5 L d'eau",
    since: 'Depuis le 2 décembre',
    tile: 3,
  },
  {
    id: 'bureau',
    name: 'Ranger mon bureau',
    since: 'Depuis le 4 décembre',
    tile: 4,
  },
];

export const sampleGroups: SampleGroup[] = [
  {
    id: 'coloc',
    name: 'La coloc du 3e',
    members: ['Léa Martin', 'Hugo Bernard', 'Inès Petit'],
    tile: 3,
  },
  {
    id: 'l3-info',
    name: 'L3 info — révisions',
    members: ['Léa Martin', 'Sami Diallo'],
    tile: 2,
  },
];

export const tileClass = {
  1: 'bg-tile-1',
  2: 'bg-tile-2',
  3: 'bg-tile-3',
  4: 'bg-tile-4',
} as const;
