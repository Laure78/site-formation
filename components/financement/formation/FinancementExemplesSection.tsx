import { getFinancementFormationExemplesCalcules } from '@/lib/financement-formation-exemples';
import { chargerContexteOpcoPecPublic } from '@/lib/opco-pec/store';
import { FF_CARD, FF_H2, FF_SECTION, FF_SECTION_INNER } from '@/lib/financement-formation-ui';
import { formatEuroHtFromCentimes } from '@/lib/simulateur-cout/money';
import { SIMULATEUR_OPCO_MENTION } from '@/lib/simulateur-cout/copy';

export async function FinancementExemplesSection() {
  const contexte = await chargerContexteOpcoPecPublic();
  const exemples = getFinancementFormationExemplesCalcules(new Date(), contexte);

  return (
    <section className={FF_SECTION} aria-labelledby="exemples-financement-heading">
      <div className={FF_SECTION_INNER}>
        <h2 id="exemples-financement-heading" className={FF_H2}>
          Trois exemples de reste à charge
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#64748B] md:text-base">
          Montants calculés par le même moteur que le simulateur, budget OPCO déjà utilisé à 0.
          Sous réserve d’accord de votre OPCO.
        </p>
        <ul className="mt-8 grid gap-5 lg:grid-cols-3">
          {exemples.map((exemple) => {
            const { resultat } = exemple;
            const tarif =
              resultat.budgetCentimes != null
                ? formatEuroHtFromCentimes(resultat.budgetCentimes)
                : 'Sur devis';
            const aide =
              resultat.aide.aideCentimes != null
                ? formatEuroHtFromCentimes(resultat.aide.aideCentimes)
                : (resultat.aide.message ?? 'Non estimée');
            const reste =
              resultat.aide.resteAChargeAConfirmer
                ? 'À confirmer avec votre OPCO'
                : resultat.aide.resteAChargeCentimes != null
                  ? formatEuroHtFromCentimes(resultat.aide.resteAChargeCentimes)
                  : 'Non estimé';

            return (
              <li key={exemple.id}>
                <article className={FF_CARD}>
                  <h3 className="font-display text-base font-bold text-[#081943]">{exemple.titre}</h3>
                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-baseline justify-between gap-3 border-b border-[#D7E5F7] pb-2">
                      <dt className="text-[#64748B]">Tarif</dt>
                      <dd className="font-semibold text-[#081943]">{tarif}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 border-b border-[#D7E5F7] pb-2">
                      <dt className="text-[#64748B]">Aide estimée</dt>
                      <dd className="font-semibold text-[#081943]">{aide}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-[#64748B]">Reste à charge</dt>
                      <dd className="font-semibold text-[#377CF3]">{reste}</dd>
                    </div>
                  </dl>
                  {resultat.aide.formule ? (
                    <p className="mt-4 text-xs leading-relaxed text-[#64748B]">{resultat.aide.formule}</p>
                  ) : null}
                </article>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-center text-xs leading-relaxed text-[#64748B]">{SIMULATEUR_OPCO_MENTION}</p>
      </div>
    </section>
  );
}
