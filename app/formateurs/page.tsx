import type { Metadata } from 'next';
import { Suspense } from 'react';
import { FormateursProfileDialogHost } from '@/components/formateurs/FormateursProfileDialogHost';
import {
  FormateursDirectorySection,
  FormateursHeroSection,
  FormateursNavyCtaSection,
  FormateursRecrutementBandSection,
  FormateursTrustStripSection,
} from '@/components/formateurs/FormateursLandingSections';
import { JsonLd } from '@/components/JsonLd';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { getEquipeFormateurs } from '@/lib/formateurs';
import { FormateursChoixFormateurSection } from '@/components/formateurs/FormateursChoixFormateurSection';
import { FormateursSessionPhotosSection } from '@/components/formateurs/FormateursSessionPhotosSection';
import { formateurPublicProfileAbsoluteUrl } from '@/lib/formateurs/formateur-profile-href';
import { LINKS } from '@/lib/internal-links';
import { createPageMetadata, SITE_CONFIG } from '@/lib/seo';

export const revalidate = 3600;

const PAGE_TITLE = 'Formateurs IA BTP — équipe, IDF | Laure Olivié';
const PAGE_DESCRIPTION =
  'Formation IA par des professionnels du BTP : direction, conduite de travaux, ingénierie. Formateurs en Île-de-France, Lyon, Nantes, Rennes et Bordeaux.';

export const metadata: Metadata = {
  ...createPageMetadata({
    title: 'Nos formateurs IA BTP',
    titleAbsolute: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    descriptionFinal: true,
    path: LINKS.formateurs,
    appendAuthorSuffix: false,
    keywords: [
      'formateurs IA BTP',
      'formateur IA spécialisé BTP',
      'formation IA par des professionnels du BTP',
      'formatrice IA bâtiment',
      'formateurs intelligence artificielle bâtiment',
      'formateurs IA construction',
      'formation IA Lyon',
      'formation IA Nantes',
      'formation IA Bordeaux',
      'organisme de formation IA BTP',
    ],
  }),
  title: { absolute: PAGE_TITLE },
};

export default async function FormateursPage() {
  const formateurs = getEquipeFormateurs();
  const base = SITE_CONFIG.url.replace(/\/$/, '');

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Formateurs OFC — équipe formation IA BTP',
    numberOfItems: formateurs.length,
    itemListElement: formateurs.map((f, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${f.prenom} ${f.nom}`,
      url: formateurPublicProfileAbsoluteUrl(f, base),
    })),
  };

  const personSchemas = formateurs.map((f) => {
    const image =
      f.portrait.kind === 'photo' ? `${base}${f.portrait.src}` : undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${formateurPublicProfileAbsoluteUrl(f, base)}#person`,
      name: `${f.prenom} ${f.nom}`,
      jobTitle: f.intitule,
      description: f.parcours,
      ...(image ? { image } : {}),
      url: formateurPublicProfileAbsoluteUrl(f, base),
      worksFor: { '@id': `${base}/#organization` },
    };
  });

  return (
    <div className="formateurs-page min-w-0 overflow-x-hidden">
      <JsonLd id="schema-formateurs-itemlist" schema={itemListSchema} />
      {personSchemas.map((schema, index) => (
        <JsonLd
          key={formateurs[index]?.id ?? index}
          id={`schema-formateur-person-${formateurs[index]?.slug ?? index}`}
          schema={schema}
        />
      ))}
      <BreadcrumbJsonLd
        id="schema-breadcrumb-formateurs"
        items={[
          { name: 'Accueil', url: `${base}/` },
          { name: 'Formateurs', url: `${base}${LINKS.formateurs}` },
        ]}
      />

      <FormateursHeroSection />
      <FormateursTrustStripSection />
      <TrustLogosBand />
      <FormateursDirectorySection formateurs={formateurs} />
      <FormateursChoixFormateurSection />
      <FormateursSessionPhotosSection />
      <FormateursNavyCtaSection />
      <FormateursRecrutementBandSection />

      <Suspense fallback={null}>
        <FormateursProfileDialogHost formateurs={formateurs} />
      </Suspense>
    </div>
  );
}