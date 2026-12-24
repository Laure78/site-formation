import { CONSTRUCTYS_2027 } from '@/lib/financement-formation-baremes';
import { formatNumberFr } from '@/lib/format-number-fr';
import { ventilerAcompteSolde } from '@/lib/paiement-acompte';
import { SITE_PAIEMENT, SITE_TARIFS } from '@/lib/site-config';

const DUREE_EXEMPLE_HEURES = 7;
const PARTICIPANTS_EXEMPLE = 5;

function eurosHt(montant: number): string {
  return `${formatNumberFr(montant)} € HT`;
}

/** Exemple 7 h / 5 participants — tarifs et plafonds lus dans les sources centrales. */
export function ExempleRemboursementConstructys() {
  const tarifParticipant = SITE_TARIFS.participant4hNiveau2;
  const prix = tarifParticipant * PARTICIPANTS_EXEMPLE;
  const { acompte, solde } = ventilerAcompteSolde(prix);
  const plafondHoraireGroupe = CONSTRUCTYS_2027.batiment.moins11.plafondIntraGroupeHeureHt;
  const plafondHoraireStagiaire = CONSTRUCTYS_2027.batiment.moins11.plafondHoraireHt;
  const plafondGroupe = plafondHoraireGroupe * DUREE_EXEMPLE_HEURES;
  const plafondStagiaires = plafondHoraireStagiaire * DUREE_EXEMPLE_HEURES * PARTICIPANTS_EXEMPLE;
  const plafondRetenu = Math.min(plafondGroupe, plafondStagiaires, prix);
  const resteACharge = prix - plafondRetenu;

  return (
    <div className="mt-4 space-y-3 text-slate-700 leading-relaxed">
      <p>
        Entreprise du bâtiment de moins de 11 salariés, formation intra de {DUREE_EXEMPLE_HEURES} h,{' '}
        {PARTICIPANTS_EXEMPLE} participants, à partir du {CONSTRUCTYS_2027.applicableDes}.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          Prix de la formation : {eurosHt(prix)} ({PARTICIPANTS_EXEMPLE} × {formatNumberFr(tarifParticipant)}{' '}
          € HT, tarif catalogue 7 h).
        </li>
        <li>
          Acompte de {SITE_PAIEMENT.tauxAcomptePourcent} % : {eurosHt(acompte)}.
        </li>
        <li>Solde après la formation : {eurosHt(solde)}.</li>
        <li>
          Plafond Constructys : {eurosHt(plafondRetenu)} ({formatNumberFr(plafondHoraireGroupe)} € HT par
          heure et par groupe, pendant {DUREE_EXEMPLE_HEURES} h).
        </li>
        <li>Reste à charge minimum : {eurosHt(resteACharge)}.</li>
      </ul>
      <p>
        Exemple indicatif. Le plafond n&apos;est pas un montant accordé. Seul l&apos;accord écrit de
        Constructys fixe la prise en charge.
      </p>
    </div>
  );
}

/** Tableau des plafonds Bâtiment 2027 — source `CONSTRUCTYS_2027`. */
export function PlafondsConstructys2027Tableau() {
  const moins11 = CONSTRUCTYS_2027.batiment.moins11;
  const pme = CONSTRUCTYS_2027.batiment.de11aMoins50;

  return (
    <div className="mt-4 space-y-4 text-slate-700 leading-relaxed">
      <p>
        Montants publiés pour le plan de développement des compétences Bâtiment, applicables aux
        actions qui démarrent à partir du {CONSTRUCTYS_2027.applicableDes}. Ils peuvent évoluer.
        Confirmez-les au moment du dépôt.
      </p>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-[640px] w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-50 text-slate-800">
            <tr>
              <th className="px-3 py-2 font-semibold md:px-4 md:py-3">Effectif</th>
              <th className="px-3 py-2 font-semibold md:px-4 md:py-3">Plafond horaire pédagogique</th>
              <th className="px-3 py-2 font-semibold md:px-4 md:py-3">Plafond intra / groupe</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-t border-slate-100 px-3 py-2 md:px-4 md:py-3">Moins de 11 salariés</td>
              <td className="border-t border-slate-100 px-3 py-2 md:px-4 md:py-3">
                {formatNumberFr(moins11.plafondHoraireHt)} € HT / h / stagiaire
              </td>
              <td className="border-t border-slate-100 px-3 py-2 md:px-4 md:py-3">
                {formatNumberFr(moins11.plafondIntraGroupeHeureHt)} € HT / h / groupe
              </td>
            </tr>
            <tr>
              <td className="border-t border-slate-100 px-3 py-2 md:px-4 md:py-3">
                11 à moins de 50 salariés
              </td>
              <td className="border-t border-slate-100 px-3 py-2 md:px-4 md:py-3">
                {formatNumberFr(pme.plafondHoraireHt)} € HT / h / stagiaire
              </td>
              <td className="border-t border-slate-100 px-3 py-2 md:px-4 md:py-3">
                {formatNumberFr(pme.plafondIntraGroupeHeureHt)} € HT / h / groupe
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Frais de salaires, Bâtiment {CONSTRUCTYS_2027.annee} : {formatNumberFr(moins11.salairesHeureHt)} €
        HT / h / stagiaire sous 11 salariés. De 11 à moins de 50 salariés,{' '}
        {formatNumberFr(pme.salairesQualifianteHeureHt)} € HT / h uniquement pour une action
        qualifiante, ou {formatNumberFr(pme.salairesCertifiantOuAfestHeureHt)} € HT / h pour une action
        certifiante RNCP de création, reprise, transmission ou gestion, ou pour les heures en AFEST.
        Une formation IA courte non qualifiante n&apos;ouvre pas ce poste de{' '}
        {formatNumberFr(pme.salairesQualifianteHeureHt)} € HT / h.
      </p>
    </div>
  );
}
