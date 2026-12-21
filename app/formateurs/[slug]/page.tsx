import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import { FormateurProfileAnimatedFormationsSection } from '@/components/formateurs/FormateurProfileAnimatedFormationsSection';
import { FormateurProfileDetail } from '@/components/formateurs/FormateurProfileDetail';
import { JsonLd } from '@/components/JsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { FORMATEUR_PROFILE_CONTENT_UPDATED_AT } from '@/lib/content-updated-at';
import {
  getFormateurProfileStaticSlugs,
  getHubFormateurProfileBySlug,
} from '@/lib/formateurs/get-formateurs';
import {
  formatFormateurZonesLabel,
  getFormateurZonesIntervention,
  isIaHubFormateurId,
} from '@/lib/formateurs/ia-formateurs-config';
import { FormateurMarcDelcourtPage } from '@/components/formateurs/marc-delcourt/FormateurMarcDelcourtPage';
import {
  MARC_DELCOURT_METADATA,
  MARC_DELCOURT_PATH,
  MARC_DELCOURT_SLUG,
} from '@/lib/formateurs/marc-delcourt/marc-delcourt-content';
import { marcDelcourtCanonicalUrl } from '@/lib/formateurs/marc-delcourt/marc-delcourt-schema';
import { FormateurManuelGomezPage } from '@/components/formateurs/manuel-gomez/FormateurManuelGomezPage';
import { FormateurLouisNdamPage } from '@/components/formateurs/louis-ndam/FormateurLouisNdamPage';
import {
  MANUEL_GOMEZ_METADATA,
  MANUEL_GOMEZ_PATH,
  MANUEL_GOMEZ_SLUG,
} from '@/lib/formateurs/manuel-gomez/manuel-gomez-content';
import { manuelGomezCanonicalUrl } from '@/lib/formateurs/manuel-gomez/manuel-gomez-schema';
import { FormateurLaureOliviePage } from '@/components/formateurs/laure-olivie/FormateurLaureOliviePage';
import {
  LAURE_OLIVIE_METADATA,
  LAURE_OLIVIE_PATH,
  LAURE_OLIVIE_SLUG,
} from '@/lib/formateurs/laure-olivie/laure-olivie-content';
import { laureOlivieCanonicalUrl } from '@/lib/formateurs/laure-olivie/laure-olivie-schema';
import {
  LOUIS_NDAM_METADATA,
  LOUIS_NDAM_PATH,
  LOUIS_NDAM_SLUG,
} from '@/lib/formateurs/louis-ndam/louis-ndam-content';
import { louisNdamCanonicalUrl } from '@/lib/formateurs/louis-ndam/louis-ndam-schema';
import { FormateurChristopheDelgeryPage } from '@/components/formateurs/christophe-delgery/FormateurChristopheDelgeryPage';
import {
  CHRISTOPHE_DELGERY_METADATA,
  CHRISTOPHE_DELGERY_PATH,
  CHRISTOPHE_DELGERY_SLUG,
} from '@/lib/formateurs/christophe-delgery/christophe-delgery-content';
import { christopheDelgeryCanonicalUrl } from '@/lib/formateurs/christophe-delgery/christophe-delgery-schema';
import {
  formateurPublicProfileAbsoluteUrl,
  formateurPublicProfilePath,
} from '@/lib/formateurs/formateur-profile-href';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
} from '@/lib/public-hero-frame';
import { getFormateurProfileSeoBySlug } from '@/lib/formateurs/formateur-profile-seo-metadata';
import { clampMetaDescription } from '@/lib/meta-description';
import { createPageMetadata, SITE_CONFIG } from '@/lib/seo';

export const revalidate = 3600;

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams(): { slug: string }[] {
  return getFormateurProfileStaticSlugs().map((slug) => ({ slug }));
}

