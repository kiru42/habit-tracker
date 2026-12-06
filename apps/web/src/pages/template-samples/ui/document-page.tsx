import {
  DocumentSection,
  DocumentTemplate,
  PageHeader,
} from '@/shared/ui/page';

/** Exemple du gabarit Document, sous le layout public. Les textes nomment les zones. */
export function DocumentSamplePage() {
  return (
    <DocumentTemplate
      header={
        <PageHeader eyebrow="Date de mise à jour" title="Titre du document" />
      }
      notice="Bandeau facultatif (ex. texte provisoire)"
    >
      <DocumentSection title="Titre de section">
        <p>Paragraphe de la section.</p>
      </DocumentSection>
      <DocumentSection title="Section avec une liste">
        <p>Paragraphe d'introduction de la liste.</p>
        <ul>
          <li>Premier élément de la liste.</li>
          <li>Deuxième élément de la liste.</li>
        </ul>
      </DocumentSection>
    </DocumentTemplate>
  );
}
