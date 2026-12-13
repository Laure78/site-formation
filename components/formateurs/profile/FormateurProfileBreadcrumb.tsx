import Link from 'next/link';
import { LINKS } from '@/lib/internal-links';

type Props = {
  currentName: string;
};

export function FormateurProfileBreadcrumb({ currentName }: Props) {
  return (
    <nav aria-label="Fil d’Ariane" className="text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <li>
          <Link
            href={LINKS.home}
            className="underline decoration-slate-300 underline-offset-2 hover:text-[#377CF3]"
          >
            Accueil
          </Link>
        </li>
        <li className="text-slate-400" aria-hidden>
          /
        </li>
        <li>
          <Link
            href={LINKS.formateurs}
            className="underline decoration-slate-300 underline-offset-2 hover:text-[#377CF3]"
          >
            Formateurs
          </Link>
        </li>
        <li className="text-slate-400" aria-hidden>
          /
        </li>
        <li className="font-medium text-[#101936]">{currentName}</li>
      </ol>
    </nav>
  );
}