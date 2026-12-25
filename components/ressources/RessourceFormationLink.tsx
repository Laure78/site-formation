import Link from 'next/link';
import type { RessourceFormationLink as FormationLink } from '@/lib/ressources-formation';

type Props = {
  formation: FormationLink;
  className?: string;
};

/** Lien catalogue — libellé demandé : « Aller plus loin : [nom] ». */
export function RessourceFormationLink({ formation, className }: Props) {
  return (
    <p className={className ?? 'mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm'}>
      Aller plus loin&nbsp;:{' '}
      <Link
        href={formation.href}
        className="font-semibold text-[#377CF3] underline-offset-2 hover:underline"
      >
        {formation.title}
      </Link>
    </p>
  );
}
