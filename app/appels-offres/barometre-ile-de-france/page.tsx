import Link from 'next/link';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { aoPathBarometre, aoPathHub } from '@/lib/ao';
import { buildMetadata } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

export const revalidate = 43200; // 12 h ISR

export const metadata = buildMetadata({
  title: 'Baromètre marchés publics BTP IDF',
  description:
    'Baromètre des marchés publics BTP en Île-de-France d’après les DECP (data.gouv.fr) — page en cours de calcul, chiffres à valider avant publication.',
  descriptionFinal: true,
  path: aoPathBarometre(),
  openGraphType: 'website',
  robots: { index: false, follow: true },
});

/**
 * Stub indexable plus tard (prompt 7) : chiffres DECP à présenter bruts avant mise en page.
 * noindex tant que les indicateurs n’ont pas été validés.
 */
export default function BarometrePage() {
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
            Baromètre 2026 des marchés publics BTP en Île-de-France
          </h1>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-8 md:py-10">
        <p className="text-sm leading-relaxed text-ofc-ink-muted">
          Cette page est volontairement en attente : aucun chiffre n’est écrit en dur. Dès que
          l’import DECP et le calcul (`lib/ao/stats.ts`) seront validés, les indicateurs (médiane,
          quartiles, offres uniques, acheteurs) seront affichés ici avec méthode et taux de
          couverture.
        </p>
        <AoClosingSection src="barometre-ao" />
      </section>
    </main>
  );
}
