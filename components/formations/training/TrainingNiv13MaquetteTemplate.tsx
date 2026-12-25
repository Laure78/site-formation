import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import type { FAQItem } from '@/lib/faq';
import { TrainingFicheCompactTemplate } from '@/components/formations/training/TrainingFicheCompactTemplate';
import { TrainingFicheVolet } from '@/components/formations/training/TrainingFicheVolet';
import { Niv13AgentsCasPratiques } from '@/components/formations/training/niv13-maquette/Niv13AgentsCasPratiques';
import { Niv13PrototypePiloteSection } from '@/components/formations/training/niv13-maquette/Niv13PrototypePiloteSection';
import { SkillVsAgentDiagram } from '@/components/illustrations/SkillVsAgentDiagram';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
};

/** Fiche agents IA — lecture raccourcie. Mentions Qualiopi et sections spécifiques conservées. */
export async function TrainingNiv13MaquetteTemplate({
  content,
  faqItems,
  faqSectionId = 'faq-niv-13',
  h1Id = 'formation-niv-13-h1',
}: Props) {
  return (
    <TrainingFicheCompactTemplate
      content={content}
      faqItems={faqItems}
      faqSectionId={faqSectionId}
      h1Id={h1Id}
      iaLimitsAideHeader="L’agent peut…"
      extraVolets={
        <>
          <TrainingFicheVolet id="cas-pratiques-agents-ia" title="Cas pratiques agents IA">
            <Niv13AgentsCasPratiques />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="prototype-pilote" title="Prototype et pilote">
            <Niv13PrototypePiloteSection />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="skill-ou-agent" title="Skill Claude ou agent IA : que choisir ?">
            <p>
              Un Skill Claude prépare un livrable quand vous le demandez. Un agent IA enchaîne des
              actions sur un déclencheur, dans un scénario que vous configurez. Dans les deux cas,
              l’IA prépare, le dirigeant, le conducteur de travaux ou le référent métier valide.
            </p>
            <SkillVsAgentDiagram className="mt-6" />
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-display text-base font-semibold text-slate-900">Skill Claude</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Procédure réutilisable dans une conversation : CCTP, CR, devis, courrier. Adapté
                  lorsque vous restez dans l’outil conversationnel.
                </p>
              </li>
              <li className="rounded-2xl border border-slate-200 bg-[#EFF6FF] p-5 shadow-sm">
                <h3 className="font-display text-base font-semibold text-slate-900">Agent IA BTP</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Prototype Make sur un processus : relance de devis, actions de CR ou demande
                  d’intervention, avec points de validation humaine.
                </p>
              </li>
              <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-display text-base font-semibold text-slate-900">Quelle session ?</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Cette formation 14 h conçoit le prototype d’agent. Un Skill se teste d’abord en
                  ressource gratuite ; industrialiser Claude ou ChatGPT se fait en session 7 h.
                </p>
              </li>
            </ul>
          </TrainingFicheVolet>
        </>
      }
    />
  );
}
