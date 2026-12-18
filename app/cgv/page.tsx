import type { ReactNode } from 'react';
import Link from 'next/link';
import { Download } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import {
  libelleRegleTarifJourneeNiveau23,
  libelleTarifParticipantCatalogue,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
} from '@/lib/tarifs-catalogue-participant';

export const revalidate = 3600;

export const metadata = createPageMetadata({
  title: 'CGV — Laure Olivié, formation IA BTP',
  description:
    'CGV OFC Laure Olivié : inscription, tarifs, paiement, annulation et financement OPCO selon éligibilité. Formations IA BTP présentiel IDF, Qualiopi.',
  descriptionFinal: true,
  path: '/cgv',
  keywords: ['CGV formation professionnelle', 'conditions vente formation BTP', 'Qualiopi Laure Olivié'],
});

const SOMMAIRE: { id: string; label: string }[] = [
  { id: 'article-1', label: 'Article 1 — Identification de l\'organisme de formation' },
  { id: 'article-2', label: 'Article 2 — Objet et champ d\'application' },
  { id: 'article-3', label: 'Article 3 — Offre et public visé' },
  { id: 'article-4', label: 'Article 4 — Inscription et formation du contrat' },
  { id: 'article-5', label: 'Article 5 — Tarifs' },
  { id: 'article-6', label: 'Article 6 — Conditions de paiement' },
  { id: 'article-7', label: 'Article 7 — Financement par un OPCO ou un tiers financeur' },
  { id: 'article-8', label: 'Article 8 — Formations réservées aux professionnels' },
  { id: 'article-9', label: 'Article 9 — Délais d\'accès et déroulement' },
  { id: 'article-10', label: 'Article 10 — Annulation, report ou remplacement par le Client' },
  { id: 'article-11', label: 'Article 11 — Absence, abandon et interruption' },
  { id: 'article-12', label: 'Article 12 — Annulation ou report par l\'Organisme ; force majeure' },
  { id: 'article-13', label: 'Article 13 — Propriété intellectuelle' },
  { id: 'article-14', label: 'Article 14 — Responsabilité et assurance' },
  { id: 'article-15', label: 'Article 15 — Confidentialité et données personnelles' },
  { id: 'article-16', label: 'Article 16 — Accessibilité et situation de handicap' },
  { id: 'article-17', label: 'Article 17 — Réclamations' },
  { id: 'article-18', label: 'Article 18 — Droit applicable et litiges' },
  { id: 'article-19', label: 'Article 19 — Acceptation des CGV' },
];

function CgvTable({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-[640px] w-full text-left text-sm text-slate-700">{children}</table>
    </div>
  );
}

const thClass = 'px-3 py-2 font-semibold md:px-4 md:py-3';
const tdClass = 'border-t border-slate-100 px-3 py-2 md:px-4 md:py-3';

