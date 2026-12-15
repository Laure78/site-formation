import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { CasClientFicheContent } from '@/components/cas-clients/CasClientFicheContent';
import {
  casClientPath,
  getAllCasClientSlugs,
  getCasClientBySlug,
} from '@/lib/cas-clients';
import {
  buildCasClientArticleJsonLd,
  buildCasClientBreadcrumbJsonLd,
  buildCasClientFaqJsonLd,
} from '@/lib/schema-cas-clients';
import { createPageMetadata } from '@/lib/seo';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllCasClientSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const fiche = getCasClientBySlug(slug);
  if (!fiche) return {};

  return createPageMetadata({
    title: fiche.metaTitle,
    titleAbsolute: fiche.metaTitle,
    description: fiche.metaDescription,
    descriptionFinal: true,
    path: casClientPath(fiche.slug),
    openGraphType: 'article',
    openGraphTitle: fiche.metaTitle,
    openGraphDescription: fiche.metaDescription,
    article: {
      publishedTime: fiche.dateModified,
      modifiedTime: fiche.dateModified,
      author: 'Laure Olivié',
      section: 'Cas clients IA BTP',
    },
  });
}

export default async function CasClientFichePage({ params }: Props) {
  const { slug } = await params;
  const fiche = getCasClientBySlug(slug);
  if (!fiche) notFound();

  return (
    <>
      <JsonLd id={`schema-cas-client-article-${fiche.slug}`} schema={buildCasClientArticleJsonLd(fiche)} />
      <JsonLd id={`schema-cas-client-faq-${fiche.slug}`} schema={buildCasClientFaqJsonLd(fiche)} />
      <JsonLd
        id={`schema-cas-client-breadcrumb-${fiche.slug}`}
        schema={buildCasClientBreadcrumbJsonLd(fiche)}
      />
      <CasClientFicheContent fiche={fiche} />
    </>
  );
}
