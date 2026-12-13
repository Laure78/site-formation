import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { AoAvisOfficielLink } from '@/components/appels-offres/AoAvisOfficielLink';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { formatDateFr, getAvisByPublicId } from '@/lib/ao/queries';
import { displayAvisTitre } from '@/lib/ao/localized';
import { resolveLienOfficiel } from '@/lib/ao/lien-officiel';
import {
  AO_CTA_SRC,
  avisPublicId,
  aoPathAvis,
  aoPathFamille,
  aoPathHub,
} from '@/lib/ao';
import { buildAoAvisWebPageJsonLd } from '@/lib/ao/schema';
import { buildMetadata } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

export const revalidate = 43200; // 12 h ISR

type Props = { params: Promise<{ id: string }> };

function statutLabelFr(statut: string): string {
  if (statut === 'en_cours') return 'Avis en cours';
  if (statut === 'attribue') return 'Avis d’attribution';
  if (statut === 'cloture') return 'Avis clôturé';
  return statut;
}

function statutClass(statut: string): string {
  if (statut === 'en_cours') return 'bg-emerald-50 text-emerald-800 ring-emerald-200/80';
  if (statut === 'attribue') return 'bg-slate-100 text-slate-700 ring-slate-200/80';
  if (statut === 'cloture') return 'bg-amber-50 text-amber-900 ring-amber-200/80';
  return 'bg-slate-100 text-slate-700 ring-slate-200/80';
}

function sourceLabel(source: string): string {
  if (source === 'boamp') return 'BOAMP';
  if (source === 'ted') return 'TED';
  if (source === 'decp') return 'DECP';
  return source;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const avis = await getAvisByPublicId(id);
  if (!avis) return { title: 'Avis introuvable' };
  const title = displayAvisTitre(avis).slice(0, 42);
  const description = (
    avis.resume ||
    `Avis de marché public ${avis.famille === 'travaux' ? 'travaux' : 'architecture/ingénierie'}. ${avis.acheteur || ''}`
  ).slice(0, 160);
  return buildMetadata({
    title,
    description,
    descriptionFinal: true,
    path: aoPathAvis(avisPublicId(avis)),
    openGraphType: 'website',
    robots: avis.indexable ? undefined : { index: false, follow: true },
  });
}

export default async function AvisPage({ params }: Props) {
  const { id } = await params;
  const avis = await getAvisByPublicId(id);
  if (!avis) notFound();

  const path = aoPathAvis(avisPublicId(avis));
  const titre = displayAvisTitre(avis);
  const familleLabel =
    avis.famille === 'travaux' ? 'Travaux (CPV 45)' : 'Architecture / ingénierie (CPV 71)';
  const lienOfficiel = resolveLienOfficiel(avis);
  const jsonLd = buildAoAvisWebPageJsonLd({
    titre,
    path,
    description: avis.resume || avis.titre,
    dateModified: avis.maj_le || avis.date_publication,
    breadcrumbs: [
      { name: 'Accueil', path: '/' },
      { name: 'Ressources', path: '/ressources' },
      { name: "Appels d'offres BTP", path: aoPathHub() },
      {
        name: avis.famille === 'travaux' ? 'Travaux' : 'Archi/ingénierie',
        path: aoPathFamille(avis.famille || 'travaux'),
      },
      { name: titre.slice(0, 60), path },
    ],
  });

  const metaRows: { label: string; value: string }[] = [
    { label: 'Acheteur', value: avis.acheteur || '—' },
    { label: 'Famille', value: familleLabel },
    { label: 'CPV', value: avis.cpv_principal || '—' },
    { label: 'Département', value: avis.departement || '—' },
    { label: 'Publication', value: formatDateFr(avis.date_publication) },
    { label: 'Date limite', value: formatDateFr(avis.date_limite) },
    { label: 'Source', value: sourceLabel(avis.source) },
  ];
  if (avis.montant_ht != null) {
    metaRows.push({
      label: 'Montant HT',
      value: `${avis.montant_ht.toLocaleString('fr-FR')} €`,
    });
  }
  if (avis.titulaire) {
    metaRows.push({ label: 'Titulaire', value: avis.titulaire });
  }

  return (
    <main className="bg-ofc-canvas">
      <JsonLd data={jsonLd} />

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
            {' · '}
            <Link href={aoPathFamille(avis.famille || 'travaux')} className={OFC_LINK}>
              {avis.famille === 'travaux' ? 'Travaux' : 'Archi / ingénierie'}
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${statutClass(avis.statut)}`}
            >
              {statutLabelFr(avis.statut)}
            </span>
            <span className="inline-flex rounded-full bg-ofc-canvas px-2.5 py-0.5 text-xs font-medium text-ofc-ink-muted ring-1 ring-inset ring-ofc-border">
              {sourceLabel(avis.source)}
            </span>
            {avis.date_limite ? (
              <span className="inline-flex rounded-full bg-[#EAF3FF] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8] ring-1 ring-inset ring-[#377CF3]/20">
                Limite {formatDateFr(avis.date_limite)}
              </span>
            ) : null}
          </div>
          <h1 className="font-display mt-4 text-2xl font-bold tracking-tight text-ofc-ink md:text-3xl md:leading-snug">
            {titre}
          </h1>
          {avis.acheteur ? (
            <p className="mt-2 text-base text-ofc-ink-muted">{avis.acheteur}</p>
          ) : null}

          {lienOfficiel ? (
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center">
              <AoAvisOfficielLink
                href={lienOfficiel}
                idSource={avis.id_source}
                variant="button"
              />
              <p className="text-xs leading-snug text-ofc-ink-subtle sm:max-w-xs">
                Informations indicatives : seul l’avis officiel fait foi.
              </p>
            </div>
          ) : null}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 md:py-10">
        <div className="overflow-hidden rounded-2xl border border-ofc-border bg-white shadow-ofc-sm">
          <dl className="grid sm:grid-cols-2">
            {metaRows.map((row) => (
              <div
                key={row.label}
                className="border-b border-ofc-border px-5 py-3.5 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ofc-ink-subtle">
                  {row.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ofc-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {avis.resume ? (
          <div className="mt-6 rounded-2xl border border-ofc-border bg-white p-5 shadow-ofc-sm md:p-6">
            <h2 className="font-display text-lg font-bold text-ofc-ink">Résumé</h2>
            <p className="mt-3 text-sm leading-relaxed text-ofc-ink-muted">{avis.resume}</p>
          </div>
        ) : null}

        <AoClosingSection src={AO_CTA_SRC} />
      </section>
    </main>
  );
}
