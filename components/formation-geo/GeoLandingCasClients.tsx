import Link from 'next/link';
import type { CasClientHubCardView } from '@/lib/cas-clients-hub-presentation';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK, OFC_TYPE_H2, OFC_TYPE_LEAD } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type Props = {
  cards: readonly CasClientHubCardView[];
  showLocalisation: boolean;
};

export function GeoLandingCasClients({ cards, showLocalisation }: Props) {
  if (cards.length === 0) return null;

  return (
    <section className={OFC_SEC.white} aria-labelledby="geo-cas-clients-titre">
      <div className={OFC_SECTION_INNER}>
        <h2 id="geo-cas-clients-titre" className={OFC_TYPE_H2}>
          Cas clients — applications métier
        </h2>
        <p className={`mt-3 max-w-3xl ${OFC_TYPE_LEAD}`}>
          Sélection de cas anonymisés déjà publiés. Ils illustrent des métiers du BTP et de la
          maîtrise d’œuvre ; ils ne désignent pas une implantation dans la ville de cette page.
        </p>
        <ul className="mt-8 grid gap-4 lg:grid-cols-3">
          {cards.map((card) => (
            <li
              key={card.slug}
              className="flex h-full flex-col rounded-[8px] border border-[#DAE3F0] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)]"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                {card.secteur}
              </p>
              <h3 className="mt-2 font-display text-base font-bold text-[#0B1220]">{card.title}</h3>
              {showLocalisation && card.localisation ? (
                <p className="mt-1 text-xs font-medium text-slate-500">{card.localisation}</p>
              ) : null}
              <dl className="mt-4 flex-1 space-y-3 text-sm leading-relaxed text-[#42526B]">
                {card.problematique ? (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                      Problématique
                    </dt>
                    <dd className="mt-0.5">{card.problematique}</dd>
                  </div>
                ) : null}
                {card.solution ? (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                      Solution
                    </dt>
                    <dd className="mt-0.5">{card.solution}</dd>
                  </div>
                ) : null}
                {card.resultat ? (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                      Résultat
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0B1220]">{card.resultat}</dd>
                  </div>
                ) : null}
              </dl>
              <p className="mt-4">
                <Link href={card.href} className={OFC_LINK}>
                  Voir le cas client complet
                </Link>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href={LINKS.casClients} className={OFC_LINK}>
            Tous les cas clients formation IA BTP
          </Link>
        </p>
      </div>
    </section>
  );
}
