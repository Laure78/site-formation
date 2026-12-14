import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { AoAvisFormationCta } from '@/components/appels-offres/AoAvisFormationCta';
import { AoAvisOfficielLink } from '@/components/appels-offres/AoAvisOfficielLink';
import { AoSourcesMention } from '@/components/appels-offres/AoSourcesMention';
import { AoUrgenceBadge } from '@/components/appels-offres/AoUrgenceBadge';
import { getAvisByPublicId } from '@/lib/ao/queries';
import {
  aoSourceLabel,
  aoStatutBadgeClass,
  aoStatutLabelLong,
  formatDateFr,
  formatResumeDatesFr,
} from '@/lib/ao/display';
import {
  buildAoAvisHtmlTitle,
  buildAoAvisMetaDescription,
  truncateAtWord,
} from '@/lib/ao/avis-metadata';
import { formatCpvDisplay } from '@/lib/ao/cpv-labels';
import { displayAvisTitre } from '@/lib/ao/localized';
import { resolveLienOfficiel } from '@/lib/ao/lien-officiel';
import {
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

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const avis = await getAvisByPublicId(id);
  if (!avis) return { title: 'Avis introuvable' };
  const titre = displayAvisTitre(avis);
  const htmlTitle = buildAoAvisHtmlTitle({
    titre,
    departement: avis.departement,
  });
  const description = buildAoAvisMetaDescription({
    titre,
    famille: avis.famille,
    acheteur: avis.acheteur,
    departement: avis.departement,
    dateLimite: avis.date_limite,
  });
  // buildMetadata retronque via buildTitle (budget 60) — on impose le title avis (≤ 65).
  const meta = buildMetadata({
    title: htmlTitle,
    description,
    descriptionFinal: true,
    path: aoPathAvis(avisPublicId(avis)),
    openGraphType: 'website',
    openGraphTitle: htmlTitle,
    openGraphDescription: description,
    robots: avis.indexable ? undefined : { index: false, follow: true },
  });
  return {
    ...meta,
    title: { absolute: htmlTitle },
    openGraph: meta.openGraph
      ? { ...meta.openGraph, title: htmlTitle }
      : meta.openGraph,
    twitter: meta.twitter ? { ...meta.twitter, title: htmlTitle } : meta.twitter,
  };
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
  const cpvDisplay = formatCpvDisplay(avis.cpv_principal);
  const resumeAffiche = avis.resume ? formatResumeDatesFr(avis.resume) : null;
  const metaDescription = buildAoAvisMetaDescription({
    titre,
    famille: avis.famille,
    acheteur: avis.acheteur,
    departement: avis.departement,
    dateLimite: avis.date_limite,
  });
  const jsonLd = buildAoAvisWebPageJsonLd({
    titre,
    path,
    description: metaDescription,
    dateModified: avis.maj_le || avis.date_publication,
    breadcrumbs: [
      { name: 'Accueil', path: '/' },
      { name: 'Ressources', path: '/ressources' },
      { name: "Appels d'offres BTP", path: aoPathHub() },
      {
        name: avis.famille === 'travaux' ? 'Travaux' : 'Archi/ingénierie',
        path: aoPathFamille(avis.famille || 'travaux'),
      },
      { name: truncateAtWord(titre, 60), path },
    ],
  });

  const metaRows: { label: string; value: ReactNode }[] = [
    { label: 'Acheteur', value: avis.acheteur || '—' },
    { label: 'Famille', value: familleLabel },
    { label: 'CPV', value: cpvDisplay || '—' },
    { label: 'Département', value: avis.departement || '—' },
    {
      label: avis.statut === 'attribue' ? 'Notification' : 'Publication',
      value: formatDateFr(avis.date_publication),
    },
  ];

  if (avis.statut !== 'attribue' && avis.date_limite) {
    metaRows.push({
      label: 'Date limite',
      value: (
        <span className="inline-flex flex-wrap items-center gap-2">
          {formatDateFr(avis.date_limite)}
          <AoUrgenceBadge dateLimite={avis.date_limite} />
        </span>
      ),
    });
  }

  metaRows.push({ label: 'Source', value: aoSourceLabel(avis.source) });

  // Champs optionnels : uniquement s’ils existent en source (pas de N/C).
  if (avis.type_procedure) {
    metaRows.push({ label: 'Type de procédure', value: avis.type_procedure });
  }
  if (avis.nombre_lots != null && avis.nombre_lots > 0) {
    metaRows.push({
      label: 'Nombre de lots',
      value: String(avis.nombre_lots),
    });
  }
  if (avis.montant_ht != null) {
    metaRows.push({
      label: 'Montant estimé',
      value: `${avis.montant_ht.toLocaleString('fr-FR')} € HT`,
    });
  }
  if (avis.lieu_execution) {
    metaRows.push({ label: "Lieu d'exécution", value: avis.lieu_execution });
  }
  if (avis.titulaire) {
    metaRows.push({ label: 'Titulaire', value: avis.titulaire });
  }

  return (
    <main className="bg-[#F2F2F2]">
      <JsonLd data={jsonLd} />

      <section className="relative overflow-hidden border-b border-[#F2F2F2] bg-white">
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
              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${aoStatutBadgeClass(avis.statut)}`}
            >
              {aoStatutLabelLong(avis.statut)}
            </span>
            <span className="inline-flex rounded-full bg-[#F2F2F2] px-2.5 py-0.5 text-xs font-medium text-ofc-ink-muted ring-1 ring-inset ring-[#377CF3]/25">
              {aoSourceLabel(avis.source)}
            </span>
            {avis.date_limite ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F2F2] px-2.5 py-0.5 text-xs font-medium text-[#377CF3] ring-1 ring-inset ring-[#377CF3]/25">
                Limite {formatDateFr(avis.date_limite)}
                <AoUrgenceBadge dateLimite={avis.date_limite} />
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
        <div className="overflow-hidden rounded-2xl border border-[#F2F2F2] bg-white shadow-sm">
          <dl className="grid sm:grid-cols-2">
            {metaRows.map((row) => (
              <div
                key={row.label}
                className="border-b border-[#F2F2F2] px-5 py-3.5 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ofc-ink-subtle">
                  {row.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ofc-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {resumeAffiche ? (
          <div className="mt-6 rounded-2xl border border-[#F2F2F2] bg-white p-5 shadow-sm md:p-6">
            <h2 className="font-display text-lg font-bold text-ofc-ink">Résumé</h2>
            <p className="mt-3 text-sm leading-relaxed text-ofc-ink-muted">{resumeAffiche}</p>
          </div>
        ) : null}

        <AoAvisFormationCta />

        <div className="mt-8 border-t border-[#F2F2F2] pt-5">
          <AoSourcesMention />
        </div>
      </section>
    </main>
  );
}
