import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { RetoursFormationsEstpLandingPage } from '@/components/retours-formations/RetoursFormationsEstpLandingPage';
import {
  getPublishedRetoursFormations,
  getRetourFormationBySlug,
} from '@/lib/retours-formations';
import { buildRetoursFormationsEstpJsonLd } from '@/lib/retours-formations-schema';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPublishedRetoursFormations().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const entry = getRetourFormationBySlug(slug);
  if (!entry) return {};
  return entry.metadata;
}

export default async function RetourFormationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getRetourFormationBySlug(slug);
  if (!entry || !entry.published) notFound();

  if (slug === 'estp-edubim-2026') {
    const metaDescription =
      typeof entry.metadata.description === 'string'
        ? entry.metadata.description
        : 'Atelier IA BTP à l’ESTP Cachan : comptes rendus de chantier, CCTP et devis avec ChatGPT et Claude.';
    const jsonLd = buildRetoursFormationsEstpJsonLd(metaDescription);
    return (
      <>
        <JsonLd id="schema-retours-formations-estp-edubim" schema={jsonLd} />
        <RetoursFormationsEstpLandingPage />
      </>
    );
  }

  notFound();
}