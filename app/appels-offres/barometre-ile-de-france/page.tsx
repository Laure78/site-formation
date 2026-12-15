import Link from 'next/link';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { aoPathBarometre, aoPathHub } from '@/lib/ao';
import { listAvis } from '@/lib/ao/queries';
import { AO_BAROMETRE_MIN_SAMPLE, computeBarometreIdf } from '@/lib/ao/stats';
import { formatDateFr } from '@/lib/ao/display';
import { AO_IDF_LABELS, type AoIdfDepartement } from '@/lib/ao/constants';
import { buildMetadata } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

export const revalidate = 43200; // 12 h ISR

export const metadata = buildMetadata({
  title: 'Baromètre marchés publics BTP IDF',
  description:
    'Baromètre des marchés publics BTP attribués en Île-de-France d’après les DECP (data.gouv.fr) — médiane, départements et limites méthodologiques.',
  descriptionFinal: true,
  path: aoPathBarometre(),
  openGraphType: 'website',
  // noindex tant que l’échantillon est insuffisant ou non validé éditorialement
  robots: { index: false, follow: true },
});

function euro(n: number | null): string {
  if (n == null) return 'Non calculé';
  return `${Math.round(n).toLocaleString('fr-FR')} € HT`;
}

export default async function BarometrePage() {
  const rows = await listAvis({ statut: 'attribue', limit: undefined });
  const baro = computeBarometreIdf(rows);

  return (
    <main className="bg-ofc-canvas">
      <section className="relative overflow-hidden border-b border-ofc-border bg-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(55,124,243,0.08),transparent_55%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl px-4 py-10 md:py-12">
          <p className="text-sm text-ofc-ink-subtle">
            <Link href={aoPathHub()} className={OFC_LINK}>
              Appels d&apos;offres
            </Link>
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ofc-accent">
            DECP · Île-de-France
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-ofc-ink md:text-[2.25rem] md:leading-tight">
            Baromètre des marchés publics BTP en Île-de-France
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ofc-ink-muted">
            Statistiques calculées uniquement à partir des marchés attribués (DECP). Ce n’est pas un
            compteur de consultations ouvertes. Page en noindex tant que la publication éditoriale
            n’est pas validée.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 md:py-10 space-y-8">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-ofc-border bg-white p-5">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-ofc-ink-subtle">
              Marchés attribués (échantillon)
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold tabular-nums text-ofc-ink">
              {baro.marchesAttribues}
            </dd>
          </div>
          <div className="rounded-2xl border border-ofc-border bg-white p-5">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-ofc-ink-subtle">
              Montant médian déclaré
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold tabular-nums text-ofc-ink">
              {baro.sampleOk ? euro(baro.montantMedianHt) : 'Données insuffisantes'}
            </dd>
          </div>
        </dl>

        {!baro.sampleOk ? (
          <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
            Échantillon insuffisant (N = {baro.sampleSize}, seuil = {AO_BAROMETRE_MIN_SAMPLE}). Aucune
            statistique médiane n’est publiée pour éviter des chiffres trompeurs. Les dernières
            données DECP valides restent consultables via le filtre « Marchés attribués » du hub.
          </p>
        ) : (
          <>
            <div className="overflow-hidden rounded-2xl border border-ofc-border bg-white">
              <h2 className="border-b border-ofc-border px-5 py-3 font-display text-lg font-bold text-ofc-ink">
                Répartition par département
              </h2>
              <table className="w-full text-left text-sm">
                <thead className="bg-ofc-canvas text-xs uppercase tracking-wide text-ofc-ink-subtle">
                  <tr>
                    <th className="px-5 py-2 font-semibold">Département</th>
                    <th className="px-5 py-2 font-semibold">Marchés</th>
                    <th className="px-5 py-2 font-semibold">Médiane</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ofc-border">
                  {baro.parDepartement.map((d) => (
                    <tr key={d.code}>
                      <td className="px-5 py-2.5 text-ofc-ink">
                        {d.code} — {AO_IDF_LABELS[d.code as AoIdfDepartement]}
                      </td>
                      <td className="px-5 py-2.5 tabular-nums">{d.count}</td>
                      <td className="px-5 py-2.5 tabular-nums">
                        {d.montantMedian != null ? euro(d.montantMedian) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {baro.tranchesMontant.length > 0 ? (
              <div className="rounded-2xl border border-ofc-border bg-white p-5">
                <h2 className="font-display text-lg font-bold text-ofc-ink">
                  Tranches de montants déclarés
                </h2>
                <ul className="mt-3 space-y-1 text-sm text-ofc-ink-muted">
                  {baro.tranchesMontant.map((t) => (
                    <li key={t.label} className="flex justify-between gap-4">
                      <span>{t.label}</span>
                      <span className="tabular-nums font-medium text-ofc-ink">{t.count}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </>
        )}

        <aside className="rounded-2xl border border-ofc-border bg-white p-5 text-sm text-ofc-ink-muted">
          <h2 className="font-display text-base font-bold text-ofc-ink">Méthode</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong className="font-medium text-ofc-ink">Période :</strong> {baro.periodeLabel}
            </li>
            <li>
              <strong className="font-medium text-ofc-ink">Périmètre :</strong> {baro.perimetre}
            </li>
            <li>
              <strong className="font-medium text-ofc-ink">Source :</strong> {baro.source}
            </li>
            <li>
              <strong className="font-medium text-ofc-ink">Unité :</strong> nombre de marchés
              attribués (avis DECP distincts) · montants en € HT déclarés
            </li>
            <li>
              <strong className="font-medium text-ofc-ink">Mise à jour :</strong>{' '}
              {baro.updatedAt ? formatDateFr(baro.updatedAt) : 'Non disponible'}
            </li>
          </ul>
          <h3 className="mt-4 font-semibold text-ofc-ink">Limites</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {baro.limites.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </aside>

        <AoClosingSection src="barometre-ao" />
      </section>
    </main>
  );
}
