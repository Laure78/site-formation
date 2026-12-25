import Link from 'next/link';
import { CataloguePriceBadge } from '@/components/formations/CataloguePriceBadge';
import type { FormationCatalogueEntry } from '@/lib/formations-catalogue-display';
import {
  catalogueNiveauLabel,
  formationCatalogueVersionLine,
  sortFormationsCatalogue,
} from '@/lib/formations-catalogue-display';

export function FormationsComparisonTable({
  formations,
}: {
  formations: FormationCatalogueEntry[];
}) {
  const rows = sortFormationsCatalogue(formations);
  const count = formations.length;

  return (
    <section
      className="mt-16 scroll-mt-24"
      aria-labelledby="comparatif-formations-heading"
    >
      <div className="text-center">
        <h2
          id="comparatif-formations-heading"
          className="font-display text-2xl font-bold text-[#0F172A] sm:text-[32px]"
        >
          Comparez les {count} formations IA pour le BTP d&apos;un coup d&apos;œil
        </h2>
        <p className="mt-3 text-base text-[#64748B] sm:text-lg">
          Toutes — organisme certifié Qualiopi, formats 4 h, 7 h ou 14 h, intra (dans vos locaux) ou en session collective,
          exclusivement en présentiel. Sessions collectives au 61 rue de Lyon, 75012 Paris ; intra dans vos locaux en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. Financement partiel possible selon éligibilité.
        </p>
      </div>

      <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-[#E2E8F0] md:block">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-[#377CF3] text-white">
              <th className="px-[18px] py-[14px] text-[14px] font-semibold uppercase tracking-wide first:rounded-tl-2xl">
                Niveau
              </th>
              <th className="px-[18px] py-[14px] text-[14px] font-semibold uppercase tracking-wide">Formation</th>
              <th className="px-[18px] py-[14px] text-[14px] font-semibold uppercase tracking-wide">Niveau</th>
              <th className="px-[18px] py-[14px] text-[14px] font-semibold uppercase tracking-wide">Public</th>
              <th className="px-[18px] py-[14px] text-[14px] font-semibold uppercase tracking-wide">Durée</th>
              <th className="px-[18px] py-[14px] text-[14px] font-semibold uppercase tracking-wide">Forfait session HT</th>
              <th className="px-[18px] py-[14px] text-[14px] font-semibold uppercase tracking-wide last:rounded-tr-2xl">
                Cas d&apos;usage
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.ref}
                className={`transition-colors duration-200 hover:bg-[#EFF6FF] ${
                  i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'
                }`}
              >
                <td className="px-[18px] py-3 align-top">
                  <span className="inline-block rounded-md bg-[#EFF6FF] px-2 py-0.5 text-xs font-bold text-[#1E40AF]">
                    {catalogueNiveauLabel(row.ref)}
                  </span>
                </td>
                <td className="px-[18px] py-3 align-top font-medium text-[#0F172A]">
                  <Link href={row.href} className="underline-offset-2 hover:text-[#377CF3] hover:underline">
                    {row.title}
                  </Link>
                  <span className="mt-0.5 block text-xs font-normal text-[#64748B]">
                    {formationCatalogueVersionLine(row)}
                  </span>
                </td>
                <td className="px-[18px] py-3 align-top">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      row.level === 'DÉBUTANT'
                        ? 'bg-[#D1FAE5] text-[#047857]'
                        : 'bg-[#FED7AA] text-[#C2410C]'
                    }`}
                  >
                    {catalogueNiveauLabel(row.ref)}
                  </span>
                </td>
                <td className="px-[18px] py-3 align-top text-[#64748B]">{row.comparatif.publicLabel}</td>
                <td className="px-[18px] py-3 align-top text-[#334155]">{row.duree}</td>
                <td className="px-[18px] py-3 align-top">
                  <CataloguePriceBadge
                level={row.level}
                duree={row.duree}
                variant="pill"
              />
                </td>
                <td className="px-[18px] py-3 align-top text-[#64748B]">{row.comparatif.casUsage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 space-y-4 md:hidden">
        {rows.map((row) => (
          <div
            key={row.ref}
            className="rounded-xl border border-[#E2E8F0] bg-white p-4 text-sm shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block rounded-md bg-[#EFF6FF] px-2 py-0.5 text-xs font-bold text-[#1E40AF]">
                {catalogueNiveauLabel(row.ref)}
              </span>
              <CataloguePriceBadge level={row.level} duree={row.duree} variant="pill" />
            </div>
            <h3 className="mt-3 font-display text-base font-semibold text-[#0F172A]">
              <Link href={row.href} className="hover:text-[#377CF3] hover:underline">
                {row.title}
              </Link>
              <span className="mt-0.5 block text-xs font-normal text-[#64748B]">
                {formationCatalogueVersionLine(row)}
              </span>
            </h3>
            <p className="mt-2 text-[#64748B]">
              <span className="font-medium text-[#334155]">Niveau : </span>
              <span
                className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                  row.level === 'DÉBUTANT'
                    ? 'bg-[#D1FAE5] text-[#047857]'
                    : 'bg-[#FED7AA] text-[#C2410C]'
                }`}
              >
                {catalogueNiveauLabel(row.ref)}
              </span>
              <span className="font-medium text-[#334155]"> · Durée : </span>
              {row.duree}
            </p>
            <p className="mt-2 text-[#64748B]">
              <span className="font-medium text-[#334155]">Public : </span>
              {row.comparatif.publicLabel}
            </p>
            <p className="mt-2 text-[#64748B]">
              <span className="font-medium text-[#334155]">Cas d&apos;usage : </span>
              {row.comparatif.casUsage}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
