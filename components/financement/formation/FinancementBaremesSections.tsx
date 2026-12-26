import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { FinancementCasParticulierDetails } from '@/components/financement/formation/FinancementCasParticulierDetails';
import { formatNumberFr } from '@/lib/format-number-fr';
import {
  ATLAS_CRITERES_AFFICHES,
  CATALOGUE_TARIFS_HORAIRES,
  CONSTRUCTYS_2027,
  FINANCEMENT_BAREMES_DISCLAIMER,
  FINANCEMENT_FORMATION_DATE_VERIFICATION_LABEL,
  FINANCEMENT_SOURCES,
  OPCO_EP_ARCHITECTURE_2026,
} from '@/lib/financement-formation-baremes';
import { FF_H2, FF_SECTION, FF_SECTION_INNER } from '@/lib/financement-formation-ui';
import { SITE_FINANCEMENT, SITE_PAYMENT_COPY, SITE_TARIFS } from '@/lib/site-config';
import { chargerContexteOpcoPecPublic } from '@/lib/opco-pec/store';
import { messageCriteresEnAttente, OPCO_PEC_TP_IA_A_CONFIRMER } from '@/lib/opco-pec/copy';

function euro(value: number, decimals = 0): string {
  return `${formatNumberFr(value, decimals)} €`;
}

function SourceLink({ href, children }: { href: string; children: string }) {
  return (
    <ExternalLinkAnchor href={href} className="font-medium text-[#377CF3] underline underline-offset-2">
      {children}
    </ExternalLinkAnchor>
  );
}

