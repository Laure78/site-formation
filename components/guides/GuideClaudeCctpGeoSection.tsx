import Link from 'next/link';
import {
  GUIDE_CLAUDE_CCTP_CONTROLES,
  GUIDE_CLAUDE_CCTP_ETAPES,
  GUIDE_CLAUDE_CCTP_EXEMPLE_FICTIF,
  GUIDE_CLAUDE_CCTP_EXEMPLE_TABLE,
  GUIDE_CLAUDE_CCTP_H2,
  GUIDE_CLAUDE_CCTP_INTRO,
  GUIDE_CLAUDE_CCTP_LIMITES,
  GUIDE_CLAUDE_CCTP_LINKS,
  GUIDE_CLAUDE_CCTP_PROMPT,
  GUIDE_CLAUDE_CCTP_SECTION_ID,
} from '@/lib/guide-claude-cctp-geo-content';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

/** Section HTML indexable — requête GEO « analyser un CCTP avec Claude ». */
export function GuideClaudeCctpGeoSection() {
  return (
    <AccueilMaquetteSection
      id={GUIDE_CLAUDE_CCTP_SECTION_ID}
      tone="muted"
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
      aria-labelledby="guide-claude-cctp-geo-title"
    >
      <AccueilMaquetteHeading
        id="guide-claude-cctp-geo-title"
        title={GUIDE_CLAUDE_CCTP_H2}
        description={GUIDE_CLAUDE_CCTP_INTRO}
      />

      <ol className="mt-8 list-none space-y-3">
        {GUIDE_CLAUDE_CCTP_ETAPES.map((row) => (
          <li
            key={row.step}
            className="rounded-xl border border-[#DAE3F0] bg-white px-4 py-3 text-sm leading-relaxed shadow-sm"
          >
            <p className="font-display font-bold text-[#081A3D]">{row.step}</p>
            <p className="mt-1 text-ofc-ink-muted">{row.detail}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10">
        <h3 className="font-display text-lg font-extrabold text-[#081A3D]">Prompt métier complet (à copier)</h3>
        <pre className="mt-3 max-h-[min(24rem,60vh)] overflow-auto rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#081A3D] whitespace-pre-wrap">
          {GUIDE_CLAUDE_CCTP_PROMPT}
        </pre>
      </div>

      <div className="mt-10">
        <h3 className="font-display text-lg font-extrabold text-[#081A3D]">Exemple fictif d’analyse</h3>
        <p className="mt-2 text-sm text-ofc-ink-muted">{GUIDE_CLAUDE_CCTP_EXEMPLE_FICTIF.marche}</p>
        <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">
          {GUIDE_CLAUDE_CCTP_EXEMPLE_FICTIF.extrait}
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse border border-[#DAE3F0] text-left text-sm">
            <caption className="sr-only">
              Tableau d’exigences techniques issues d’un CCTP fictif — contrôle humain obligatoire
            </caption>
            <thead>
              <tr className="bg-[#EAF3FF]">
                <th scope="col" className="border border-[#DAE3F0] px-3 py-2 font-semibold text-[#081A3D]">
                  § CCTP
                </th>
                <th scope="col" className="border border-[#DAE3F0] px-3 py-2 font-semibold text-[#081A3D]">
                  Exigence
                </th>
                <th scope="col" className="border border-[#DAE3F0] px-3 py-2 font-semibold text-[#081A3D]">
                  Essai / point d’arrêt
                </th>
                <th scope="col" className="border border-[#DAE3F0] px-3 py-2 font-semibold text-[#081A3D]">
                  Contrôle humain
                </th>
              </tr>
            </thead>
            <tbody>
              {GUIDE_CLAUDE_CCTP_EXEMPLE_TABLE.map((row) => (
                <tr key={row.paragraphe} className="bg-white">
                  <td className="border border-[#DAE3F0] px-3 py-2 align-top text-[#081A3D]">{row.paragraphe}</td>
                  <td className="border border-[#DAE3F0] px-3 py-2 align-top text-ofc-ink-muted">{row.exigence}</td>
                  <td className="border border-[#DAE3F0] px-3 py-2 align-top text-ofc-ink-muted">
                    {row.essaiPointArret}
                  </td>
                  <td className="border border-[#DAE3F0] px-3 py-2 align-top text-ofc-ink-muted">
                    {row.controleHumain}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-base font-extrabold text-[#081A3D]">Contrôles indispensables</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ofc-ink-muted">
            {GUIDE_CLAUDE_CCTP_CONTROLES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-base font-extrabold text-[#081A3D]">Limites de l’outil</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ofc-ink-muted">
            {GUIDE_CLAUDE_CCTP_LIMITES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-8 text-sm text-ofc-ink-muted">
        Aller plus loin :{' '}
        {GUIDE_CLAUDE_CCTP_LINKS.map((link, i) => (
          <span key={link.href}>
            {i > 0 ? ' · ' : null}
            <Link href={link.href} className={`${OFC_LINK} font-medium`}>
              {link.label}
            </Link>
          </span>
        ))}
      </p>
    </AccueilMaquetteSection>
  );
}