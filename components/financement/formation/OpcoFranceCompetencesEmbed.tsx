import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { FC_CTA_PRIMARY, FC_CTA_SECONDARY } from '@/lib/financement-constructys-ui';
import { SITE_FINANCEMENT } from '@/lib/site-config';

const OUTIL_URL = SITE_FINANCEMENT.franceCompetencesOpcoRechercheUrl;
const OUTIL_AVANCEE_URL = SITE_FINANCEMENT.franceCompetencesOpcoRechercheAvanceeUrl;

/**
 * Bloc outil officiel « Quel est mon OPCO » (France compétences).
 * L’outil public refuse l’iframe (`X-Frame-Options: DENY`) : le cadre reprend
 * l’usage (SIRET / IDCC) et ouvre l’outil officiel dans un nouvel onglet.
 */
export function OpcoFranceCompetencesEmbed() {
  return (
    <div
      id="quel-est-mon-opco"
      className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl border border-[#D7E5F7] bg-white shadow-[0_1px_3px_rgba(8,25,67,0.06)]"
    >
      <div className="flex items-center gap-3 border-b border-[#D7E5F7] bg-[#F2F2F2] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
        </span>
        <p className="min-w-0 truncate text-xs text-[#64748B]">
          quel-est-mon-opco.francecompetences.fr
        </p>
      </div>

      <div className="px-5 py-6 md:px-8 md:py-8">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[#377CF3]">
          Outil officiel · France compétences
        </p>
        <h3 className="mt-2 font-display text-lg font-bold text-[#081943] md:text-xl">
          Connaître l’OPCO d’un SIRET
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#64748B] md:text-base">
          Saisissez le numéro SIRET à 14 chiffres de l’établissement, ou le code IDCC de la
          convention collective. L’outil indique l’OPCO de rattachement déclaré.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ExternalLinkAnchor
            href={OUTIL_URL}
            className={`${FC_CTA_PRIMARY} w-full sm:w-auto`}
            title="Outil officiel France compétences — nouvel onglet"
          >
            Ouvrir Quel est mon OPCO
          </ExternalLinkAnchor>
          <ExternalLinkAnchor
            href={OUTIL_AVANCEE_URL}
            className={`${FC_CTA_SECONDARY} w-full sm:w-auto`}
            title="Recherche avancée DSN — nouvel onglet"
          >
            Recherche avancée (DSN)
          </ExternalLinkAnchor>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#64748B]">
          L’outil s’ouvre sur le site de France compétences. Le rattachement dépend de la
          convention collective et de l’activité réelle — le tableau ci-dessous reste un
          repère pour le BTP, la maîtrise d’œuvre et l’architecture.
        </p>
      </div>
    </div>
  );
}
