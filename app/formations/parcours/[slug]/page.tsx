import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ParcoursDetailView } from '@/components/formations/catalogue-2027/ParcoursDetailView';
import {
  PARCOURS_CATALOGUE_2027,
  computeParcours,
  getParcoursBySlug,
} from '@/data/catalogue-2027';
import { createPageMetadata, SITE_CONFIG } from '@/lib/seo';
import { parcoursHref } from '@/lib/catalogue-2027/parcours-href';
import { LINKS } from '@/lib/internal-links';
import {
  isParcoursMetierSlugPublished,
  isParcoursMetiers2027Visible,
} from '@/lib/parcours-metiers-2027-visibility';
import { redirect } from 'next/navigation';
import {
  parcoursMetierPageDescription,
  parcoursMetierPageTitle,
  PARCOURS_MOE_OPEN_GRAPH,
} from '@/lib/catalogue-2027/parcours-seo-metadata';
import {
  buildParcoursMetierCourseJsonLd,
  buildParcoursMetierFaqPageJsonLd,
  buildParcoursModulesItemListJsonLd,
} from '@/lib/schema-parcours-metiers-jsonld';

type Props = { params: Promise<{ slug: string }> };

const PARCOURS_SLUGS_RETIRES = new Set(['chef-dequipe', 'chef-de-chantier']);

export function generateStaticParams() {
  return PARCOURS_CATALOGUE_2027.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isParcoursMetiers2027Visible() || !isParcoursMetierSlugPublished(slug)) {
    return { robots: { index: false, follow: true } };
  }
  if (PARCOURS_SLUGS_RETIRES.has(slug)) return {};
  const parcours = getParcoursBySlug(slug);
  if (!parcours) return {};
  const computed = computeParcours(parcours);
  const title = parcoursMetierPageTitle(parcours.id);
  const description = parcoursMetierPageDescription(computed);
  const path = parcoursHref(parcours.id);

  const isMoe = parcours.id === 'maitre-oeuvre';

  return {
    ...createPageMetadata({
      title,
      titleAbsolute: title,
      description,
      descriptionFinal: true,
      path,
      appendAuthorSuffix: false,
      robots: { index: true, follow: true },
      ...(isMoe
        ? {
            openGraphTitle: PARCOURS_MOE_OPEN_GRAPH.title,
            openGraphDescription: PARCOURS_MOE_OPEN_GRAPH.description,
          }
        : {}),
    }),
    alternates: {
      canonical: `${SITE_CONFIG.url.replace(/\/$/, '')}${path}`,
    },
  };
}

export default async function ParcoursPage({ params }: Props) {
  const { slug } = await params;
  if (!isParcoursMetiers2027Visible() || !isParcoursMetierSlugPublished(slug)) {
    redirect(LINKS.formations);
  }
  if (PARCOURS_SLUGS_RETIRES.has(slug)) {
    redirect(isParcoursMetiers2027Visible() ? LINKS.parcoursMetiers : LINKS.formations);
  }
  const parcours = getParcoursBySlug(slug);
  if (!parcours) notFound();
  const computed = computeParcours(parcours);
  const path = parcoursHref(parcours.id);
  const url = `${SITE_CONFIG.url.replace(/\/$/, '')}${path}`;

  const courseSchema = buildParcoursMetierCourseJsonLd(computed);
  const modulesListSchema = buildParcoursModulesItemListJsonLd(computed);
  const faqSchema = buildParcoursMetierFaqPageJsonLd(parcours.id, computed);

  const base = SITE_CONFIG.url.replace(/\/$/, '');

  return (
    <>
      <JsonLd id={`schema-parcours-${parcours.id}`} schema={courseSchema} />
      <JsonLd id={`schema-parcours-modules-${parcours.id}`} schema={modulesListSchema} />
      {faqSchema ? (
        <JsonLd id={`schema-parcours-faq-${parcours.id}`} schema={faqSchema} />
      ) : null}
      <BreadcrumbJsonLd
        id={`schema-breadcrumb-parcours-${parcours.id}`}
        items={[
          { name: 'Accueil', url: `${base}/` },
          { name: 'Formations', url: `${base}/formations` },
          { name: 'Parcours métiers', url: `${base}${LINKS.parcoursMetiers}` },
          { name: parcours.titre, url },
        ]}
      />
      <ParcoursDetailView parcours={computed} />
    </>
  );
}
