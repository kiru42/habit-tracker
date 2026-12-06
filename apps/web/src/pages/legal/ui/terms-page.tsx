import {
  DocumentSection,
  DocumentTemplate,
  PageHeader,
} from '@/shared/ui/page';
import { legalUpdatedAt, provisionalNotice } from '../model/legal-meta';

/** Conditions générales d'utilisation — page publique, texte provisoire. */
export function TermsPage() {
  return (
    <DocumentTemplate
      header={
        <PageHeader
          eyebrow={legalUpdatedAt}
          title="Conditions générales d'utilisation"
        />
      }
      notice={provisionalNotice}
    >
      <DocumentSection title="Objet">
        <p>
          Ces conditions encadrent ton utilisation de habit-tracker, un service
          qui t'aide à suivre tes habitudes au quotidien, seul ou en groupe. En
          créant un compte, tu les acceptes.
        </p>
      </DocumentSection>
      <DocumentSection title="Accès au service">
        <p>
          Le service est accessible depuis un navigateur, sur mobile comme sur
          ordinateur. Nous faisons notre possible pour qu'il reste disponible,
          sans pouvoir garantir une disponibilité permanente : une maintenance
          ou un incident peut l'interrompre temporairement.
        </p>
      </DocumentSection>
      <DocumentSection title="Ton compte">
        <p>
          Tu crées ton compte avec une adresse email valide et un mot de passe
          que tu gardes pour toi. Tu es responsable de ce qui est fait depuis
          ton compte.
        </p>
        <ul>
          <li>Un compte correspond à une seule personne.</li>
          <li>Tu peux supprimer ton compte à tout moment.</li>
        </ul>
      </DocumentSection>
      <DocumentSection title="Utilisation">
        <p>
          Tu utilises le service de façon loyale. Dans un groupe, tu respectes
          les autres membres :
        </p>
        <ul>
          <li>pas de contenu illégal, insultant ou discriminant ;</li>
          <li>pas de tentative d'accès aux données d'autres membres ;</li>
          <li>pas d'usage automatisé qui perturbe le service.</li>
        </ul>
      </DocumentSection>
      <DocumentSection title="Abonnement">
        <p>
          Une partie du service est gratuite. Les fonctions payantes, leur prix
          et leurs conditions de résiliation te sont présentés avant tout
          paiement. Tu peux résilier ton abonnement à tout moment ; il reste
          actif jusqu'à la fin de la période payée.
        </p>
      </DocumentSection>
      <DocumentSection title="Responsabilité">
        <p>
          habit-tracker est un outil de suivi : il ne remplace ni un avis
          médical ni un accompagnement professionnel. Notre responsabilité ne
          peut être engagée qu'en cas de faute de notre part.
        </p>
      </DocumentSection>
      <DocumentSection title="Modification des conditions">
        <p>
          Ces conditions peuvent évoluer. En cas de changement important, tu en
          es informé avant son entrée en vigueur, et la date de mise à jour en
          haut de cette page change.
        </p>
      </DocumentSection>
      <DocumentSection title="Contact">
        <p>
          Pour toute question sur ces conditions, écris-nous depuis l'adresse
          email de ton compte ; l'adresse de contact définitive sera indiquée
          dans la version finale de ce texte.
        </p>
      </DocumentSection>
    </DocumentTemplate>
  );
}