export async function FinancementBaremesSections() {
  const { reglage } = await chargerContexteOpcoPecPublic();
  const atlas2026Valide = reglage.atlas2026Valide;
  const batiment = CONSTRUCTYS_2027.batiment;
  const atlasBet = ATLAS_CRITERES_AFFICHES.bureauxEtudes;
  const atlasEco = ATLAS_CRITERES_AFFICHES.economistes;
  const ep = OPCO_EP_ARCHITECTURE_2026;
  const jours = SITE_FINANCEMENT.constructysDepotJoursCalendairesAvant;

  return (
    <>
      <nav
        className="border-b border-[#D7E5F7] bg-white py-4"
        aria-label="Sommaire des montants et du process OPCO"
      >
        <ul className={`${FF_SECTION_INNER} flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium`}>
          <li>
            <a href="#constructys-detail-heading" className="text-[#377CF3] hover:underline">
              Constructys 2027
            </a>
          </li>
          <li>
            <a href="#atlas-detail-heading" className="text-[#377CF3] hover:underline">
              OPCO Atlas
            </a>
          </li>
          <li>
            <a href="#opco-ep-detail-heading" className="text-[#377CF3] hover:underline">
              OPCO EP
            </a>
          </li>
          <li>
            <a href="#process-opco-heading" className="text-[#377CF3] hover:underline">
              Processus de demande
            </a>
          </li>
        </ul>
      </nav>

      <section className={`${FF_SECTION} bg-white`} aria-labelledby="constructys-detail-heading">
        <div className={FF_SECTION_INNER}>
          <h2 id="constructys-detail-heading" className={`${FF_H2} !text-left`}>
            {SITE_FINANCEMENT.opcoBtp.nom} — montants {CONSTRUCTYS_2027.annee} et modalités
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#64748B]">
            Pour les actions du plan de développement des compétences qui démarrent à partir du{' '}
            {CONSTRUCTYS_2027.applicableDes}, Constructys a publié ses modalités le 17 décembre 2026.
            Les plafonds ci-dessous sont des plafonds, pas un montant accordé d’office.{' '}
            <SourceLink href={FINANCEMENT_SOURCES.constructysModalites2027}>
              Modalités de participation financière 2027
            </SourceLink>
            {' · '}
            <SourceLink href={FINANCEMENT_SOURCES.constructysConditions}>
              conditions de prise en charge
            </SourceLink>
            .
          </p>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#D7E5F7]">
            <table className="min-w-full text-left text-sm">
              <caption className="sr-only">
                Plafonds Constructys 2027 du plan de développement des compétences
              </caption>
              <thead>
                <tr className="border-b border-[#D7E5F7] bg-[#F2F2F2]">
                  <th scope="col" className="px-4 py-3 font-semibold text-[#081943]">
                    Branche et effectif
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-[#081943]">
                    Coût pédagogique
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-[#081943]">
                    Limite publiée
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D7E5F7] bg-white text-[#475569]">
                <tr>
                  <td className="px-4 py-3">Bâtiment, moins de 11 salariés</td>
                  <td className="px-4 py-3 font-medium text-[#081943]">
                    {euro(batiment.moins11.plafondHoraireHt)} HT / h / stagiaire
                  </td>
                  <td className="px-4 py-3">
                    Intra : {euro(batiment.moins11.plafondIntraGroupeHeureHt)} HT / h / groupe
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Bâtiment, 11 à moins de 50 salariés</td>
                  <td className="px-4 py-3 font-medium text-[#081943]">
                    {euro(batiment.de11aMoins50.plafondHoraireHt)} HT / h / stagiaire
                  </td>
                  <td className="px-4 py-3">
                    Intra : {euro(batiment.de11aMoins50.plafondIntraGroupeHeureHt)} HT / h / groupe
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Travaux publics, moins de 50 salariés</td>
                  <td className="px-4 py-3 font-medium text-[#081943]">
                    {euro(CONSTRUCTYS_2027.travauxPublics.plafondHoraireHt)} HT / h / stagiaire
                  </td>
                  <td className="px-4 py-3">
                    Budget annuel {euro(CONSTRUCTYS_2027.travauxPublics.budgetAnnuelMoins50Ht)} HT
                    , {euro(CONSTRUCTYS_2027.travauxPublics.budgetAnnuelApldHt)} HT si APLD-R
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Bâtiment, 50 à moins de 300 salariés</td>
                  <td className="px-4 py-3 font-medium text-[#081943]">
                    jusqu’à {euro(batiment.de50aMoins300PlafondHoraireHt)} HT / h / stagiaire
                  </td>
                  <td className="px-4 py-3">
                    Fonds conventionnels ; budget à confirmer auprès de la délégation régionale
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#64748B]">
            {OPCO_PEC_TP_IA_A_CONFIRMER}
          </p>

          <div className="mt-6 space-y-3">
            <FinancementCasParticulierDetails id="cas-negoce" title="Négoce des matériaux">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Moins de 11 salariés : {euro(CONSTRUCTYS_2027.negoce.plafondHoraireHt)} HT / h /
                  stagiaire, budget annuel {euro(CONSTRUCTYS_2027.negoce.budgetAnnuelMoins11Ht)} HT.
                </li>
                <li>
                  11 à moins de 50 salariés : {euro(CONSTRUCTYS_2027.negoce.plafondHoraireHt)} HT / h /
                  stagiaire, budget annuel {euro(CONSTRUCTYS_2027.negoce.budgetAnnuel11aMoins50Ht)} HT.
                </li>
                <li>
                  Source :{' '}
                  <SourceLink href={FINANCEMENT_SOURCES.constructysZipNegoce}>
                    modalités Négoce 2027
                  </SourceLink>
                  . Sous réserve d’accord de votre OPCO.
                </li>
              </ul>
            </FinancementCasParticulierDetails>

            <FinancementCasParticulierDetails id="cas-salaires" title="Frais de salaires">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Bâtiment, fonds conventionnels : {euro(batiment.moins11.salairesHeureHt)} HT / h /
                  stagiaire pour les entreprises de moins de 11 salariés. De 11 à moins de 50
                  salariés, {euro(batiment.de11aMoins50.salairesQualifianteHeureHt)} HT / h uniquement
                  pour une action qualifiante, ou{' '}
                  {euro(batiment.de11aMoins50.salairesCertifiantOuAfestHeureHt)} HT / h pour une
                  action certifiante RNCP de création, reprise, transmission ou gestion d’entreprise,
                  ou pour les heures en AFEST.
                </li>
                <li>
                  Travaux publics : le document 2027 prévoit une participation à la rémunération
                  plafonnée à {euro(CONSTRUCTYS_2027.travauxPublics.salairesHeureHt)} HT / h /
                  stagiaire, hors budget annuel. L’article du 17 décembre 2026 la mentionne pour les
                  entreprises de moins de 11 salariés.
                </li>
              </ul>
            </FinancementCasParticulierDetails>

            <FinancementCasParticulierDetails id="cas-frais-annexes" title="Frais annexes">
              <p>
                Frais annexes du Bâtiment, moins de 50 salariés, uniquement pour une action
                qualifiante : {batiment.fraisAnnexesQualifiantsPourcent} % des coûts pédagogiques pris
                en charge, dans la limite de {euro(batiment.fraisAnnexesQualifiantsMaxHt)} HT par
                stagiaire. Sous réserve d’accord de votre OPCO.
              </p>
            </FinancementCasParticulierDetails>

            <FinancementCasParticulierDetails id="cas-actions-qualifiantes" title="Actions qualifiantes">
              <p>
                Bâtiment, moins de 50 salariés : durée limitée à {batiment.dureeNonQualifianteHeures} h
                pour une action non qualifiante, sauf {batiment.dureeGp2sHeures} h pour une action du
                GP2S, et à {formatNumberFr(batiment.dureeQualifianteHeures)} h par stagiaire pour une
                action qualifiante, dans la limite de {batiment.dossiersQualifiantsMaxParAn} dossiers
                par an et par entreprise.
              </p>
            </FinancementCasParticulierDetails>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#475569]">
            Documents officiels :{' '}
            <SourceLink href={FINANCEMENT_SOURCES.constructysZipBatiment}>
              modalités Bâtiment 2027
            </SourceLink>
            {' · '}
            <SourceLink href={FINANCEMENT_SOURCES.constructysZipTp}>
              modalités Travaux Publics 2027
            </SourceLink>
            {' · '}
            <SourceLink href={FINANCEMENT_SOURCES.constructysZipNegoce}>
              modalités Négoce 2027
            </SourceLink>
            .
          </p>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#64748B]">
            Repère catalogue, hors accord OPCO : {euro(SITE_TARIFS.participant4hNiveau1)} HT pour 4 h,
            soit {euro(CATALOGUE_TARIFS_HORAIRES.debutant4h, 2)} HT / h ;{' '}
            {euro(SITE_TARIFS.participant4hNiveau2)} HT pour 7 h, soit{' '}
            {euro(CATALOGUE_TARIFS_HORAIRES.avance7h, 2)} HT / h. Ces montants horaires catalogue
            dépassent les plafonds horaires 2027 du Bâtiment et des Travaux publics. Un
            reste à charge est donc possible, même lorsque le plafond est appliqué.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#64748B]">
            {FINANCEMENT_BAREMES_DISCLAIMER}
          </p>
        </div>
      </section>

      <section className="bg-[#F2F2F2] py-12 md:py-14" aria-labelledby="atlas-detail-heading">
        <div className={FF_SECTION_INNER}>
          <h2 id="atlas-detail-heading" className={`${FF_H2} !text-left`}>
            {SITE_FINANCEMENT.opcoMoe.nom} — critères et modalités
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#64748B]">
            {atlas2026Valide ? (
              <>
                Au {FINANCEMENT_FORMATION_DATE_VERIFICATION_LABEL}, Atlas n’a pas encore publié ses
                critères 2027. Les montants 2026 ci-dessous ne s’appliquent qu’aux formations
                démarrant en 2026.{' '}
              </>
            ) : (
              <>
                {messageCriteresEnAttente(2027)}. Aucun montant Atlas n’est affiché tant que les
                critères 2027 ne sont pas publiés, ni les critères 2026 tant qu’ils ne sont pas
                validés.{' '}
              </>
            )}
            <SourceLink href={FINANCEMENT_SOURCES.atlasAgenda}>Agenda Atlas</SourceLink>
            {' · '}
            <SourceLink href={FINANCEMENT_SOURCES.atlasCriteres}>Critères de financement Atlas</SourceLink>
            .
          </p>

          {atlas2026Valide ? (
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#D7E5F7] bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#081943]">
                Bureaux d’études, moins de 50 salariés
              </h3>
              <p className="mt-2 text-sm text-[#64748B]">
                Plan de développement des compétences, coût pédagogique, critères 2026.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
                <li>
                  Moins de 11 salariés : {euro(atlasBet.moins11PlafondAnnuelHt)} HT par an et par
                  entreprise.
                </li>
                <li>
                  11 à 49 salariés : {euro(atlasBet.de11a49PlafondAnnuelHt)} HT par an et par
                  entreprise.
                </li>
                <li>
                  Public indiqué : salariés des entreprises de moins de 300 salariés. Les permis de
                  conduire et les formations d’anglais sont exclus.
                </li>
                <li>Dépôt : {atlasBet.depot}.</li>
              </ul>
              <p className="mt-4 text-sm">
                <SourceLink href={FINANCEMENT_SOURCES.atlasBureauxEtudes}>
                  Critères bureaux d’études
                </SourceLink>
              </p>
            </article>

            <article className="rounded-2xl border border-[#D7E5F7] bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#081943]">
                Économistes de la construction, moins de 50 salariés
              </h3>
              <p className="mt-2 text-sm text-[#64748B]">
                Critères 2026, thématiques définies par la branche. Durée minimale{' '}
                {formatNumberFr(atlasEco.dureeMinimaleHeures, 1)} h.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
                <li>Moins de 5 salariés : {euro(atlasEco.moins5PlafondAnnuelHt)} HT par an.</li>
                <li>5 à 24 salariés : {euro(atlasEco.de5a24PlafondAnnuelHt)} HT par an.</li>
                <li>25 à 49 salariés : {euro(atlasEco.de25a49PlafondAnnuelHt)} HT par an.</li>
                <li>
                  Plafonds horaires selon le thème : {euro(atlasEco.plafondHorairePrioritaireHt)},{' '}
                  {euro(atlasEco.plafondHoraireBaseHt)} ou {euro(atlasEco.plafondHoraireNonPrioritaireHt)}{' '}
                  HT / h, avec une durée maximale par personne.
                </li>
                <li>Dépôt : {atlasEco.depot}.</li>
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                La liste 2026 cite notamment des thèmes d’IA générative et de CCTP avec IA sous
                contrôle humain. L’appartenance d’un programme OFC à un thème reste à confirmer par
                Atlas.{' '}
                <SourceLink href={FINANCEMENT_SOURCES.atlasEconomistesPdf}>
                  Liste des critères économistes 2026
                </SourceLink>
                .
              </p>
              <p className="mt-3 text-sm">
                <SourceLink href={FINANCEMENT_SOURCES.atlasEconomistes}>
                  Critères économistes de la construction
                </SourceLink>
              </p>
            </article>
          </div>
          ) : null}
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#64748B]">
            {FINANCEMENT_BAREMES_DISCLAIMER}
          </p>
        </div>
      </section>

      <section className={FF_SECTION} aria-labelledby="opco-ep-detail-heading">
        <div className={FF_SECTION_INNER}>
          <h2 id="opco-ep-detail-heading" className={`${FF_H2} !text-left`}>
            {SITE_FINANCEMENT.opcoEp.nom} — cabinets d’architecture
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#64748B]">
            Les salariés d’une entreprise d’architecture (IDCC {ep.idcc}) relèvent en principe de
            l’{SITE_FINANCEMENT.opcoEp.nom}. Au {FINANCEMENT_FORMATION_DATE_VERIFICATION_LABEL}, la
            fiche officielle affiche encore
            les critères 2026, mis à jour le {ep.miseAJour}. Les critères 2027 ne sont pas publiés.
            Un architecte non salarié relève en général d’un autre fonds que l’OPCO des salariés.
          </p>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#D7E5F7]">
            <table className="min-w-full text-left text-sm">
              <caption className="sr-only">
                Critères OPCO EP 2026 encore affichés pour les entreprises d’architecture
              </caption>
              <thead>
                <tr className="border-b border-[#D7E5F7] bg-[#F2F2F2]">
                  <th scope="col" className="px-4 py-3 font-semibold text-[#081943]">
                    Effectif
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-[#081943]">
                    Plafond annuel entreprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D7E5F7] bg-white text-[#475569]">
                <tr>
                  <td className="px-4 py-3">Moins de 11 salariés</td>
                  <td className="px-4 py-3 font-medium text-[#081943]">
                    {euro(ep.plafondAnnuelMoins11Ht)} HT
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">11 à 49 salariés</td>
                  <td className="px-4 py-3 font-medium text-[#081943]">
                    {euro(ep.plafondAnnuel11a49Ht)} HT
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">50 à 74 salariés</td>
                  <td className="px-4 py-3 font-medium text-[#081943]">
                    {euro(ep.plafondAnnuel50a74Ht)} HT
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">75 salariés et plus</td>
                  <td className="px-4 py-3 font-medium text-[#081943]">
                    {euro(ep.plafondAnnuel75PlusHt)} HT
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569] md:text-base">
            <li>Durée minimale d’une action : {ep.dureeMinimaleHeures} h.</li>
            <li>
              Actions prioritaires de branche : jusqu’à {ep.prioritaire.dureeMaxHeures} h,{' '}
              {euro(ep.prioritaire.coutHoraireHt)} HT / h. Salaires{' '}
              {euro(ep.prioritaire.salairesMoins11Ht)} HT / h, uniquement sous 11 salariés.
            </li>
            <li>
              Cœur de métier, y compris BIM et logiciels CAO/DAO : jusqu’à{' '}
              {ep.coeurMetier.dureeMaxHeures} h, {euro(ep.coeurMetier.coutHoraireHt)} HT / h. Salaires{' '}
              {euro(ep.coeurMetier.salairesMoins11Ht)} HT / h, uniquement sous 11 salariés.
            </li>
            <li>
              Formations transverses : jusqu’à {ep.transverse.dureeMaxHeures} h,{' '}
              {euro(ep.transverse.coutHoraireHt)} HT / h. Pas de frais annexes ni de salaires sur ce
              poste.
            </li>
            <li>
              Entreprises de 50 salariés et plus : financement sur fonds conventionnels et/ou
              versements volontaires, selon la fiche.
            </li>
            <li>
              La fiche liste des intitulés de formation, dont des thèmes liés à l’IA. Le classement
              d’une session OFC (prioritaire, cœur de métier ou transverse) est décidé par l’OPCO EP,
              pas par l’organisme.
            </li>
          </ul>
          <p className="mt-4 text-sm">
            <SourceLink href={FINANCEMENT_SOURCES.opcoEpArchitecture}>
              Critères entreprises d’architecture
            </SourceLink>
            {' · '}
            <SourceLink href={FINANCEMENT_SOURCES.opcoEpCriteres}>
              Sélecteur des critères OPCO EP
            </SourceLink>
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#64748B]">
            {FINANCEMENT_BAREMES_DISCLAIMER}
          </p>
        </div>
      </section>

      <section className="bg-[#F2F2F2] py-12 md:py-14" aria-labelledby="process-opco-heading">
        <div className={FF_SECTION_INNER}>
          <h2 id="process-opco-heading" className={FF_H2}>
            Processus de demande sur les sites OPCO
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#64748B] md:text-base">
            L’entreprise dépose elle-même la demande. OFC fournit le devis, le programme et, après la
            session, les justificatifs. {SITE_PAYMENT_COPY.subrogationOpco}
          </p>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <article className="rounded-2xl border border-[#D7E5F7] bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#081943]">
                {SITE_FINANCEMENT.opcoBtp.nom}
              </h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
                <li>
                  Lire les{' '}
                  <SourceLink href={FINANCEMENT_SOURCES.constructysConditions}>
                    conditions de prise en charge
                  </SourceLink>{' '}
                  et les{' '}
                  <SourceLink href={FINANCEMENT_SOURCES.constructysModalites2027}>
                    modalités 2027
                  </SourceLink>
                  .
                </li>
                <li>
                  Déposer le dossier complet sur{' '}
                  <SourceLink href={FINANCEMENT_SOURCES.constructysEgestion}>eGestion</SourceLink>, au
                  moins {jours} jours calendaires avant le début. eGestion est la voie de
                  transmission indiquée par Constructys.
                </li>
                <li>
                  Joindre la demande signée et le programme. Indiquer aussi, le cas échéant, les
                  rémunérations et les frais annexes.
                </li>
                <li>
                  Un dossier reçu après ce délai, ou après le début de la formation, n’est pas
                  financé.
                </li>
                <li>
                  Après accord, l’entreprise règle OFC puis demande le remboursement selon l’accord,
                  sauf accord écrit d’OFC sur un autre circuit.
                </li>
              </ol>
              <p className="mt-4 text-sm">
                <SourceLink href={FINANCEMENT_SOURCES.constructysProcess}>
                  Modalités et demandes de prise en charge
                </SourceLink>
              </p>
            </article>

            <article className="rounded-2xl border border-[#D7E5F7] bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#081943]">
                {SITE_FINANCEMENT.opcoMoe.nom}
              </h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
                <li>
                  Afficher les critères de sa branche sur le{' '}
                  <SourceLink href={FINANCEMENT_SOURCES.atlasCriteres}>site Atlas</SourceLink>, en
                  renseignant l’effectif.
                </li>
                <li>
                  Déposer la demande sur myAtlas Entreprise, rubrique « Dossiers/Contrats », avant le
                  début. Pour les économistes, le critère 2026 affiché est d’une semaine avant.
                </li>
                <li>Atlas instruit le dossier : accord, refus ou pièces complémentaires.</li>
                <li>
                  Sans subrogation, l’entreprise règle la facture HT puis demande le remboursement
                  dans myAtlas, avec la facture et le certificat de réalisation.
                </li>
                <li>
                  Atlas peut proposer la subrogation sur le plan des moins de 50 salariés. OFC ne la
                  pratique pas, sauf accord écrit.
                </li>
              </ol>
              <p className="mt-4 text-sm">
                <SourceLink href={FINANCEMENT_SOURCES.atlasPlan}>
                  Plan de développement des compétences Atlas
                </SourceLink>
                {' · '}
                <SourceLink href={FINANCEMENT_SOURCES.atlasReglement}>
                  Conditions de règlement
                </SourceLink>
              </p>
            </article>

            <article className="rounded-2xl border border-[#D7E5F7] bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#081943]">
                {SITE_FINANCEMENT.opcoEp.nom}
              </h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
                <li>
                  Choisir la branche « Entreprises d’architecture » sur les{' '}
                  <SourceLink href={FINANCEMENT_SOURCES.opcoEpCriteres}>
                    critères de financement
                  </SourceLink>
                  .
                </li>
                <li>
                  Déposer la demande sur{' '}
                  <SourceLink href={FINANCEMENT_SOURCES.opcoEpServices}>
                    Mes services en ligne
                  </SourceLink>
                  , menu « Demander un financement », action individuelle, avec le devis.
                </li>
                <li>
                  Pour obtenir une réponse avant le départ en formation, OPCO EP demande un dépôt{' '}
                  {ep.depotGarantieReponse}.
                </li>
                <li>
                  Suivre l’accord dans « Mes financements », puis demander le remboursement après la
                  formation, menu « Demander un remboursement ».
                </li>
              </ol>
              <p className="mt-4 text-sm">
                <SourceLink href={FINANCEMENT_SOURCES.opcoEpFinancer}>
                  Financer mes projets
                </SourceLink>
                {' · '}
                <SourceLink href={FINANCEMENT_SOURCES.opcoEpContact}>FAQ OPCO EP</SourceLink>
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
