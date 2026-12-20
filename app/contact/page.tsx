import Link from 'next/link';
import { Suspense } from 'react';
import { JsonLd } from '@/components/JsonLd';
import { ContactPageIntro } from '@/components/contact/ContactPageIntro';
import { ContactPageIntroHeader } from '@/components/contact/ContactPageIntroHeader';
import { ContactPathCards } from '@/components/contact/ContactPathCards';
import { ContactFormSectionFromUrl } from '@/components/contact/ContactFormSectionFromUrl';
import { ContactAfterSendInfo } from '@/components/contact/ContactAfterSendInfo';
import { ContactPageCalendlyAside } from '@/components/contact/ContactPageCalendlyAside';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';
import {
  CONTACT_FOOTER_LINKS,
  CONTACT_PAGE_META_DESCRIPTION,
  CONTACT_PAGE_META_TITLE,
} from '@/lib/contact-page-config';
import { getContactPageJsonLd } from '@/lib/schema-contact-page';
import { createPageMetadata } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PUBLIC_HERO_INNER } from '@/lib/public-hero-frame';

export const revalidate = 3600;

export const metadata = createPageMetadata({
  title: CONTACT_PAGE_META_TITLE,
  titleAbsolute: CONTACT_PAGE_META_TITLE,
  description: CONTACT_PAGE_META_DESCRIPTION,
  descriptionFinal: true,
  path: '/contact',
  keywords: null,
  appendAuthorSuffix: false,
});

export default function ContactPage() {
  return (
    <>
      <JsonLd id="schema-contact-page" schema={getContactPageJsonLd()} />

      <PublicHeroFrame>
        <div className={PUBLIC_HERO_INNER}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-8">
          <header className="min-w-0 space-y-4" aria-labelledby="contact-hero-title">
            <ContactPageIntroHeader />
            <Suspense fallback={null}>
              <ContactPageIntro />
            </Suspense>
          </header>

          <div className="ofc-card min-w-0 p-4 sm:p-5 lg:sticky lg:top-[calc(var(--site-header-height,4rem)+0.75rem)]">
            <ContactPageCalendlyAside />
          </div>
        </div>
        </div>
      </PublicHeroFrame>

      <TrustLogosBand />

      <div className="mx-auto max-w-[80rem] ofc-px pb-16">
        <section
          id="contact-form"
          aria-labelledby="contact-form-section-title"
          className="scroll-mt-[calc(var(--site-header-height,4rem)+0.5rem)] mt-8 border-t border-ofc-border pt-8 lg:mt-10 lg:pt-10"
        >
          <h2 id="contact-form-section-title" className="sr-only">
            Formulaire de contact
          </h2>
          <div className="ofc-card mx-auto max-w-3xl p-5 sm:p-6">
            <ContactFormSectionFromUrl density="compact" />
            <ContactAfterSendInfo compact className="mt-4" />
          </div>
        </section>

        <div className="mt-8 space-y-8 border-t border-ofc-border pt-8 md:mt-10 md:pt-10">
          <Suspense fallback={null}>
            <ContactPathCards />
          </Suspense>

          <nav aria-label="Liens utiles" className="border-t border-ofc-border pt-6">
            <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-8">
              {CONTACT_FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={OFC_LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