export default function CGVPage() {
  return (
    <div className="ofc-page-article ofc-editorial">
      <header className="border-b border-slate-200 pb-8">
        <h1 className="font-display text-2xl font-bold text-slate-900 md:text-[1.75rem]">
          Conditions générales de vente
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-600">
          Version en vigueur au 7 décembre 2026
        </p>
        <p className="mt-6">
          <a
            href="/documents/cgv-laure-olivie.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-[#377CF3] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#2d6ad8]"
          >
            <Download size={18} strokeWidth={1.5} aria-hidden />
            Télécharger les CGV (PDF)
          </a>
        </p>
        <nav className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6" aria-label="Sommaire des CGV">
          <p className="font-display font-bold text-slate-900">Sommaire</p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
            {SOMMAIRE.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-[var(--accent)] hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <article className="mt-10 space-y-12 text-slate-600">
        <p>
          Les présentes CGV s&apos;appliquent à toutes les formations vendues sous la marque Laure Olivié par OFC
          Création d&apos;Entreprise. Toute commande vaut acceptation sans réserve de ces conditions.
        </p>

        <section id="article-1">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 1 — Identification de l&apos;organisme de formation
          </h2>
          <CgvTable>
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className={thClass}>Rubrique</th>
                <th className={thClass}>Information</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={tdClass}>Dénomination</td>
                <td className={tdClass}>
                  OFC Création d&apos;Entreprise, SASU — marque commerciale « Laure Olivié »
                </td>
              </tr>
              <tr>
                <td className={tdClass}>Siège social</td>
                <td className={tdClass}>61 rue de Lyon, 75012 Paris</td>
              </tr>
              <tr>
                <td className={tdClass}>SIREN / SIRET</td>
                <td className={tdClass}>905 244 281 / 905 244 281 00028 — RCS Paris</td>
              </tr>
              <tr>
                <td className={tdClass}>Déclaration d&apos;activité</td>
                <td className={tdClass}>
                  n° 11788515078. Cet enregistrement ne vaut pas agrément de l&apos;État.
                </td>
              </tr>
              <tr>
                <td className={tdClass}>Certification qualité</td>
                <td className={tdClass}>
                  Qualiopi, catégorie « actions de formation », certificat n° 520911-2
                </td>
              </tr>
              <tr>
                <td className={tdClass}>TVA</td>
                <td className={tdClass}>Exonération de TVA, art. 261-4-4°-a du CGI</td>
              </tr>
              <tr>
                <td className={tdClass}>Contact</td>
                <td className={tdClass}>
                  contact@laureolivie.fr · 06 95 66 18 18 · www.laureolivie.fr
                </td>
              </tr>
            </tbody>
          </CgvTable>
          <p className="mt-4">
            Dans les présentes, OFC Création d&apos;Entreprise est désigné « l&apos;Organisme ». L&apos;entreprise qui
            commande une formation est désignée « le Client ». La personne qui suit la formation est désignée « le
            Stagiaire ».
          </p>
        </section>

        <section id="article-2">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 2 — Objet et champ d&apos;application
          </h2>
          <p className="mt-4">
            Les CGV encadrent la vente des actions de formation professionnelle continue proposées par l&apos;Organisme :
            formations du catalogue en sessions collectives, formations intra-entreprise et formations sur mesure.
          </p>
          <p className="mt-4">
            Elles prévalent sur tout autre document du Client, notamment ses conditions générales d&apos;achat, sauf accord
            écrit et préalable de l&apos;Organisme. La version applicable est celle en vigueur à la date de la commande.
          </p>
        </section>

        <section id="article-3">
          <h2 className="font-display text-xl font-bold text-slate-900">Article 3 — Offre et public visé</h2>
          <p className="mt-4">
            Le catalogue est consultable sur{' '}
            <Link href={LINKS.formations} className="text-[var(--accent)] hover:underline">
              www.laureolivie.fr/formations
            </Link>
            . Il s&apos;adresse aux professionnels du BTP et de la maîtrise d&apos;œuvre : dirigeants, artisans,
            conducteurs de travaux, fonctions support, bureaux d&apos;études, économistes de la construction.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Sessions collectives</strong> : sessions en présentiel en Île-de-France, pour un groupe de 5 à 12
              participants (8 à 12 participants pour la formation de niveau débutant (NIV-01)).
            </li>
            <li>
              <strong>Intra-entreprise</strong> : en présentiel dans les locaux du Client en Île-de-France, et sur demande
              à Bordeaux, Lyon, Nantes et Rennes, pour un groupe de 5 à 12 participants (8 à 12 participants pour la
              formation de niveau débutant (NIV-01)).
            </li>
            <li>
              <strong>Sur mesure</strong> : contenu adapté aux besoins du Client, défini dans la proposition commerciale.
            </li>
          </ul>
          <p className="mt-4">
            Chaque formation fait l&apos;objet d&apos;un programme détaillé précisant les objectifs, prérequis, durée,
            méthodes pédagogiques et modalités d&apos;évaluation. Les formations sont dispensées exclusivement en
            présentiel.
          </p>
        </section>

        <section id="article-4">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 4 — Inscription et formation du contrat
          </h2>
          <p className="mt-4">
            La demande se fait par la{' '}
            <Link href={LINKS.contact} className="text-[var(--accent)] hover:underline">
              page contact du site
            </Link>
            , par e-mail, par téléphone ou via la prise de rendez-vous en ligne.
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-6">
            <li>
              L&apos;Organisme analyse le besoin et adresse une proposition commerciale ou un devis. Le devis est valable
              30 jours à compter de son émission ; au-delà, les tarifs et les dates peuvent être révisés.
            </li>
            <li>Le Client retourne le devis signé, avec cachet de l&apos;entreprise.</li>
            <li>
              L&apos;Organisme établit une convention de formation (articles L6353-1 et L6353-2 du Code du travail).
            </li>
            <li>La convention signée doit être retournée avant le début de la formation.</li>
            <li>
              Une convocation est adressée à chaque Stagiaire au moins 7 jours avant la session, avec le programme, le
              lieu, les horaires et le questionnaire de positionnement.
            </li>
          </ol>
          <p className="mt-4">
            L&apos;inscription est définitive à réception de la convention signée et du paiement. Les places en
            sessions collectives sont attribuées dans l&apos;ordre d&apos;arrivée des inscriptions complètes.
          </p>
        </section>

        <section id="article-5">
          <h2 className="font-display text-xl font-bold text-slate-900">Article 5 — Tarifs</h2>
          <p className="mt-4">
            Les prix sont exprimés en euros, nets de taxe : les actions de formation de l&apos;Organisme sont exonérées
            de TVA (art. 261-4-4°-a du CGI). Le tarif applicable est celui du devis ou de la proposition commerciale
            acceptée.
          </p>
          <p className="mt-4">Tarifs catalogue au 7 décembre 2026, par participant, en session collective comme en intra :</p>
          <CgvTable>
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className={thClass}>Niveau</th>
                <th className={thClass}>Durée</th>
                <th className={thClass}>Prix par participant</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={tdClass}>Débutant</td>
                <td className={tdClass}>4 h</td>
                <td className={tdClass}>{libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)}</td>
              </tr>
              <tr>
                <td className={tdClass}>Avancé</td>
                <td className={tdClass}>7 h</td>
                <td className={tdClass}>{libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)}</td>
              </tr>
              <tr>
                <td className={tdClass}>Approfondi</td>
                <td className={tdClass}>14 h</td>
                <td className={tdClass}>{libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV10_14H_HT)}</td>
              </tr>
            </tbody>
          </CgvTable>
          <p className="mt-4">
            Niveaux 2 et 3 : {libelleRegleTarifJourneeNiveau23()}
          </p>
          <p className="mt-4">
            La grille publiée sur www.laureolivie.fr fait foi à la date de la commande. Les formations sur mesure font
            l&apos;objet d&apos;un devis spécifique.
          </p>
          <p className="mt-4">
            Les prix comprennent l&apos;animation, les supports pédagogiques et les documents de suivi (feuilles
            d&apos;émargement, évaluations, certificat de réalisation). Les repas et frais annexes des Stagiaires
            (déplacements, hébergement) ne sont pas compris dans le prix. Pour une formation intra hors
            Île-de-France, les frais de déplacement, d&apos;hébergement et de repas du ou des formateurs de l&apos;équipe
            Laure Olivié qui interviennent font l&apos;objet d&apos;une enveloppe de frais indiquée au devis. Ils sont
            refacturés aux frais réels, sur justificatifs, dans la limite de cette enveloppe ; tout dépassement nécessite
            l&apos;accord écrit préalable du Client. Ils restent inclus dans le prix pour les formations en
            Île-de-France. La mise à disposition de la salle et du matériel en intra (vidéoprojecteur, connexion
            Internet, postes ou ordinateurs portables des Stagiaires) reste à la charge du Client.
          </p>
        </section>

        <section id="article-6">
          <h2 className="font-display text-xl font-bold text-slate-900">Article 6 — Conditions de paiement</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Paiement</strong> : 100 % du prix, au plus tard 10 jours avant le début de la formation, à
              réception de la facture.
            </li>
            <li>
              <strong>Moyens de paiement</strong> : virement bancaire (de préférence), chèque à l&apos;ordre d&apos;OFC
              Création d&apos;Entreprise, ou carte bancaire via un lien de paiement en ligne.
            </li>
            <li>
              <strong>Défaut de paiement</strong> : si le paiement n&apos;est pas reçu 10 jours avant la session,
              l&apos;Organisme peut refuser l&apos;accès des Stagiaires à la formation.
            </li>
          </ul>
          <p className="mt-4">Tout retard de paiement entraîne de plein droit, sans rappel préalable :</p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>
              des pénalités de retard au taux d&apos;intérêt appliqué par la Banque centrale européenne à son opération
              de refinancement la plus récente, majoré de 10 points (article L441-10 du Code de commerce) ;
            </li>
            <li>
              une indemnité forfaitaire pour frais de recouvrement de 40 € (article D441-5 du Code de commerce),
              complétée sur justificatifs si les frais engagés sont supérieurs.
            </li>
          </ul>
          <p className="mt-4">
            Aucun escompte n&apos;est accordé pour paiement anticipé. Les factures sont émises et transmises sous forme
            électronique (PDF par e-mail ou plateforme agréée), conformément à la réforme de la facturation
            électronique. En cas d&apos;impayé, l&apos;Organisme peut suspendre toute formation en cours ou à venir pour
            le Client concerné.
          </p>
        </section>

        <section id="article-7">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 7 — Financement par un OPCO ou un tiers financeur
          </h2>
          <p className="mt-4">
            Les formations peuvent faire l&apos;objet d&apos;une prise en charge OPCO/Constructys selon éligibilité
            (Constructys, OPCO Atlas, FAF ou autre financeur), dans la limite des plafonds, de l&apos;effectif de
            l&apos;entreprise et des critères du financeur. La certification Qualiopi de l&apos;Organisme ne garantit pas
            le financement.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>
              Il appartient au Client de déposer sa demande de prise en charge, de préférence au moins 4 semaines avant le
              début de la formation, et de vérifier son accord.
            </li>
            <li>
              L&apos;Organisme ne pratique pas la subrogation de paiement : le Client règle la totalité du prix puis se
              fait rembourser par son financeur.
            </li>
            <li>
              L&apos;Organisme transmet au Client les documents utiles à son dossier de financement : programme, devis,
              convention, feuilles d&apos;émargement et certificat de réalisation.
            </li>
            <li>
              Si le financeur refuse, ne prend en charge qu&apos;une partie du coût ou ne règle pas pour une raison
              imputable au Client (absence, dossier incomplet), le Client reste redevable du solde.
            </li>
          </ul>
        </section>

        <section id="article-8">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 8 — Formations réservées aux professionnels
          </h2>
          <p className="mt-4">
            Les formations s&apos;adressent exclusivement aux entreprises et aux professionnels, qui les commandent pour
            les besoins de leur activité. Les dispositions du Code de la consommation ne s&apos;appliquent pas.
          </p>
          <p className="mt-4">
            Chaque Stagiaire est inscrit par l&apos;entreprise cliente, qui signe la convention de formation et règle le
            prix.
          </p>
        </section>

        <section id="article-9">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 9 — Délais d&apos;accès et déroulement
          </h2>
          <p className="mt-4">
            Le délai moyen d&apos;entrée en formation est de 4 à 6 semaines en intra-entreprise ; en sessions collectives,
            inscription jusqu&apos;à 15 jours calendaires avant la session, sous réserve des places disponibles. Avec un
            financement OPCO, ce délai dépend de l&apos;accord du financeur. Convocation adressée au moins 7 jours avant
            la session.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>
              Les formations se déroulent en présentiel, aux dates, horaires et lieux indiqués dans la convention et la
              convocation.
            </li>
            <li>
              Chaque Stagiaire remplit un questionnaire de positionnement avant la session et signe la feuille
              d&apos;émargement par demi-journée.
            </li>
            <li>
              L&apos;atteinte des objectifs est évaluée en fin de formation ; une évaluation de satisfaction est
              recueillie.
            </li>
            <li>
              Un certificat de réalisation est remis au Client après la formation, ainsi qu&apos;une attestation de fin
              de formation à chaque Stagiaire.
            </li>
            <li>
              L&apos;animation peut être confiée à un formateur de l&apos;équipe de l&apos;Organisme, choisi pour ses
              compétences en IA et sa connaissance du BTP.
            </li>
          </ul>
          <p className="mt-4">
            Les Stagiaires respectent le règlement intérieur de l&apos;Organisme, ou celui du Client lorsque la formation
            a lieu dans ses locaux. Les comptes aux outils d&apos;IA utilisés pendant la formation (ChatGPT, Claude ou
            autres) sont créés par les Stagiaires, à partir des consignes transmises avec la convocation ; les
            abonnements éventuels restent à leur charge.
          </p>
          <p className="mt-4">
            Le Client s&apos;assure que chaque Stagiaire remplit les prérequis indiqués dans le programme. L&apos;Organisme
            n&apos;est pas responsable d&apos;un écart de niveau lié à une information inexacte ou incomplète du Client.
            Il peut exclure un Stagiaire dont le comportement perturbe gravement la formation ; la formation reste alors
            due en totalité.
          </p>
          <p className="mt-4">
            <strong>Plateforme de formation et suivi.</strong> Chaque Stagiaire dispose d&apos;un accès personnel à la
            plateforme de formation en ligne de l&apos;Organisme (supports, ressources) pendant 1 an à compter du
            premier jour de la formation. Cet accès est nominatif et ne peut être partagé. Aucune assistance téléphonique
            ou par e-mail n&apos;est incluse après la formation ; tout accompagnement complémentaire fait l&apos;objet
            d&apos;un devis distinct.
          </p>
          <p className="mt-4">
            <strong>Non-sollicitation des formateurs.</strong> Pendant la formation et les 12 mois qui suivent sa fin, le
            Client s&apos;interdit d&apos;engager, de faire travailler directement ou par un tiers, ou de solliciter un
            formateur de l&apos;équipe de l&apos;Organisme qu&apos;il a connu à l&apos;occasion de la formation, sauf
            accord écrit de l&apos;Organisme. En cas de manquement, le Client verse à l&apos;Organisme une indemnité
            forfaitaire égale aux rémunérations ou honoraires versés à ce formateur au cours des 12 premiers mois de cette
            collaboration.
          </p>
        </section>

        <section id="article-10">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 10 — Annulation, report ou remplacement par le Client
          </h2>
          <p className="mt-4">
            Toute annulation ou tout report doit être notifié par écrit (e-mail à contact@laureolivie.fr). La date de
            réception fait foi.
          </p>
          <CgvTable>
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className={thClass}>Date de la demande</th>
                <th className={thClass}>Conséquence pour le Client</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={tdClass}>15 jours calendaires ou plus avant la session</td>
                <td className={tdClass}>
                  Annulation ou report sans frais ; le paiement est remboursé ou reporté sur une nouvelle date
                </td>
              </tr>
              <tr>
                <td className={tdClass}>Moins de 15 jours calendaires avant la session</td>
                <td className={tdClass}>
                  30 % du prix reste acquis à l&apos;Organisme à titre de dédit ; le reste est remboursé
                </td>
              </tr>
              <tr>
                <td className={tdClass}>Absence non signalée le jour de la session</td>
                <td className={tdClass}>100 % du prix est dû</td>
              </tr>
            </tbody>
          </CgvTable>
          <p className="mt-4">
            Les sommes dues au titre du dédit ne sont pas imputables sur la contribution à la formation professionnelle et
            ne peuvent pas être prises en charge par un OPCO. Elles sont facturées comme telles au Client.
          </p>
          <p className="mt-4">
            Le Client peut remplacer un Stagiaire inscrit par une autre personne du même profil, sans frais, en le
            signalant au moins 7 jours ouvrés avant la session.
          </p>
        </section>

        <section id="article-11">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 11 — Absence, abandon et interruption
          </h2>
          <p className="mt-4">
            En cas d&apos;absence partielle ou d&apos;abandon en cours de formation, la totalité du prix reste due au
            titre du dédit, sauf cas de force majeure dûment reconnu. Dans ce dernier cas, seules les heures
            effectivement suivies sont facturées, au prorata (article L6354-1 du Code du travail).
          </p>
          <p className="mt-4">
            Le certificat de réalisation mentionne les heures réellement suivies, telles qu&apos;elles ressortent des
            feuilles d&apos;émargement.
          </p>
          <p className="mt-4">
            Un Stagiaire absent pour un motif justifié peut rattraper, sans frais, les heures manquées lors d&apos;une
            prochaine session collective de la même formation, dans la limite des places disponibles.
          </p>
        </section>

        <section id="article-12">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 12 — Annulation ou report par l&apos;Organisme ; force majeure
          </h2>
          <p className="mt-4">
            L&apos;Organisme peut annuler ou reporter une session en cas de nombre insuffisant de participants (moins de 5
            inscrits, en session collective comme en intra), d&apos;indisponibilité du formateur ou de force majeure. Il en informe le
            Client au moins 7 jours avant la session, sauf impossibilité. Le Client choisit alors entre le report sur une
            nouvelle date et le remboursement intégral des sommes versées, sans autre indemnité.
          </p>
          <p className="mt-4">
            Est un cas de force majeure tout événement répondant à la définition de l&apos;article 1218 du Code civil :
            maladie ou accident du formateur, grève des transports, catastrophe naturelle, décision administrative, etc.
            La partie qui l&apos;invoque informe l&apos;autre sans délai. Les obligations sont suspendues pendant sa
            durée. Au-delà de 30 jours, chaque partie peut résilier la convention ; les prestations réalisées sont alors
            facturées au prorata et le reste est remboursé.
          </p>
        </section>

        <section id="article-13">
          <h2 className="font-display text-xl font-bold text-slate-900">Article 13 — Propriété intellectuelle</h2>
          <p className="mt-4">
            Les programmes, supports, prompts, modèles, exercices et tous contenus remis ou présentés pendant les
            formations sont la propriété de Laure OLIVIÉ. Ils sont protégés par le Code de la propriété intellectuelle.
          </p>
          <p className="mt-4">
            Le Client et les Stagiaires reçoivent un droit d&apos;usage personnel et interne, non exclusif et non
            cessible. Toute reproduction, diffusion, adaptation, revente ou utilisation pour former des tiers est
            interdite sans accord écrit préalable. Les enregistrements audio ou vidéo des sessions sont interdits sans
            cet accord.
          </p>
        </section>

        <section id="article-14">
          <h2 className="font-display text-xl font-bold text-slate-900">Article 14 — Responsabilité et assurance</h2>
          <p className="mt-4">
            L&apos;Organisme est tenu à une obligation de moyens. Sa responsabilité est limitée aux dommages directs
            prouvés, dans la limite du prix payé pour la formation concernée ; elle exclut les dommages indirects (perte
            d&apos;exploitation, de chiffre d&apos;affaires, de données ou d&apos;image).
          </p>
          <p className="mt-4">
            Les outils d&apos;intelligence artificielle présentés peuvent produire des résultats inexacts. Le Client et les
            Stagiaires restent seuls responsables de l&apos;usage qu&apos;ils font de ces outils et de leurs résultats
            dans leur activité, notamment pour les documents techniques, contractuels ou réglementaires, qui doivent
            toujours être relus et validés par un professionnel.
          </p>
          <p className="mt-4">
            Les outils d&apos;IA utilisés pendant la formation (ChatGPT, Claude ou autres) appartiennent à des éditeurs
            tiers. Les Stagiaires les utilisent selon les conditions d&apos;utilisation de ces éditeurs. L&apos;Organisme
            n&apos;est pas responsable de leur indisponibilité, de leurs pannes ou de l&apos;évolution de leurs
            fonctionnalités et de leurs tarifs ; il adapte alors les exercices avec un outil équivalent.
          </p>
          <p className="mt-4">
            L&apos;Organisme est assuré en responsabilité civile professionnelle. Le Client garantit la conformité de ses
            locaux et matériels lorsque la formation s&apos;y déroule. Le Client reste civilement responsable de ses
            Stagiaires pendant la formation.
          </p>
        </section>

        <section id="article-15">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 15 — Confidentialité et données personnelles
          </h2>
          <p className="mt-4">
            Chaque partie garde confidentielles les informations de l&apos;autre dont elle a connaissance pendant la
            formation. Il est recommandé aux Stagiaires de ne saisir dans les outils d&apos;IA aucune donnée confidentielle
            ou personnelle de leur entreprise, de leurs clients ou de leurs salariés.
          </p>
          <p className="mt-4">
            L&apos;Organisme traite les données personnelles du Client et des Stagiaires pour gérer les inscriptions, le
            suivi administratif et pédagogique, la facturation et ses obligations Qualiopi. Ces données sont conservées
            pendant la durée nécessaire à ces finalités et aux obligations légales, et ne sont jamais vendues.
            Conformément au RGPD, toute personne dispose d&apos;un droit d&apos;accès, de rectification, d&apos;effacement,
            de limitation, d&apos;opposition et de portabilité, à exercer par e-mail à contact@laureolivie.fr. Elle peut
            aussi saisir la CNIL. Voir la{' '}
            <Link href={LINKS.politiqueConfidentialite} className="text-[var(--accent)] hover:underline">
              politique de confidentialité
            </Link>{' '}
            sur www.laureolivie.fr.
          </p>
          <p className="mt-4">
            Sauf clause de confidentialité convenue par écrit, le Client accepte d&apos;être cité comme référence
            commerciale (nom et logo) sur le site Internet, les réseaux sociaux et les propositions de l&apos;Organisme.
          </p>
          <p className="mt-4">
            Des photos ou vidéos peuvent être prises pendant la formation, notamment pour les réseaux sociaux de
            l&apos;Organisme. Elles ne sont publiées qu&apos;avec l&apos;accord écrit des Stagiaires concernés, qui peuvent
            le retirer à tout moment par e-mail à contact@laureolivie.fr.
          </p>
        </section>

        <section id="article-16">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Article 16 — Accessibilité et situation de handicap
          </h2>
          <p className="mt-4">
            L&apos;Organisme étudie l&apos;adaptation de ses formations aux personnes en situation de handicap. Le Client
            ou le Stagiaire concerné contacte la référente handicap, Laure OLIVIÉ (contact@laureolivie.fr · 06 95 66 18
            18), au moins 15 jours avant la formation. Si l&apos;adaptation n&apos;est pas possible, l&apos;Organisme
            oriente vers les structures spécialisées. Voir la{' '}
            <Link href={LINKS.accessibiliteHandicap} className="text-[var(--accent)] hover:underline">
              page accessibilité
            </Link>{' '}
            sur www.laureolivie.fr.
          </p>
        </section>

        <section id="article-17">
          <h2 className="font-display text-xl font-bold text-slate-900">Article 17 — Réclamations</h2>
          <p className="mt-4">
            Toute réclamation est adressée par e-mail à contact@laureolivie.fr (objet « Réclamation ») ou par courrier au
            siège. L&apos;Organisme en accuse réception sous 48 heures ouvrées et apporte une réponse écrite sous 15 jours
            ouvrés. Les réclamations sont suivies dans le cadre de la démarche d&apos;amélioration continue Qualiopi.
          </p>
        </section>

        <section id="article-18">
          <h2 className="font-display text-xl font-bold text-slate-900">Article 18 — Droit applicable et litiges</h2>
          <p className="mt-4">Les présentes CGV sont soumises au droit français. En cas de différend, les parties recherchent d&apos;abord une solution amiable.</p>
          <p className="mt-4">
            À défaut d&apos;accord amiable, tout litige relève de la compétence exclusive du tribunal de commerce de
            Paris, y compris en cas de pluralité de défendeurs ou d&apos;appel en garantie.
          </p>
        </section>

        <section id="article-19">
          <h2 className="font-display text-xl font-bold text-slate-900">Article 19 — Acceptation des CGV</h2>
          <p className="mt-4">
            La signature du devis, de la convention ou du contrat de formation vaut acceptation sans réserve des présentes
            CGV. Le Client se porte garant de leur respect, ainsi que de celui du règlement intérieur, par ses
            Stagiaires. Le fait pour l&apos;Organisme de ne pas se prévaloir d&apos;une clause ne vaut pas renonciation à
            s&apos;en prévaloir ultérieurement. Si une clause est déclarée nulle, les autres restent applicables.
          </p>
          <p className="mt-4">
            Le Client ne peut céder ou transférer à un tiers les droits et obligations nés de la commande sans
            l&apos;accord écrit préalable de l&apos;Organisme. L&apos;Organisme peut modifier les présentes CGV à tout
            moment ; la version applicable est celle en vigueur à la date de signature du devis ou de la convention,
            consultable sur www.laureolivie.fr/cgv.
          </p>
        </section>
      </article>

      <div className="mt-12 border-t border-slate-200 pt-8">
        <Link href="/" className="font-medium text-[var(--accent)] hover:underline">
          ← Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}