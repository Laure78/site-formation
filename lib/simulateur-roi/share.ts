import { formatEuro, formatHeures, formatMois, formatPourcent } from '@/lib/simulateur-roi/format';
import { SIMULATEUR_ROI_DISCLAIMER, SIMULATEUR_ROI_PATH } from '@/lib/simulateur-roi/copy';
import type { RoiResultat, RoiSaisie } from '@/lib/simulateur-roi/types';
import { SITE } from '@/lib/site-config';

const ORIGIN = 'https://www.laureolivie.fr';

export function buildRoiShareText(saisie: RoiSaisie, resultat: RoiResultat): string {
  const i = resultat.indicateurs;
  return [
    'Estimation ROI — formation IA BTP (simulation indicative)',
    '',
    `Mode : ${saisie.mode === 'rapide' ? 'rapide' : 'détaillé'}`,
    saisie.exempleFictif ? 'Données : exemple pédagogique fictif.' : 'Données : hypothèses saisies par l’utilisateur.',
    '',
    `Temps potentiellement libéré : ${formatHeures(i.heuresAnnuelles)} / an`,
    `Valorisation théorique du temps : ${formatEuro(i.valorisationCentimes)}`,
    `Investissement initial net : ${formatEuro(i.investissementInitialNetCentimes)}`,
    `Coûts récurrents annuels : ${formatEuro(i.coutsRecurrentsAnnuelsCentimes)}`,
    `Coût total année 1 : ${formatEuro(i.coutTotalAnnee1Centimes)}`,
    `Valeur nette théorique : ${formatEuro(i.valeurNetteCentimes)}`,
    `ROI économique théorique : ${formatPourcent(i.roiPourcent)}`,
    `Délai d’équilibre théorique : ${i.delaiEquilibreMois == null ? i.delaiEquilibreLibelle : formatMois(i.delaiEquilibreMois)}`,
    '',
    'Une heure libérée n’est pas une économie de trésorerie.',
    SIMULATEUR_ROI_DISCLAIMER,
    '',
    `Outil : ${ORIGIN}${SIMULATEUR_ROI_PATH}`,
    `Organisme : ${SITE.marque} — ${SITE.raisonSociale}`,
    `${SITE.contact.email} · ${SITE.contact.tel}`,
  ].join('\n');
}

export function buildRoiMailto(saisie: RoiSaisie, resultat: RoiResultat): string {
  const subject = encodeURIComponent('Estimation ROI formation IA BTP — simulation indicative');
  const body = encodeURIComponent(buildRoiShareText(saisie, resultat));
  return `mailto:?subject=${subject}&body=${body}`;
}
