import { Calculator, ClipboardCheck, FileSearch, Library, Sparkles, TrendingUp } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { AccueilOutilGratuitLink } from '@/components/landing/accueil/AccueilOutilGratuitLink';
import { ACCUEIL_OUTILS_GRATUITS } from '@/lib/accueil-outils-gratuits';
import {
  OFC_CARD,
  OFC_CARD_ARROW,
  OFC_EYEBROW,
  OFC_TYPE_H2,
  OFC_TYPE_H3,
  OFC_TYPE_LEAD,
} from '@/lib/ofc-interaction-classes';

const ICONS = {
  diagnostic: ClipboardCheck,
  'simulateur-cout': Calculator,
  'simulateur-roi': TrendingUp,
  'veille-ao': FileSearch,
  skills: Sparkles,
  'guides-prompts': Library,
} as const;

export function AccueilOutilsGratuitsSection() {
  return (
    <section
      id="accueil-outils-gratuits"
      className="scroll-mt-24 bg-white"
      aria-labelledby="accueil-outils-gratuits-title"
    >
      <Container className="py-[clamp(1.75rem,4vw,3rem)]">
        <p className={`${OFC_EYEBROW} text-ofc-accent`}>Outils gratuits</p>
        <h2 id="accueil-outils-gratuits-title" className={`${OFC_TYPE_H2} mt-3`}>
          Des outils pour préparer votre projet, avant même la formation
        </h2>
        <p className={`${OFC_TYPE_LEAD} mt-4`}>
          Diagnostic, estimation de coût, simulateur ROI, veille des appels d’offres, Skills et
          prompts : des ressources accessibles sans collecter de dossier confidentiel.
        </p>
        <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-3">
          {ACCUEIL_OUTILS_GRATUITS.map((outil) => {
            const Icon = ICONS[outil.id as keyof typeof ICONS] ?? Library;
            return (
              <li key={outil.id} className="min-w-0">
                <AccueilOutilGratuitLink
                  href={outil.href}
                  outilId={outil.id}
                  className={`${OFC_CARD} flex h-full flex-col p-5`}
                >
                  <Icon className="h-5 w-5 text-[#377CF3]" aria-hidden />
                  <h3 className={`${OFC_TYPE_H3} mt-3`}>{outil.titre}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ofc-ink-muted">
                    {outil.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#081A3D]">
                    {outil.ctaLabel}
                    <span className={OFC_CARD_ARROW} aria-hidden>
                      →
                    </span>
                  </span>
                </AccueilOutilGratuitLink>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
