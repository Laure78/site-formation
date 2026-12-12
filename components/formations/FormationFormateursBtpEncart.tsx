import Link from 'next/link';
import { HardHat } from 'lucide-react';
import { FORMATION_FORMATEURS_BTP_ENCART } from '@/lib/positionnement-experience-btp';
import { LINKS } from '@/lib/internal-links';
import { cn } from '@/lib/cn';

type Props = {
  className?: string;
  /** Afficher le lien vers /formateurs (défaut true). */
  showEquipeLink?: boolean;
};

/**
 * Encart court de réassurance — fiches formation.
 * Formulation unique : professionnels issus du BTP.
 */
export function FormationFormateursBtpEncart({
  className,
  showEquipeLink = true,
}: Props) {
  return (
    <aside
      className={cn(
        'flex gap-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3.5 text-sm leading-relaxed text-slate-700 md:px-5 md:py-4',
        className,
      )}
      aria-label="Réassurance formateurs BTP"
    >
      <span
        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15"
        aria-hidden
      >
        <HardHat className="h-5 w-5" strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <p>{FORMATION_FORMATEURS_BTP_ENCART}</p>
        {showEquipeLink ? (
          <p className="mt-2">
            <Link
              href={LINKS.formateurs}
              className="font-semibold text-[#377CF3] hover:underline"
            >
              Découvrir notre équipe de formateurs
            </Link>
          </p>
        ) : null}
      </div>
    </aside>
  );
}
