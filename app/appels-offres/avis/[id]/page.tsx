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
import { formatDateLimiteParis, formatDelaiRestant } from '@/lib/ao/delai-restant';
import { displayAvisTitre } from '@/lib/ao/localized';
import { metiersEstimésForAvis } from '@/lib/ao/metiers';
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

const NA = 'Information non disponible dans la source';

type Props = { params: Promise<{ id: string }> };

function Field({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="border-b border-ofc-border px-5 py-3.5 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ofc-ink-subtle">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium text-ofc-ink">{value}</dd>
    </div>
  );
}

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
    avis.famille === 'travaux'
      ? 'Travaux (CPV 45)'
      : avis.famille === 'archi_inge'
        ? 'Architecture / ingénierie (CPV 71)'
        : NA;
  const lienOfficiel = resolveLienOfficiel(avis);
  const cpvDisplay = formatCpvDisplay(avis.cpv_principal);
  const resumeAffiche = avis.resume ? formatResumeDatesFr(avis.resume) : null;
  const delai = formatDelaiRestant(avis.date_limite);
  const metiers = metiersEstimésForAvis(avis);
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
              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${aoStatutBadgeClass(avis.statut)}`}
            >
              {aoStatutLabelLong(avis.statut)}
            </span>
            <span className="inline-flex rounded-full bg-ofc-canvas px-2.5 py-0.5 text-xs font-medium text-ofc-ink-muted ring-1 ring-inset ring-ofc-border">
              {aoSourceLabel(avis.source)}
            </span>
            {avis.date_limite ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ofc-canvas px-2.5 py-0.5 text-xs font-medium text-ofc-accent ring-1 ring-inset ring-ofc-accent/25">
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
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-6 px-4 py-8 md:py-10">
        <div className="overflow-hidden rounded-2xl border border-ofc-border bg-white shadow-sm">
          <h2 className="border-b border-ofc-border px-5 py-3 font-display text-lg font-bold text-ofc-ink">
            Synthèse
          </h2>
          <dl className="grid sm:grid-cols-2">
            <Field label="Intitulé" value={titre} />
            <Field label="Acheteur" value={avis.acheteur || NA} />
            <Field label="Statut" value={aoStatutLabelLong(avis.statut)} />
            <Field label="Référence source" value={avis.id_source} />
            <Field
              label="Lieu d’exécution (département)"
              value={avis.departement || NA}
            />
            {avis.departement_acheteur ? (
              <Field
                label="Département siège acheteur"
                value={avis.departement_acheteur}
              />
            ) : null}
            <Field label="Famille CPV" value={familleLabel} />
            <Field label="Source" value={aoSourceLabel(avis.source)} />
            <Field
              label="Catégorie métier estimée"
              value={
                metiers.length
                  ? metiers.map((m) => m.label).join(' · ')
                  : 'Non déterminée (indicatif uniquement)'
              }
            />
          </dl>
          {metiers.length > 0 ? (
            <p className="border-t border-ofc-border px-5 py-3 text-xs text-ofc-ink-subtle">
              Les catégories métiers sont estimées par OFC (CPV + mots-clés) et ne constituent pas
              une classification officielle de l’acheteur.
            </p>
          ) : null}
        </div>

        <div className="overflow-hidden rounded-2xl border border-ofc-border bg-white shadow-sm">
          <h2 className="border-b border-ofc-border px-5 py-3 font-display text-lg font-bold text-ofc-ink">
            Calendrier
          </h2>
          <dl className="grid sm:grid-cols-2">
            <Field
              label={avis.statut === 'attribue' ? 'Notification' : 'Publication'}
              value={avis.date_publication ? formatDateFr(avis.date_publication) : NA}
            />
            <Field
              label="Date et heure limites (Paris)"
              value={
                avis.statut === 'attribue'
                  ? 'Non applicable (marché attribué)'
                  : formatDateLimiteParis(avis.date_limite)
              }
            />
            {avis.statut !== 'attribue' ? (
              <Field label="Délai restant" value={delai || NA} />
            ) : null}
            <Field
              label="Dernière synchronisation"
              value={avis.maj_le ? formatDateFr(avis.maj_le) : NA}
            />
          </dl>
        </div>

        <div className="overflow-hidden rounded-2xl border border-ofc-border bg-white shadow-sm">
          <h2 className="border-b border-ofc-border px-5 py-3 font-display text-lg font-bold text-ofc-ink">
            Informations techniques et financières
          </h2>
          <dl className="grid sm:grid-cols-2">
            <Field label="Codes CPV" value={cpvDisplay || NA} />
            <Field label="Nature de la procédure" value={avis.type_procedure || NA} />
            <Field
              label="Nombre de lots"
              value={
                avis.nombre_lots != null && avis.nombre_lots > 0
                  ? String(avis.nombre_lots)
                  : NA
              }
            />
            <Field
              label={
                avis.statut === 'attribue'
                  ? 'Montant déclaré (attribution)'
                  : 'Montant estimé'
              }
              value={
                avis.montant_ht != null
                  ? `${avis.montant_ht.toLocaleString('fr-FR')} € HT`
                  : NA
              }
            />
            <Field
              label="Durée"
              value={
                avis.duree_mois != null ? `${avis.duree_mois} mois` : NA
              }
            />
            <Field label="Lieu d’exécution (libellé)" value={avis.lieu_execution || NA} />
            {avis.titulaire ? (
              <Field label="Titulaire (personne morale)" value={avis.titulaire} />
            ) : null}
          </dl>
          {resumeAffiche ? (
            <div className="border-t border-ofc-border px-5 py-4">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-ofc-ink-subtle">
                Description courte
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">{resumeAffiche}</p>
            </div>
          ) : (
            <p className="border-t border-ofc-border px-5 py-4 text-sm text-ofc-ink-muted">
              Description : {NA}
            </p>
          )}
          <p className="border-t border-ofc-border px-5 py-3 text-xs text-ofc-ink-subtle">
            Critères d’attribution, conditions de participation et visite obligatoire : consulter
            l’avis officiel — ces éléments ne sont pas inventés ici.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-ofc-border bg-white p-5 shadow-sm">
          <h2 className="font-display text-lg font-bold text-ofc-ink">Actions</h2>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {lienOfficiel ? (
              <AoAvisOfficielLink
                href={lienOfficiel}
                idSource={avis.id_source}
                variant="button"
              />
            ) : (
              <p className="text-sm text-ofc-ink-muted">
                Lien officiel : {NA}
              </p>
            )}
            <Link
              href={path}
              className="inline-flex items-center justify-center rounded-ofc-sm border border-ofc-border px-4 py-2.5 text-sm font-medium text-ofc-ink hover:bg-ofc-accent-soft"
            >
              Partager / copier l’URL de cette fiche
            </Link>
          </div>
          <p className="mt-3 text-xs text-ofc-ink-subtle">
            Informations indicatives : seul l’avis officiel et le profil acheteur font foi avant
            toute réponse.
          </p>
        </div>

        <AoAvisFormationCta />

        <div className="border-t border-ofc-border pt-5">
          <AoSourcesMention />
        </div>
      </section>
    </main>
  );
}
