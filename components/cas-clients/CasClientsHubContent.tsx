import Link from 'next/link';
import { EnBref } from '@/app/components/EnBref';
import { CtaVisio } from '@/components/CtaVisio';
import { EtudeCasHubCard } from '@/components/etudes-de-cas/EtudeCasHubCard';
import {
  CAS_CLIENTS_HUB,
  casClientByline,
  getCasClientsHubRows,
} from '@/lib/cas-clients';
import { ETUDES_DE_CAS_HUB_CARDS } from '@/lib/etudes-de-cas-hub';
import { OFC_TYPE_HERO, OFC_TYPE_H2, OFC_LINK, OFC_TYPE_LEAD } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

const HERO = ofcSectionClasses({
  tone: 'white',
  size: 'compact',
  mesh: true,
  divide: false,
});

export function CasClientsHubContent() {
  const rows = getCasClientsHubRows();

  return (
    <div>
      <section
        className={`${HERO} scroll-mt-[var(--site-header-height)]`}
        aria-labelledby="cas-clients-h1"
      >
        <div className={`${OFC_SECTION_INNER} max-w-4xl`}>
          <h1 id="cas-clients-h1" className={`${OFC_TYPE_HERO} max-w-3xl`}>
            {CAS_CLIENTS_HUB.h1}
          </h1>
          <p className="mt-3 text-sm text-slate-500">{casClientByline(CAS_CLIENTS_HUB.dateModified)}</p>
          <EnBref text={CAS_CLIENTS_HUB.enBref} className="mt-6" />
        </div>
      </section>

      <section className={OFC_SEC.muted} aria-labelledby="cas-clients-tableau-titre">
        <div className={`${OFC_SECTION_INNER} max-w-5xl`}>
          <h2 id="cas-clients-tableau-titre" className={OFC_TYPE_H2}>
            Les cas clients par métier
          </h2>
          <p className={`mt-3 max-w-3xl ${OFC_TYPE_LEAD}`}>
            Interventions anonymisées (secteur + département) en présentiel en Île-de-France. Chaque
            fiche suit la même analyse : profil &amp; contexte, problématique, solution IA déployée,
            résultats opérationnels.
          </p>
          <div className="mt-8 overflow-x-auto rounded-[8px] border border-slate-200/90 bg-white">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F2F2F2] text-xs font-semibold uppercase tracking-wide text-slate-600">
                  <th scope="col" className="px-4 py-3">
                    Métier
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Besoin principal
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Format
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Fiche
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.slug} className="border-b border-slate-100 last:border-0">
                    <td className="px-4 py-3.5 font-medium text-slate-900">{row.metier}</td>
                    <td className="px-4 py-3.5 text-slate-600">{row.besoinPrincipal}</td>
                    <td className="px-4 py-3.5 text-slate-600">{row.format}</td>
                    <td className="px-4 py-3.5">
                      <Link href={row.href} className={OFC_LINK}>
                        Voir le cas
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={OFC_SEC.white} aria-labelledby="cas-clients-etudes-titre">
        <div className={`${OFC_SECTION_INNER} max-w-[75rem]`}>
          <h2 id="cas-clients-etudes-titre" className={OFC_TYPE_H2}>
            Études de cas détaillées
          </h2>
          <p className={`mt-3 max-w-3xl ${OFC_TYPE_LEAD}`}>
            Retours terrain documentés : méthode, étapes et limites observées — FFB &amp; CSFE,
            compte rendu de chantier avec l&apos;IA.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
            {ETUDES_DE_CAS_HUB_CARDS.map((etude) => (
              <EtudeCasHubCard key={etude.href} etude={etude} headingLevel="h3" />
            ))}
          </div>
        </div>
      </section>

      <section className={OFC_SEC.muted} aria-labelledby="cas-clients-commun-titre">
        <div className={`${OFC_SECTION_INNER} max-w-4xl`}>
          <h2 id="cas-clients-commun-titre" className={OFC_TYPE_H2}>
            Ce que ces cas ont en commun
          </h2>
          <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-relaxed text-slate-700">
            {CAS_CLIENTS_HUB.pointsCommuns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={OFC_SEC.whiteCompact} aria-labelledby="cas-clients-cta-titre">
        <div className={`${OFC_SECTION_INNER} max-w-4xl`}>
          <div className="rounded-[8px] border border-slate-200/90 bg-[#F2F2F2] px-6 py-8 text-center sm:px-8">
            <h2 id="cas-clients-cta-titre" className="font-display text-xl font-bold text-slate-900 md:text-2xl">
              Votre entreprise a un besoin similaire ?
            </h2>
            <div className="mt-6 flex justify-center">
              <CtaVisio src={CAS_CLIENTS_HUB.ctaSrc} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
