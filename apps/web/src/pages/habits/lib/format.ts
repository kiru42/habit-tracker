const tiles = ['bg-tile-1', 'bg-tile-2', 'bg-tile-3', 'bg-tile-4'] as const;

/** Pastille d'initiale en rotation (docs/design-system.md, tokens `tile-1` … `tile-4`). */
export function tileFor(index: number): (typeof tiles)[number] {
  return tiles[index % tiles.length];
}

const dateFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long' });

export function addedOn(iso: string): string {
  return `Ajoutée le ${dateFormat.format(new Date(iso))}`;
}
