import Link from 'next/link';
import { LINKS } from '@/lib/internal-links';

type Props = {
  currentName: string;
  /** `onDark` : fil d’Ariane sur hero marine. */
  tone?: 'default' | 'onDark';
};

export function FormateurProfileBreadcrumb({ currentName, tone = 'default' }: Props) {
  const onDark = tone === 'onDark';
  const navClass = onDark ? 'text-sm text-white/70' : 'text-sm text-slate-600';
  const linkClass = onDark
    ? 'underline decoration-white/30 underline-offset-2 hover:text-white'
    : 'underline decoration-slate-300 underline-offset-2 hover:text-[#377CF3]';
  const sepClass = onDark ? 'text-white/40' : 'text-slate-400';
  const currentClass = onDark ? 'font-medium text-white' : 'font-medium text-[#101936]';

  return (
    <nav aria-label="Fil d’Ariane" className={navClass}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <li>
          <Link href={LINKS.home} className={linkClass}>
            Accueil
          </Link>
        </li>
        <li className={sepClass} aria-hidden>
          /
        </li>
        <li>
          <Link href={LINKS.formateurs} className={linkClass}>
            Formateurs
          </Link>
        </li>
        <li className={sepClass} aria-hidden>
          /
        </li>
        <li className={currentClass}>{currentName}</li>
      </ol>
    </nav>
  );
}