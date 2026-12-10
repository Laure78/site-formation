import Link from 'next/link';
import { FileSearch, Layers, Settings2, GraduationCap } from 'lucide-react';
import { LINKS } from '@/lib/internal-links';

const FEATURES = [
  {
    icon: FileSearch,
    title: 'Analyse de DCE',
    text: 'Extraire exigences, délais et points de vigilance — validation humaine obligatoire.',
  },
  {
    icon: Layers,
    title: 'Rédaction du mémoire technique',
    text: 'Structurer un brouillon solide ; chaque engagement est relu par votre équipe.',
  },
  {
    icon: Settings2,
    title: 'Gain de temps et qualité',
    text: 'Méthode CRAFT et dossiers fil rouge en présentiel en Île-de-France.',
  },
] as const;

/** Encart latéral maquette — lien formation (pas le CTA visio). */
export function AoSidebarIa() {
  return (
    <aside className="rounded-[12px] border border-[#377CF3]/20 bg-[#EEF4FF] p-5 md:p-6">
      <h2 className="text-lg font-bold text-slate-900">Préparez vos réponses avec l&apos;IA</h2>
      <ul className="mt-4 space-y-4">
        {FEATURES.map((f) => (
          <li key={f.title} className="flex gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-white text-[#377CF3] shadow-sm">
              <f.icon className="h-4 w-4" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900">{f.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link
        href={LINKS.formationAO}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#2f6bd4]"
      >
        <GraduationCap className="h-4 w-4" aria-hidden />
        Découvrir la formation IA appels d&apos;offres
      </Link>
    </aside>
  );
}
