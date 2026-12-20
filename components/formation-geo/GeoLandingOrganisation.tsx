import { CtaDevis } from '@/components/CtaDevis';
import { OFC_TYPE_H2, OFC_TYPE_LEAD } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

const STEPS = [
  {
    n: '1',
    title: 'Analyse des besoins',
    body: 'Cadrage du public, des métiers et des documents à travailler.',
  },
  {
    n: '2',
    title: 'Programme adapté',
    body: 'Sélection du catalogue et adaptation des exercices aux métiers.',
  },
  {
    n: '3',
    title: 'Session en présentiel',
    body: 'Organisation dans vos locaux ou un lieu convenu avec votre entreprise.',
  },
  {
    n: '4',
    title: 'Évaluation et supports',
    body: 'Évaluation des acquis et remise des supports de formation.',
  },
] as const;

type Props = {
  devisHref: string;
};

export function GeoLandingOrganisation({ devisHref }: Props) {
  return (
    <section
      id="organisation"
      className={`${OFC_SEC.muted} scroll-mt-[calc(var(--site-header-height)+0.75rem)]`}
      aria-labelledby="geo-organisation-titre"
    >
      <div className={OFC_SECTION_INNER}>
        <h2 id="geo-organisation-titre" className={OFC_TYPE_H2}>
          Organisation d’une formation intra
        </h2>
        <p className={`mt-3 max-w-3xl ${OFC_TYPE_LEAD}`}>
          Quatre étapes, du cadrage à la remise des supports — en présentiel, sur vos documents.
        </p>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {STEPS.map((step) => (
            <li
              key={step.n}
              className="relative rounded-[8px] border border-[#DAE3F0] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#377CF3] text-sm font-bold text-white">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-[#0B1220]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#42526B]">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <CtaDevis href={devisHref}>Organiser une formation dans mon entreprise</CtaDevis>
        </div>
      </div>
    </section>
  );
}
