import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { AoAvisOfficielLink } from '@/components/appels-offres/AoAvisOfficielLink';
import { AoEncartIa } from '@/components/appels-offres/AoEncartIa';
import { AoSourcesMention } from '@/components/appels-offres/AoSourcesMention';
import { CtaVisio } from '@/components/CtaVisio';
import { formatDateFr, getAvisByPublicId } from '@/lib/ao/queries';
import { displayAvisTitre } from '@/lib/ao/localized';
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
import { OFC_SEC } from '@/lib/ofc-section-classes';

export const revalidate = 43200; // 12 h ISR

type Props = { params: Promise<{ id: string }> };

function statutLabelFr(statut: string): string {
  if (statut === 'en_cours') return 'Avis en cours';
  if (statut === 'attribue') return 'Avis d’attribution';
  if (statut === 'cloture') return 'Avis clôturé';
  return statut;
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
      { name: avis.titre.slice(0, 60), path },
    ],
  });

  return (
    <main>
      <JsonLd data={jsonLd} />
      <section className={OFC_SEC.white}>
        <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
          <p className="text-sm text-slate-500">
            <Link href={aoPathHub()} className={OFC_LINK}>
              Appels d&apos;offres
            </Link>
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">{titre}</h1>
          <dl className="mt-6 space-y-2 text-sm text-slate-700">
            <div>
              <dt className="inline font-medium">Acheteur : </dt>
              <dd className="inline">{avis.acheteur || '—'}</dd>
            </div>
            <div>
              <dt className="inline font-medium">Famille : </dt>
              <dd className="inline">
                {avis.famille === 'travaux' ? 'Travaux (CPV 45)' : 'Architecture / ingénierie (CPV 71)'}
              </dd>
            </div>
            <div>
              <dt className="inline font-medium">CPV : </dt>
              <dd className="inline">{avis.cpv_principal || '—'}</dd>
            </div>
            <div>
              <dt className="inline font-medium">Département : </dt>
              <dd className="inline">{avis.departement || '—'}</dd>
            </div>
            <div>
              <dt className="inline font-medium">Publication : </dt>
              <dd className="inline">{formatDateFr(avis.date_publication)}</dd>
            </div>
            <div>
              <dt className="inline font-medium">Date limite : </dt>
              <dd className="inline">{formatDateFr(avis.date_limite)}</dd>
            </div>
            <div>
              <dt className="inline font-medium">Statut : </dt>
              <dd className="inline">{statutLabelFr(avis.statut)}</dd>
            </div>
            {avis.montant_ht != null ? (
              <div>
                <dt className="inline font-medium">Montant HT : </dt>
                <dd className="inline">
                  {avis.montant_ht.toLocaleString('fr-FR')} €
                </dd>
              </div>
            ) : null}
            {avis.titulaire ? (
              <div>
                <dt className="inline font-medium">Titulaire : </dt>
                <dd className="inline">{avis.titulaire}</dd>
              </div>
            ) : null}
          </dl>
          {avis.resume ? (
            <p className="mt-6 text-sm leading-relaxed text-slate-700">{avis.resume}</p>
          ) : null}
          {avis.lien_officiel ? (
            <p className="mt-6">
              <AoAvisOfficielLink href={avis.lien_officiel} idSource={avis.id_source} />
            </p>
          ) : null}
          <div className="mt-10">
            <AoEncartIa />
          </div>
          <div className="mt-8">
            <CtaVisio src={AO_CTA_SRC} />
          </div>
          <div className="mt-8">
            <AoSourcesMention />
          </div>
        </div>
      </section>
    </main>
  );
}
