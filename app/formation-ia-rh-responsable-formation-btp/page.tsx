import Link from 'next/link';
import { FAQAnswer } from '@/components/landing/FAQAnswer';
import { JsonLd } from '@/components/JsonLd';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { PreuveSociale } from '@/components/PreuveSociale';
import { MetierIdfPresentielLine } from '@/components/formation-ia-metier/MetierIdfPresentielLine';
import {
  METIER_CARD,
  METIER_H2,
  MetierLandingBody,
  MetierLandingHero,
  MetierLandingPage,
} from '@/components/formation-ia-metier/MetierLandingLayout';
import { ProfilLandingComplements } from '@/components/profils/ProfilLandingComplements';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { PHOTOS } from '@/lib/photos';
import { getFAQSchema } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { contactProfilDevisHref } from '@/lib/profils-contact';
import {
  FORMATION_IA_RH_H1,
  FORMATION_IA_RH_INTRO,
  formationIaRhMetadata,
  getFormationIaRhFaq,
} from '@/lib/formation-ia-rh-responsable-formation-btp-config';

export const revalidate = 3600;

export const metadata = formationIaRhMetadata();

export default function FormationIaRhResponsableFormationBtpPage() {
  const faqItems = getFormationIaRhFaq();
  const faqSchema = getFAQSchema(faqItems);
  const devisHref = contactProfilDevisHref({
    profile: 'responsable-formation',
    src: 'page-rh-hero',
  });

  return (
    <MetierLandingPage>
      <JsonLd id="schema-faq-rh-formation" schema={faqSchema} />
      <MetierLandingHero
        h1Id="rh-formation-h1"
        title={FORMATION_IA_RH_H1}
        eyebrow={<MetierIdfPresentielLine className="text-sm font-medium text-[#377CF3]" />}
        meta={<ContentUpdatedLine date="2026-12-25" />}
        lead={FORMATION_IA_RH_INTRO}
        media={PHOTOS.formationIARH2026}
        actions={
          <>
            <CtaDevis href={devisHref} />
            <CtaVisio src="page-rh-hero" variant="secondary" />
          </>
        }
        footer={<PreuveSociale />}
      />

      <MetierLandingBody>
        <article>
          <p className="mt-8 text-slate-600 leading-relaxed">
            Intention distincte : le{' '}
            <Link href={LINKS.guideRhBtpIaOfc} className={OFC_LINK}>
              guide RH BTP et IA
            </Link>{' '}
            traite des usages RH (recrutement, onboarding). La page{' '}
            <Link href={LINKS.formationIaIntraEntrepriseBtp} className={OFC_LINK}>
              intra-entreprise
            </Link>{' '}
            décrit l’organisation d’une session dédiée. Ici, l’enjeu est le plan de formation IA
            des équipes BTP.
          </p>

          <ProfilLandingComplements
            profile="responsable-formation"
            src="page-rh"
            variant="full"
          />

          <section id="faq" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>FAQ — RH et responsable formation</h2>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              {faqItems.map(({ q, a }) => (
                <div key={q} className={METIER_CARD}>
                  <h3 className="font-semibold text-slate-900">{q}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">
                    <FAQAnswer content={a} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          <p className="mt-10 text-sm text-slate-600">
            Catalogue :{' '}
            <Link href={LINKS.formations} className={OFC_LINK}>
              formations IA BTP
            </Link>
            {' · '}
            <Link href={LINKS.formationIaDirigeantPmeBtp} className={OFC_LINK}>
              formation IA pour les PME du BTP
            </Link>
            {' · '}
            <Link href={LINKS.simulateurCoutFormation} className={OFC_LINK}>
              simulateur de tarif
            </Link>
          </p>
        </article>
      </MetierLandingBody>
    </MetierLandingPage>
  );
}
