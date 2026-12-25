import { ApplicationMetierDemoLink } from '@/components/applications-btp/ApplicationMetierDemoLink';
import { ApplicationsMetierBtpCards } from '@/components/applications-btp/ApplicationsMetierBtpCards';
import { APPLICATIONS_METIER_BTP_HUB } from '@/lib/applications-metier-btp';
import { OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { ArrowRight } from 'lucide-react';

const MENTIONS = ['Accès gratuit', 'Sans inscription', 'Données fictives'] as const;

/** Démos interactives de app.laureolivie.fr — accès depuis la fiche application métier BTP. */
export function Niv10ApplicationsDemoSection() {
  return (
    <section
      id="tester-applications-avant-formation"
      className="scroll-mt-24 rounded-2xl border border-[#DAE3F0] bg-[#F7F9FC] p-5 md:p-7"
      aria-labelledby="niv10-tester-applications-title"
    >
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#377CF3]">
        Démonstration interactive
      </p>
      <h2 id="niv10-tester-applications-title" className="ofc-type-h2 mt-2 text-[#101936]">
        Testez l’application avant de vous former
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
        Quatre outils métier sont ouverts sur{' '}
        <span className="font-medium text-[#101936]">app.laureolivie.fr</span> : relevé d’heures,
        planning, devis et analyse CCAP / CCTP. Vous les essayez tout de suite, sans compte.
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#42526B]">
        {MENTIONS.map((mention) => (
          <li key={mention} className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#377CF3]" aria-hidden />
            {mention}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <ApplicationMetierDemoLink
          href={APPLICATIONS_METIER_BTP_HUB.href}
          toolId="toutes_les_demos"
          placement="formation"
          className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 items-center justify-center gap-2`}
        >
          {APPLICATIONS_METIER_BTP_HUB.primaryCtaLabel}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </ApplicationMetierDemoLink>
      </div>
      <div className="mt-6">
        <ApplicationsMetierBtpCards placement="formation" compact headingLevel="h3" />
      </div>
      <aside className="mt-6 rounded-2xl border border-[#BFDBFE] bg-white px-4 py-3 text-sm leading-relaxed text-slate-700">
        Ces démonstrations présentent des exemples de projets. En formation, en présentiel en
        Île-de-France, vous définissez le périmètre d’une première application adaptée à votre
        besoin métier.
      </aside>
    </section>
  );
}