function pagePath(slug: string): string {
  return formateurPublicProfilePath(slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const formateur = getHubFormateurProfileBySlug(slug);
  if (!formateur) {
    return { title: 'Formateur introuvable' };
  }

  if (slug === LAURE_OLIVIE_SLUG) {
    const portrait =
      formateur.portrait.kind === 'photo' ? formateur.portrait : undefined;
    const canonical = laureOlivieCanonicalUrl();
    const base = SITE_CONFIG.url.replace(/\/$/, '');
    return {
      ...createPageMetadata({
        title: LAURE_OLIVIE_METADATA.title,
        titleAbsolute: LAURE_OLIVIE_METADATA.title,
        description: LAURE_OLIVIE_METADATA.description,
        descriptionFinal: true,
        path: LAURE_OLIVIE_PATH,
        appendAuthorSuffix: false,
        keywords: [
          'Laure Olivié formatrice IA BTP',
          'Formatrice intelligence artificielle BTP',
          'Formation IA BTP Île-de-France',
          'organisme de formation Laure Olivié',
          'Qualiopi',
          'LinkedIn Learning BTP',
        ],
      }),
      title: { absolute: LAURE_OLIVIE_METADATA.title },
      alternates: { canonical },
      openGraph: {
        type: 'profile',
        locale: 'fr_FR',
        url: canonical,
        title: LAURE_OLIVIE_METADATA.title,
        description: LAURE_OLIVIE_METADATA.description,
        ...(portrait
          ? {
              images: [
                {
                  url: `${base}${portrait.src}`,
                  width: portrait.width,
                  height: portrait.height,
                  alt: portrait.alt,
                },
              ],
            }
          : {}),
      },
    };
  }

  if (slug === MARC_DELCOURT_SLUG) {
    const portrait =
      formateur.portrait.kind === 'photo' ? formateur.portrait : undefined;
    const canonical = marcDelcourtCanonicalUrl();
    const base = SITE_CONFIG.url.replace(/\/$/, '');
    return {
      ...createPageMetadata({
        title: MARC_DELCOURT_METADATA.title,
        titleAbsolute: MARC_DELCOURT_METADATA.title,
        description: MARC_DELCOURT_METADATA.description,
        descriptionFinal: true,
        path: MARC_DELCOURT_PATH,
        appendAuthorSuffix: false,
        keywords: [
          'Marc D. formateur BTP',
          'formation gestion PME BTP',
          'prix de revient BTP',
          'trésorerie PME bâtiment',
          'formateur direction travaux publics',
          'organisme de formation Laure Olivié',
          'Île-de-France',
        ],
      }),
      title: { absolute: MARC_DELCOURT_METADATA.title },
      alternates: { canonical },
      openGraph: {
        type: 'profile',
        locale: 'fr_FR',
        url: canonical,
        title: MARC_DELCOURT_METADATA.title,
        description: MARC_DELCOURT_METADATA.description,
        ...(portrait
          ? {
              images: [
                {
                  url: `${base}${portrait.src}`,
                  width: portrait.width,
                  height: portrait.height,
                  alt: portrait.alt,
                },
              ],
            }
          : {}),
      },
    };
  }

  if (slug === MANUEL_GOMEZ_SLUG) {
    const portrait =
      formateur.portrait.kind === 'photo' ? formateur.portrait : undefined;
    const canonical = manuelGomezCanonicalUrl();
    const base = SITE_CONFIG.url.replace(/\/$/, '');
    return {
      ...createPageMetadata({
        title: MANUEL_GOMEZ_METADATA.title,
        titleAbsolute: MANUEL_GOMEZ_METADATA.title,
        description: MANUEL_GOMEZ_METADATA.description,
        descriptionFinal: true,
        path: MANUEL_GOMEZ_PATH,
        appendAuthorSuffix: false,
        keywords: [
          'Manuel G. formateur IA BTP',
          'Formateur intelligence artificielle BTP',
          'Formateur IA travaux publics',
          'Formation Claude AI BTP',
          'Formation ChatGPT BTP',
          'Formation agents IA BTP',
          'Formation automatisation BTP',
          'Île-de-France',
          'organisme de formation Laure Olivié',
        ],
      }),
      title: { absolute: MANUEL_GOMEZ_METADATA.title },
      alternates: { canonical },
      openGraph: {
        type: 'profile',
        locale: 'fr_FR',
        url: canonical,
        title: MANUEL_GOMEZ_METADATA.title,
        description: MANUEL_GOMEZ_METADATA.description,
        ...(portrait
          ? {
              images: [
                {
                  url: `${base}${portrait.src}`,
                  width: portrait.width,
                  height: portrait.height,
                  alt: portrait.alt,
                },
              ],
            }
          : {}),
      },
    };
  }

  if (slug === LOUIS_NDAM_SLUG) {
    const canonical = louisNdamCanonicalUrl();
    return {
      ...createPageMetadata({
        title: LOUIS_NDAM_METADATA.title,
        titleAbsolute: LOUIS_NDAM_METADATA.title,
        description: LOUIS_NDAM_METADATA.description,
        descriptionFinal: true,
        path: LOUIS_NDAM_PATH,
        appendAuthorSuffix: false,
        keywords: [
          'Louis N. formateur IA BTP',
          'Formateur intelligence artificielle BTP',
          'Formation IA reporting chantier',
          'CNFPT formation IA',
          'Grand Paris Express',
          'Île-de-France',
          'organisme de formation Laure Olivié',
        ],
      }),
      title: { absolute: LOUIS_NDAM_METADATA.title },
      alternates: { canonical },
      openGraph: {
        type: 'profile',
        locale: 'fr_FR',
        url: canonical,
        title: LOUIS_NDAM_METADATA.title,
        description: LOUIS_NDAM_METADATA.description,
      },
    };
  }

  if (slug === CHRISTOPHE_DELGERY_SLUG) {
    const portrait =
      formateur.portrait.kind === 'photo' ? formateur.portrait : undefined;
    const canonical = christopheDelgeryCanonicalUrl();
    const base = SITE_CONFIG.url.replace(/\/$/, '');
    return {
      ...createPageMetadata({
        title: CHRISTOPHE_DELGERY_METADATA.title,
        titleAbsolute: CHRISTOPHE_DELGERY_METADATA.title,
        description: CHRISTOPHE_DELGERY_METADATA.description,
        descriptionFinal: true,
        path: CHRISTOPHE_DELGERY_PATH,
        appendAuthorSuffix: false,
        keywords: [
          'Christophe D. formateur IA BTP',
          'Formation IA appels d’offres',
          'Formation IA conformité BTP',
          'Formation agents IA BTP',
          'automatisation n8n BTP',
          'Île-de-France',
          'organisme de formation Laure Olivié',
        ],
      }),
      title: { absolute: CHRISTOPHE_DELGERY_METADATA.title },
      alternates: { canonical },
      openGraph: {
        type: 'profile',
        locale: 'fr_FR',
        url: canonical,
        title: CHRISTOPHE_DELGERY_METADATA.title,
        description: CHRISTOPHE_DELGERY_METADATA.description,
        ...(portrait
          ? {
              images: [
                {
                  url: `${base}${portrait.src}`,
                  width: portrait.width,
                  height: portrait.height,
                  alt: portrait.alt,
                },
              ],
            }
          : {}),
      },
    };
  }

  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const path = pagePath(slug);
  const seo = getFormateurProfileSeoBySlug(slug);
  const titleAbsolute = seo?.title ?? `${fullName} — formateur IA BTP | Laure Olivié`;
  const description = clampMetaDescription(
    seo?.description ??
      `Découvrez ${fullName}, formateur IA BTP chez Laure Olivié : ${formateur.intitule}. Formations pour les PME du BTP en présentiel en Île-de-France.`,
  );

  return {
    ...createPageMetadata({
      title: titleAbsolute,
      titleAbsolute,
      description,
      descriptionFinal: true,
      path,
      appendAuthorSuffix: false,
      keywords: [
        'formateur IA BTP',
        fullName,
        'formation intelligence artificielle bâtiment',
        'Laure Olivié',
      ],
    }),
    title: { absolute: titleAbsolute },
  };
}

export default async function FormateurProfilPage({ params }: Props) {
  const { slug } = await params;

  const formateur = getHubFormateurProfileBySlug(slug);
  if (!formateur) notFound();

  if (slug === LAURE_OLIVIE_SLUG) {
    return <FormateurLaureOliviePage formateur={formateur} />;
  }

  if (slug === MARC_DELCOURT_SLUG) {
    return <FormateurMarcDelcourtPage formateur={formateur} />;
  }

  if (slug === MANUEL_GOMEZ_SLUG) {
    return <FormateurManuelGomezPage formateur={formateur} />;
  }

  if (slug === LOUIS_NDAM_SLUG) {
    return <FormateurLouisNdamPage formateur={formateur} />;
  }

  if (slug === CHRISTOPHE_DELGERY_SLUG) {
    return <FormateurChristopheDelgeryPage formateur={formateur} />;
  }

  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const path = pagePath(slug);
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const profileUrl = formateurPublicProfileAbsoluteUrl(formateur, base);
  const image =
    formateur.portrait.kind === 'photo' ? `${base}${formateur.portrait.src}` : undefined;

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${profileUrl}#person`,
    name: fullName,
    jobTitle: formateur.intitule,
    description: formateur.parcours,
    ...(image ? { image } : {}),
    url: profileUrl,
    worksFor: { '@id': `${base}/#organization` },
  };

  return (
    <main className="min-w-0">
      <JsonLd id={`schema-formateur-${formateur.id}`} schema={personSchema} />
      <BreadcrumbJsonLd
        id={`schema-breadcrumb-formateur-${formateur.id}`}
        items={[
          { name: 'Accueil', url: `${base}/` },
          { name: 'Formateurs', url: `${base}${LINKS.formateurs}` },
          { name: fullName, url: `${base}${path}` },
        ]}
      />

      <PublicHeroFrame labelledBy="formateur-profil-h1">
        <div className={PUBLIC_HERO_INNER}>
          <nav aria-label="Fil d’Ariane" className="text-sm text-ofc-ink-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href={LINKS.home} className={OFC_LINK}>
                  Accueil
                </Link>
              </li>
              <li aria-hidden>·</li>
              <li>
                <Link href={LINKS.formateurs} className={OFC_LINK}>
                  Formateurs
                </Link>
              </li>
              <li aria-hidden>·</li>
              <li className="font-medium text-ofc-ink">{fullName}</li>
            </ol>
          </nav>

          <ContentUpdatedLine className="mt-4" date={FORMATEUR_PROFILE_CONTENT_UPDATED_AT} />

          <div className={`mt-8 ${PUBLIC_HERO_GRID}`}>
            <div className="min-w-0">
              <h1
                id="formateur-profil-h1"
                className={PUBLIC_HERO_H1}
              >
                {fullName}
              </h1>
              <p className="mt-2 text-base font-medium text-[#377CF3] text-pretty">
                {formateur.intitule}
              </p>
              <p className={PUBLIC_HERO_LEAD}>
                {formateur.parcours}
              </p>
              {isIaHubFormateurId(formateur.id) ? (
                <p className="mt-3 text-sm text-ofc-ink-muted">
                  <span className="font-semibold text-ofc-ink">Zones d’intervention :</span>{' '}
                  {formatFormateurZonesLabel(getFormateurZonesIntervention(formateur))}
                </p>
              ) : null}
              {formateur.modalite ? (
                <p className="mt-3 text-sm text-ofc-ink-muted">{formateur.modalite}</p>
              ) : null}
            </div>
            <div className="relative mx-auto w-full max-w-[17.5rem]">
              <div className="relative aspect-[7/9] w-full overflow-hidden rounded-[12px] bg-[#F5F9FF] shadow-[0_20px_50px_-24px_rgba(9,35,77,0.35)] ring-1 ring-[#DCE4EF]/80 ofc-no-media-zoom">
                <FormateurPortraitView
                  portrait={formateur.portrait}
                  shape="portrait"
                  fillFrame
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </PublicHeroFrame>

      {isIaHubFormateurId(formateur.id) ? (
        <FormateurProfileAnimatedFormationsSection
          formateur={formateur}
          heading="Formations animées"
          intro={undefined}
        />
      ) : null}

      <section className={ofcSectionClasses({ tone: 'muted', size: 'compact', divide: true })}>
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <FormateurProfileDetail
            formateur={formateur}
            includeIntro={false}
            hideNivProgrammes={isIaHubFormateurId(formateur.id)}
          />
        </div>
      </section>

      <section className={ofcSectionClasses({ tone: 'white', size: 'compact' })}>
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 className="font-display text-xl font-bold text-ofc-ink text-pretty">
            Un projet de formation avec {formateur.prenom} ?
          </h2>
          <p className="mt-2 text-base text-ofc-ink-muted">
            Échange gratuit pour cadrer vos besoins, la formation et le lieu d’intervention selon
            les disponibilités.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaVisio src={`formateur-${formateur.slug}`} />
            <CtaDevis />
          </div>
          <p className="mt-8">
            <Link href={LINKS.formateurs} className={`${OFC_LINK} text-sm font-semibold`}>
              ← Tous les formateurs
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}