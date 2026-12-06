import Link from 'next/link';
import { FileSearch, HardHat, PenTool } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { LINKS } from '@/lib/internal-links';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

const METIER_ANCHORS = [
  {
    icon: FileSearch,
    title: 'Appels d’offres et DCE',
    href: LINKS.iaAnalyseDce,
    description: 'Analyse de pièces marchés, mémoires et dossiers de consultation.',
  },
  {
    icon: HardHat,
    title: 'Conduite de travaux',
    href: LINKS.formationConduiteTravauxSuiviChantier,
    description: 'Suivi de chantier, comptes rendus et coordination terrain.',
  },
  {
    icon: PenTool,
    title: 'Maîtrise d’œuvre',
    href: LINKS.formationIaMaitriseOeuvre,
    description: 'CCTP, visas, situations et coordination MOEX / OPC.',
  },
] as const;

/** Bandeau maquette — formations ancrées dans les métiers BTP. */
export function AvisClientsMetiersAnchors() {
  return (
    <section className={OFC_SEC.whiteCompact} aria-labelledby="metiers-ancres-title">
      <div className={OFC_SECTION_INNER}>
        <Reveal>
          <h2
            id="metiers-ancres-title"
            className="font-display text-xl font-bold text-slate-900 md:text-2xl"
          >
            Formations ancrées dans vos métiers
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {METIER_ANCHORS.map(({ icon: Icon, title, href, description }, index) => (
            <Reveal key={title} delay={index * 50}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition hover:border-[#377CF3]/40 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#377CF3]/25 bg-white text-[#377CF3] shadow-sm">
                  <Icon size={24} strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900 group-hover:text-[var(--accent)]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}