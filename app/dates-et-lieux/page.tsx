import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { JsonLd } from '@/components/JsonLd';
import { DatesLieuxHero } from '@/components/dates-lieux/DatesLieuxHero';
import { DatesLieuxSessionsList } from '@/components/dates-lieux/DatesLieuxSessionsList';
import { DatesLieuxAlerteBlock } from '@/components/dates-lieux/DatesLieuxAlerteBlock';
import { DatesLieuxFaqSection } from '@/components/dates-lieux/DatesLieuxFaqSection';
import { getPublishedFormations } from '@/lib/formation-catalogue-visibility';
import { loadDatesLieuxConfirmedSessions } from '@/lib/dates-lieux/public-sessions';
import {
  buildDatesLieuxBreadcrumbJsonLd,
  buildDatesLieuxCourseInstancesJsonLd,
} from '@/lib/dates-lieux/schema';
import { LINKS } from '@/lib/internal-links';
import { createPageMetadata, siteAbsoluteUrl } from '@/lib/seo';
import { SESSIONS_COLLECTIVES_ADRESSE } from '@/lib/service-areas';

const PAGE_PATH = LINKS.datesEtLieux;
const TITLE = 'Dates des formations IA BTP en Île-de-France | Laure Olivié';
const DESCRIPTION =
  'Consultez les dates et lieux des formations IA pour les PME du BTP en Île-de-France. Sessions en présentiel, programmes pratiques et demandes d’inscription.';

export const revalidate = 300;

export const metadata: Metadata = {
  ...createPageMetadata({
    title: TITLE,
    titleAbsolute: TITLE,
    description: DESCRIPTION,
    descriptionFinal: true,
    path: PAGE_PATH,
    appendAuthorSuffix: false,
    keywords: [
      'formation IA BTP',
      'dates formation IA Île-de-France',
      'formation ChatGPT BTP',
      'sessions collectives BTP',
    ],
  }),
  alternates: {
    canonical: siteAbsoluteUrl(PAGE_PATH),
    languages: { 'fr-FR': siteAbsoluteUrl(PAGE_PATH) },
  },
};

const breadcrumbItems = [
  { label: 'Accueil', href: LINKS.home },
  { label: 'Dates et lieux', href: PAGE_PATH },
];

export default async function DatesEtLieuxPage() {
  const confirmed = await loadDatesLieuxConfirmedSessions();
  const published = getPublishedFormations();
  const formationOptions = published.map((f) => ({
    slug: f.slug,
    title: f.titre,
  }));
  const hasSessions = confirmed.length > 0;

  const courseInstances = buildDatesLieuxCourseInstancesJsonLd(confirmed);
  const graph = [buildDatesLieuxBreadcrumbJsonLd(), courseInstances].filter(Boolean);

  return (
    <>
      <BreadcrumbJsonLd
        id="schema-breadcrumb-dates-et-lieux"
        items={[
          { name: 'Accueil', url: siteAbsoluteUrl(LINKS.home) },
          { name: 'Dates et lieux', url: siteAbsoluteUrl(PAGE_PATH) },
        ]}
      />
      {graph.length ? (
        <JsonLd
          id="schema-dates-et-lieux-graph"
          schema={{
            '@context': 'https://schema.org',
            '@graph': graph,
          }}
        />
      ) : null}

      <div className="mx-auto max-w-[80rem] ofc-px pt-4">
        <Breadcrumb items={breadcrumbItems} omitJsonLd showVisual className="text-sm" />
      </div>

      {hasSessions ? <DatesLieuxHero /> : (
        <header className="mx-auto max-w-[80rem] ofc-px pb-2 pt-6">
          <h1 className="font-display text-3xl font-bold text-[#101936] md:text-4xl">
            Des sessions en Île-de-France. Des dates de formation IA BTP.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Sessions collectives en présentiel au {SESSIONS_COLLECTIVES_ADRESSE}.
          </p>
        </header>
      )}

      {hasSessions ? <DatesLieuxSessionsList sessions={confirmed} /> : null}
      <DatesLieuxAlerteBlock formationOptions={formationOptions} showDevis={!hasSessions} />
      {hasSessions ? <DatesLieuxFaqSection /> : null}
    </>
  );
}
