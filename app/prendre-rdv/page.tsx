import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FAQSection } from '@/components/landing/FAQSection';
import { RdvBookingFlowIsland } from '@/components/prendre-rendez-vous/RdvBookingFlowIsland';
import { PrendreRdvAgenda } from '@/components/prendre-rendez-vous/PrendreRdvAgenda';
import { BookingWidget } from '@/components/booking/BookingWidget';
import { isNativeBookingReady } from '@/lib/booking/ready';
import { PrendreRdvLeadTracker } from '@/components/prendre-rendez-vous/PrendreRdvLeadTracker';
import { RdvBookingTracker } from '@/components/prendre-rendez-vous/RdvBookingTracker';
import { TrainingDeliveryInfo } from '@/components/formations/TrainingDeliveryInfo';
import { JsonLd } from '@/components/JsonLd';
import { createPageMetadata, getFAQSchema } from '@/lib/seo';
import { PREUVES } from '@/lib/constants';
import { LINKS } from '@/lib/internal-links';
import { PHOTOS } from '@/lib/photos';
import { SCHEMA_PUBLIC_SITE_URL } from '@/lib/schema-constants';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY, OFC_LINK } from '@/lib/ofc-interaction-classes';
import { SITE } from '@/lib/site-config';
import {
  buildPrendreRdvCalendlyBookingUrl,
  buildPrendreRdvCalendlyIframeSrc,
  FAQ_PRENDRE_RDV_PAGE,
  PRENDRE_RDV_APRES,
  PRENDRE_RDV_AUDIENCE_CARDS,
  PRENDRE_RDV_AUDIENCE_TITLE,
  PRENDRE_RDV_CALENDLY_SECTION_TITLE,
  PRENDRE_RDV_CONTACT_HREF,
  PRENDRE_RDV_CTA_PRIMARY,
  PRENDRE_RDV_CTA_SECONDARY,
  PRENDRE_RDV_HOST_BIO,
  PRENDRE_RDV_HOST_NAME,
  PRENDRE_RDV_REFERENCES_LINE,
  PRENDRE_RDV_DEVIS_FORMULATION,
  PRENDRE_RDV_EMAIL,
  PRENDRE_RDV_FORM_ANCHOR,
  PRENDRE_RDV_FORM_SUBTITLE,
  PRENDRE_RDV_FORM_TITLE,
  PRENDRE_RDV_FORMATIONS_HREF,
  PRENDRE_RDV_GEO_NOTE,
  PRENDRE_RDV_H1,
  PRENDRE_RDV_META_DESCRIPTION,
  PRENDRE_RDV_NATIVE_FORM_ANCHOR,
  PRENDRE_RDV_PAGE_TITLE,
  PRENDRE_RDV_PRIVACY_HREF,
  PRENDRE_RDV_PROCESS_STEPS,
  PRENDRE_RDV_PROCESS_TITLE,
  PRENDRE_RDV_PROOFS,
  PRENDRE_RDV_REASSURANCE,
  PRENDRE_RDV_SECOURS_ANCHOR,
  PRENDRE_RDV_SUBTITLE,
} from '@/lib/prendre-rendez-vous-page-config';
import { getPillarPageContentUpdatedAt } from '@/lib/content-updated-at';

export const revalidate = 0;

const baseUrl = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
const pageUrl = `${baseUrl}/prendre-rdv`;

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...createPageMetadata({
      title: PRENDRE_RDV_PAGE_TITLE,
      titleAbsolute: PRENDRE_RDV_PAGE_TITLE,
      description: PRENDRE_RDV_META_DESCRIPTION,
      descriptionFinal: true,
      path: '/prendre-rdv',
      appendAuthorSuffix: false,
      openGraphTitle: PRENDRE_RDV_PAGE_TITLE,
      openGraphDescription: PRENDRE_RDV_META_DESCRIPTION,
      robots: { index: true, follow: true },
    }),
    alternates: {
      canonical: pageUrl,
      languages: { 'fr-FR': pageUrl },
    },
  };
}

type PrendreRendezVousPageProps = {
  searchParams: Promise<{ src?: string; start?: string; widget?: string }>;
};

