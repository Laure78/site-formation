import { ApplicationMetierDemoLink } from '@/components/applications-btp/ApplicationMetierDemoLink';
import { ApplicationsMetierBtpCards } from '@/components/applications-btp/ApplicationsMetierBtpCards';
import { APPLICATIONS_METIER_BTP_BY_ID } from '@/lib/applications-metier-btp';
import { OFC_CTA_PRIMARY } from '@/lib/ofc-interaction-classes';
import { ArrowRight } from 'lucide-react';

const OTHER_TOOLS = ['planning', 'devis', 'analyse_documents'] as const;

/** Accès à la vraie démo relevé d’heures + autres outils, sans répéter la maquette. */
export function Niv10ReleveHeuresDemoCta() {
  const tool = APPLICATIONS_METIER_BTP_BY_ID.releve_heures;
  return (
    <div className="mt-6">
      <ApplicationMetierDemoLink
        href={tool.href}
        toolId={tool.id}
        placement="formation"
        className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 items-center gap-2`}
      >
        Tester le relevé d’heures interactif
        <ArrowRight className="h-4 w-4" aria-hidden />
      </ApplicationMetierDemoLink>
    </div>
  );
}

export function Niv10ApplicationsDemoSection() {
  return (
    <section
      id="tester-applications-avant-formation"
      className="scroll-mt-24"
      aria-labelledby="niv10-tester-applications-title"
    >
      <h2 id="niv10-tester-applications-title" className="ofc-type-h2 mt-3 text-[#101936]">
        Testez les applications avant de vous former
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
        Découvrez ce que vous pourriez créer pour votre entreprise. Modifiez un devis, organisez un
        planning, saisissez des heures ou explorez une analyse documentaire.
      </p>
      <div className="mt-6">
        <ApplicationsMetierBtpCards
          placement="formation"
          ids={OTHER_TOOLS}
          compact
          headingLevel="h3"
        />
      </div>
      <p className="mt-4">
        <ApplicationMetierDemoLink
          href={APPLICATIONS_METIER_BTP_BY_ID.releve_heures.href}
          toolId="releve_heures"
          placement="formation"
          className="text-sm font-semibold text-[#377CF3] underline-offset-2 hover:underline"
        >
          Tester aussi le relevé d’heures interactif
        </ApplicationMetierDemoLink>
      </p>
      <aside className="mt-6 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-sm leading-relaxed text-slate-700">
        Ces démonstrations présentent des exemples de projets. En formation, vous définissez le
        périmètre d’une première application adaptée à votre besoin métier.
      </aside>
    </section>
  );
}
