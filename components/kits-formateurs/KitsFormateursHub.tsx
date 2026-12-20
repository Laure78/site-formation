import Link from 'next/link';
import { Download, FolderOpen } from 'lucide-react';
import type { KitFormateur } from '@/lib/kits-formateurs-display';

export function KitsFormateursHub({
  kits,
  basePath,
}: {
  kits: KitFormateur[];
  basePath: string;
}) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-bold text-slate-900">Kits formateurs</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Un kit par métier, anonymisé. Les supports citent uniquement le métier de l’entreprise.
          Réservé aux formateurs — ne pas diffuser aux apprenants.
        </p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2">
        {kits.map((kit) => (
          <li key={kit.id}>
            <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-[#377CF3]">{kit.metier}</p>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900">{kit.label}</h2>
              <p className="mt-2 text-sm text-slate-600">{kit.public}</p>
              <p className="mt-2 text-xs text-slate-500">
                {kit.duree} · {kit.format}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {kit.itemIds.length} fichier{kit.itemIds.length > 1 ? 's' : ''}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`${basePath}/${kit.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white hover:bg-[#2A6BD9]"
                >
                  <FolderOpen size={15} strokeWidth={1.75} />
                  Ouvrir le kit
                </Link>
                <a
                  href={`/api/kits-formateurs/kit/${kit.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Download size={15} strokeWidth={1.75} />
                  Télécharger
                </a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