export default async function PrendreRendezVousPage({ searchParams }: PrendreRendezVousPageProps) {
  const params = await searchParams;
  const trackingSrc = params.src?.trim() || undefined;
  const presetStartAt = params.start?.trim() || undefined;
  const previewWidget = params.widget === '1' && process.env.NODE_ENV !== 'production';
  const nativeReady = previewWidget || (await isNativeBookingReady());
  const calendlyBookingUrl = buildPrendreRdvCalendlyBookingUrl(trackingSrc);
  const calendlyIframeSrc = buildPrendreRdvCalendlyIframeSrc(trackingSrc);

  const faqSchema = getFAQSchema([...FAQ_PRENDRE_RDV_PAGE]);

  const pageGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Accueil',
            item: baseUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Prendre RDV',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: PRENDRE_RDV_PAGE_TITLE,
        description: PRENDRE_RDV_META_DESCRIPTION,
        inLanguage: 'fr-FR',
        isPartOf: { '@id': `${baseUrl}/#website` },
        about: { '@id': `${baseUrl}/#organization` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        dateModified: getPillarPageContentUpdatedAt('/prendre-rdv'),
        mainEntity: faqSchema ? { '@id': `${pageUrl}#faq` } : undefined,
      },
      ...(faqSchema
        ? [
            {
              ...(() => {
                const rest = { ...(faqSchema as Record<string, unknown>) };
                delete rest['@context'];
                return rest;
              })(),
              '@id': `${pageUrl}#faq`,
            },
          ]
        : []),
    ],
  };

  return (
    <div className="min-h-[80vh]">
      <JsonLd id="schema-prendre-rdv" data={pageGraph} />

      {/* ——— Hero : titre minimal + calendrier prioritaire ——— */}
      <header
        id={PRENDRE_RDV_FORM_ANCHOR}
        className="scroll-mt-[calc(var(--site-header-height,4rem)+0.25rem)] border-b border-slate-100 bg-white ofc-px pb-4 pt-2 lg:pb-5 lg:pt-3"
        aria-labelledby="rdv-calendly-heading"
      >
        <div className="mx-auto w-full max-w-[80rem]">
          <h1
            id="rdv-calendly-heading"
            className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-tight tracking-tight text-slate-900"
          >
              <PublicHeroTitleText title={PRENDRE_RDV_H1} />
            </h1>
          <p className="mt-1 max-w-2xl text-sm leading-snug text-slate-600 sm:text-[0.9375rem]">
            {PRENDRE_RDV_SUBTITLE}
          </p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            {nativeReady ? (
              <a
                href={`#${PRENDRE_RDV_FORM_ANCHOR}`}
                className={`${OFC_CTA_PRIMARY} w-full sm:w-auto`}
                data-cta-position="hero"
              >
                {PRENDRE_RDV_CTA_PRIMARY}
              </a>
            ) : (
              <a
                href={calendlyBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${OFC_CTA_PRIMARY} w-full sm:w-auto`}
                data-calendly
                data-cta-position="hero"
              >
                {PRENDRE_RDV_CTA_PRIMARY}
              </a>
            )}
            <a
              href={`tel:${SITE.contact.telIntl}`}
              className={`${OFC_LINK} inline-flex min-h-11 items-center text-base font-semibold`}
            >
              {SITE.contact.tel}
            </a>
          </div>

          <div className="mt-4 w-full sm:mt-5">
            <h2
              id="rdv-calendly-booking-title"
              className="mb-3 font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl"
            >
              {PRENDRE_RDV_CALENDLY_SECTION_TITLE}
            </h2>
            {nativeReady ? (
              <BookingWidget src={trackingSrc} presetStartAt={presetStartAt} preview={previewWidget} />
            ) : (
              <div className="space-y-3">
                <p className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-700">
                  L&apos;agenda intégré sera proposé dès que la connexion Google Agenda sera active.
                  En attendant, vous pouvez réserver via l&apos;agenda actuellement en service.
                </p>
                <PrendreRdvAgenda
                  compactFooter
                  utmContent={trackingSrc}
                  bookingUrl={calendlyBookingUrl}
                  iframeSrc={calendlyIframeSrc}
                />
              </div>
            )}
          </div>

          <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 sm:mt-5">
            <div className="flex gap-3 sm:gap-4">
              <Image
                src={PHOTOS.profileBlue.src}
                alt={PHOTOS.profileBlue.alt}
                width={56}
                height={62}
                className="h-[62px] w-14 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0 text-sm leading-snug text-slate-600">
                <p className="font-semibold text-slate-900">
                  Vous échangez avec {PRENDRE_RDV_HOST_NAME}
                </p>
                <p className="mt-0.5">{PRENDRE_RDV_HOST_BIO}</p>
              </div>
            </div>
            <p className="text-xs font-medium text-slate-600 sm:text-sm">{PRENDRE_RDV_REASSURANCE}</p>
            <ul className="flex flex-col gap-1.5 text-xs text-slate-600 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-1 sm:text-sm">
              {PRENDRE_RDV_PROOFS.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-600 sm:text-sm">
              {PRENDRE_RDV_REFERENCES_LINE}{' '}
              <Link href={LINKS.indicateursResultats} className={OFC_LINK}>
                Voir nos indicateurs ({PREUVES.satisfaction})
              </Link>
            </p>
            <TrainingDeliveryInfo variant="inline" className="text-slate-600" />
            <p className="text-sm text-slate-600">
              <Link href={PRENDRE_RDV_FORMATIONS_HREF} className={OFC_LINK}>
                {PRENDRE_RDV_CTA_SECONDARY}
              </Link>
            </p>
          </div>
        </div>
      </header>

      {/* ——— À qui ——— */}
      <section className="border-t border-slate-100 bg-[#F2F2F2]" aria-labelledby="rdv-audience">
        <div className={`${OFC_SECTION_INNER} max-w-3xl py-12 md:py-16`}>
          <h2 id="rdv-audience" className="font-display text-xl font-bold text-slate-900 md:text-2xl">
            {PRENDRE_RDV_AUDIENCE_TITLE}
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {PRENDRE_RDV_AUDIENCE_CARDS.map((card) => (
              <li
                key={card.title}
                className="rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 transition-colors hover:border-[var(--accent)]/40"
              >
                <p className="font-semibold text-slate-900">{card.title}</p>
                <p className="mt-0.5 text-sm text-slate-600">{card.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ——— Ce que vous obtenez ——— */}
      <section className="bg-white" aria-labelledby="rdv-process">
        <div className={`${OFC_SECTION_INNER} max-w-3xl py-12 md:py-16`}>
          <h2 id="rdv-process" className="font-display text-xl font-bold text-slate-900 md:text-2xl">
            {PRENDRE_RDV_PROCESS_TITLE}
          </h2>
          <ol className="mt-8 space-y-6">
            {PRENDRE_RDV_PROCESS_STEPS.map((step) => (
              <li key={step.n} className="flex gap-4">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-white"
                  aria-hidden
                >
                  {step.n}
                </span>
                <div>
                  <p className="font-semibold text-slate-900">{step.title}</p>
                  <p className="mt-1 max-w-prose text-sm leading-relaxed text-slate-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ——— Formulaire RDV (secours si l’agenda intégré n’est pas prêt) ——— */}
      {!nativeReady ? (
        <section
          className="scroll-mt-24 border-t border-slate-100 bg-white"
          id={PRENDRE_RDV_NATIVE_FORM_ANCHOR}
          aria-labelledby="rdv-agenda"
        >
          <div className={`${OFC_SECTION_INNER} max-w-3xl py-12 md:py-14`}>
            <h2 id="rdv-agenda" className="font-display text-lg font-bold text-slate-900 md:text-xl">
              {PRENDRE_RDV_FORM_TITLE}
            </h2>
            <p className="mt-2 max-w-prose text-sm text-slate-600">{PRENDRE_RDV_FORM_SUBTITLE}</p>
            <p className="mt-3 text-sm">
              <a href={`#${PRENDRE_RDV_FORM_ANCHOR}`} className={OFC_LINK}>
                Revenir à l&apos;agenda
              </a>
            </p>
            <div className="mx-auto mt-8 max-w-[720px]">
              <RdvBookingFlowIsland />
            </div>
          </div>
        </section>
      ) : null}

      {/* ——— Après / secours ——— */}
      <section
        className="border-t border-slate-100 bg-[#F8FAFC]"
        aria-labelledby={PRENDRE_RDV_SECOURS_ANCHOR}
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl py-12 md:py-14`}>
          <h2
            id={PRENDRE_RDV_SECOURS_ANCHOR}
            className="font-display text-lg font-bold text-slate-900 md:text-xl"
          >
            Après la réservation
          </h2>
          <ul className="mt-4 list-inside list-disc space-y-1.5 text-sm text-slate-700">
            {PRENDRE_RDV_APRES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-600">{PRENDRE_RDV_DEVIS_FORMULATION}</p>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h3 className="font-display text-base font-bold text-slate-900">
              Aucun créneau ne vous convient ?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Décrivez brièvement votre besoin : réponse par email.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={PRENDRE_RDV_CONTACT_HREF}
                className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 items-center justify-center px-5`}
              >
                Envoyer une demande
              </Link>
              <a
                href={`mailto:${PRENDRE_RDV_EMAIL}`}
                className={`${OFC_LINK} inline-flex min-h-11 items-center text-sm`}
              >
                {PRENDRE_RDV_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ——— FAQ bas de page (SEO) ——— */}
      <section className="border-t border-slate-100 bg-[#F2F2F2]">
        <div className={`${OFC_SECTION_INNER} max-w-3xl py-12 md:py-14`}>
          <FAQSection
            items={[...FAQ_PRENDRE_RDV_PAGE]}
            title="Questions fréquentes"
            subtitle="Gratuité, déroulement, tarif, financement, absence de créneau."
          />
          <p className="mt-8 max-w-prose text-xs leading-relaxed text-slate-500">
            {PRENDRE_RDV_GEO_NOTE}
          </p>
          <p className="mt-4 text-xs text-slate-500">
            Vos données servent uniquement à préparer l’échange.{' '}
            <Link href={PRENDRE_RDV_PRIVACY_HREF} className={OFC_LINK}>
              Politique de confidentialité
            </Link>
            .
          </p>
        </div>
      </section>

      <PrendreRdvLeadTracker trackingSrc={trackingSrc ?? 'direct'} />
      <RdvBookingTracker trackingSrc={trackingSrc ?? 'direct'} />
    </div>
  );
}
