import { ExternalLinkAnchor } from '@/components/ExternalLink';
import {
  ATLAS_CRITERES_AFFICHES,
  CONSTRUCTYS_2027,
  FINANCEMENT_FORMATION_DATE_VERIFICATION_LABEL,
  FINANCEMENT_SOURCES,
} from '@/lib/financement-formation-baremes';
import { messageCriteresEnAttente } from '@/lib/opco-pec/copy';
import { chargerContexteOpcoPecPublic } from '@/lib/opco-pec/store';
import { FF_CARD, FF_H2, FF_SECTION, FF_SECTION_INNER } from '@/lib/financement-formation-ui';
import { formatNumberFr } from '@/lib/format-number-fr';
import { SITE_FINANCEMENT } from '@/lib/site-config';

function euro(value: number): string {
  return `${formatNumberFr(value)} €`;
}

function cartes(atlas2026Valide: boolean) {
  return [
    {
      titre: 'Quel OPCO ?',
      texte: `Bâtiment et travaux publics : ${SITE_FINANCEMENT.opcoBtp.nom}. Bureaux d’études (IDCC 1486) et économistes de la construction (IDCC 3213) : ${SITE_FINANCEMENT.opcoMoe.nom}.`,
    },
    {
      titre: 'Quels plafonds ?',
      texte: atlas2026Valide
        ? `Constructys, barème ${CONSTRUCTYS_2027.annee} (formations démarrant dès le ${CONSTRUCTYS_2027.applicableDes}), sous réserve d’accord de votre OPCO. Bâtiment : ${euro(CONSTRUCTYS_2027.batiment.moins11.plafondHoraireHt)} HT/h/stagiaire sous 11 salariés (intra ${euro(CONSTRUCTYS_2027.batiment.moins11.plafondIntraGroupeHeureHt)} HT/h/groupe) ; ${euro(CONSTRUCTYS_2027.batiment.de11aMoins50.plafondHoraireHt)} HT/h/stagiaire de 11 à 49 salariés (intra ${euro(CONSTRUCTYS_2027.batiment.de11aMoins50.plafondIntraGroupeHeureHt)} HT/h/groupe). Travaux publics, moins de 50 salariés : ${euro(CONSTRUCTYS_2027.travauxPublics.plafondHoraireHt)} HT/h/stagiaire, budget annuel ${euro(CONSTRUCTYS_2027.travauxPublics.budgetAnnuelMoins50Ht)} HT, ${euro(CONSTRUCTYS_2027.travauxPublics.budgetAnnuelApldHt)} HT si APLD-R. Atlas, barème ${ATLAS_CRITERES_AFFICHES.millesime} (critères 2027 à confirmer) : bureaux d’études ${euro(ATLAS_CRITERES_AFFICHES.bureauxEtudes.moins11PlafondAnnuelHt)} HT/an sous 11 salariés, ${euro(ATLAS_CRITERES_AFFICHES.bureauxEtudes.de11a49PlafondAnnuelHt)} HT/an de 11 à 49. Économistes : ${euro(ATLAS_CRITERES_AFFICHES.economistes.plafondHoraireNonPrioritaireHt)} HT/h/stagiaire, budgets annuels selon l’effectif.`
        : `Constructys, barème ${CONSTRUCTYS_2027.annee} (formations démarrant dès le ${CONSTRUCTYS_2027.applicableDes}), sous réserve d’accord de votre OPCO. Bâtiment : ${euro(CONSTRUCTYS_2027.batiment.moins11.plafondHoraireHt)} HT/h/stagiaire sous 11 salariés (intra ${euro(CONSTRUCTYS_2027.batiment.moins11.plafondIntraGroupeHeureHt)} HT/h/groupe) ; ${euro(CONSTRUCTYS_2027.batiment.de11aMoins50.plafondHoraireHt)} HT/h/stagiaire de 11 à 49 salariés (intra ${euro(CONSTRUCTYS_2027.batiment.de11aMoins50.plafondIntraGroupeHeureHt)} HT/h/groupe). Travaux publics, moins de 50 salariés : ${euro(CONSTRUCTYS_2027.travauxPublics.plafondHoraireHt)} HT/h/stagiaire, budget annuel ${euro(CONSTRUCTYS_2027.travauxPublics.budgetAnnuelMoins50Ht)} HT, ${euro(CONSTRUCTYS_2027.travauxPublics.budgetAnnuelApldHt)} HT si APLD-R. Atlas : ${messageCriteresEnAttente(2027)}.`,
    },
    {
      titre: 'Quel délai ?',
      texte: `Constructys : dossier complet via eGestion au moins ${SITE_FINANCEMENT.constructysDepotJoursCalendairesAvant} jours calendaires avant le début de la formation. Atlas, bureaux d’études : dépôt avant le début. Atlas, économistes : au moins une semaine avant.`,
    },
  ] as const;
}

export async function FinancementEssentiel30sSection() {
  const { reglage } = await chargerContexteOpcoPecPublic();
  const CARTES = cartes(reglage.atlas2026Valide);
  return (
    <section className={FF_SECTION} aria-labelledby="essentiel-30s-heading">
      <div className={FF_SECTION_INNER}>
        <h2 id="essentiel-30s-heading" className={FF_H2}>
          L’essentiel en 30 secondes
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#64748B] md:text-base">
          OPCO, plafonds et délai de dépôt. Montants indicatifs, sous réserve d’accord de votre OPCO.
        </p>
        <ul className="mt-8 grid gap-5 lg:grid-cols-3">
          {CARTES.map((carte) => (
            <li key={carte.titre}>
              <article className={FF_CARD}>
                <h3 className="font-display text-lg font-bold text-[#081943]">{carte.titre}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{carte.texte}</p>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-xs leading-relaxed text-[#64748B] md:text-sm">
          Barèmes vérifiés le {FINANCEMENT_FORMATION_DATE_VERIFICATION_LABEL}. Sources :{' '}
          <ExternalLinkAnchor href={FINANCEMENT_SOURCES.constructysModalites2027}>
            modalités Constructys 2027
          </ExternalLinkAnchor>
          {' · '}
          <ExternalLinkAnchor href={FINANCEMENT_SOURCES.atlasBureauxEtudes}>
            critères bureaux d’études Atlas
          </ExternalLinkAnchor>
          {' · '}
          <ExternalLinkAnchor href={FINANCEMENT_SOURCES.atlasEconomistes}>
            critères économistes Atlas
          </ExternalLinkAnchor>
          . Sous réserve d’accord de votre OPCO.
        </p>
      </div>
    </section>
  );
}
