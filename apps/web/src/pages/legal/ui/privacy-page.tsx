import {
  DocumentSection,
  DocumentTemplate,
  PageHeader,
} from '@/shared/ui/page';
import { legalUpdatedAt, provisionalNotice } from '../model/legal-meta';

/** Politique de confidentialité — page publique, texte provisoire. */
export function PrivacyPage() {
  return (
    <DocumentTemplate
      header={
        <PageHeader
          eyebrow={legalUpdatedAt}
          title="Politique de confidentialité"
        />
      }
      notice={provisionalNotice}
    >
      <DocumentSection title="Données collectées">
        <p>Nous collectons le minimum nécessaire au service :</p>
        <ul>
          <li>ton adresse email, pour ton compte et ta connexion ;</li>
          <li>ton nom affiché, visible des membres de tes groupes ;</li>
          <li>ton fuseau horaire, pour compter tes journées au bon moment.</li>
        </ul>
        <p>
          S'y ajoutent les habitudes que tu crées et les validations que tu
          enregistres.
        </p>
      </DocumentSection>
      <DocumentSection title="Finalités">
        <p>
          Ces données servent uniquement à faire fonctionner le service : gérer
          ton compte, suivre tes habitudes, partager ta progression avec tes
          groupes et t'envoyer les notifications que tu as activées.
        </p>
      </DocumentSection>
      <DocumentSection title="Base légale">
        <p>
          Le traitement repose sur l'exécution du contrat qui nous lie quand tu
          utilises le service, et sur ton consentement pour les notifications,
          que tu peux retirer à tout moment.
        </p>
      </DocumentSection>
      <DocumentSection title="Durée de conservation">
        <p>
          Tes données sont conservées tant que ton compte existe. Quand tu
          supprimes ton compte, elles sont effacées, sauf obligation légale de
          conservation (par exemple les factures).
        </p>
      </DocumentSection>
      <DocumentSection title="Destinataires">
        <p>
          Tes données ne sont ni vendues ni louées. Seuls y accèdent les
          prestataires techniques nécessaires au service (hébergement, envoi
          d'emails, paiement), dans la limite de ce dont ils ont besoin.
        </p>
      </DocumentSection>
      <DocumentSection title="Tes droits">
        <p>Tu disposes à tout moment des droits suivants sur tes données :</p>
        <ul>
          <li>accès et copie ;</li>
          <li>rectification ;</li>
          <li>effacement ;</li>
          <li>opposition et limitation du traitement ;</li>
          <li>portabilité.</li>
        </ul>
        <p>
          Tu peux aussi adresser une réclamation à la CNIL.
        </p>
      </DocumentSection>
      <DocumentSection title="Contact">
        <p>
          Pour exercer tes droits ou poser une question, écris-nous depuis
          l'adresse email de ton compte ; l'adresse de contact définitive sera
          indiquée dans la version finale de ce texte.
        </p>
      </DocumentSection>
    </DocumentTemplate>
  );
}
