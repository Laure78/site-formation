import Link from 'next/link';
import { Download, Eye, FileSpreadsheet, FileText, FolderArchive } from 'lucide-react';
import {
  formatSupportSize,
  supportKindLabel,
  type KitFormateur,
  type KitFormateurItem,
} from '@/lib/kits-formateurs-display';

function iconFor(ext: string) {
  if (ext === 'xlsx' || ext === 'xls') return FileSpreadsheet;
  if (ext === 'zip' || ext === 'plugin') return FolderArchive;
  return FileText;
}

export function KitFormateurDetail({
  kit,
  items,
  basePath,
  fileBasePath,
}: {
  kit: KitFormateur;
  items: KitFormateurItem[];
  basePath: string;
  fileBasePath: string;
}) {
  return (
    <div className="space-y-6">
      <div>
        <Link href={basePath} className="text-sm font-medium text-[#377CF3] hover:underline">
          ← Tous les kits
        </Link>
        <p className="mt-3 text-xs font-medium uppercase tracking-wide text-[#377CF3]">{kit.metier}</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">{kit.label}</h1>
        <p className="mt-2 text-sm text-slate-600">{kit.public}</p>
        <p className="mt-1 text-sm text-slate-500">
          {kit.duree} · {kit.format}
        </p>
        <p className="mt-1 text-sm font-medium text-slate-500">
          {items.length} fichier{items.length > 1 ? 's' : ''} dans ce kit
        </p>
        <a
          href={`/api/kits-formateurs/kit/${kit.id}`}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2A6BD9]"
        >
          <Download size={15} strokeWidth={1.75} />
          Télécharger le kit complet
        </a>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="font-display text-base font-bold text-slate-900">Consignes</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li>Supports anonymisés : aucun nom d’entreprise cliente.</li>
          <li>ChatGPT et Claude, méthode CRAFT. Tout livrable IA est relu par un humain.</li>
          <li>Présentiel, Île-de-France. Intra dans les locaux du client.</li>
          <li>Ne pas remettre ce kit aux apprenants : les supports de session restent distincts.</li>
        </ul>
      </section>

      <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {items.map((item) => {
          const Icon = iconFor(item.ext);
          return (
            <li key={item.id} className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#377CF3]">
                <Icon size={18} strokeWidth={1.75} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="truncate text-xs text-slate-500">
                  {item.kind === 'guide' ? 'Guide formateur' : supportKindLabel(item.ext)} ·{' '}
                  {formatSupportSize(item.size)}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Link
                  href={`${fileBasePath}/${item.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Eye size={15} strokeWidth={1.75} />
                  Voir
                </Link>
                <a
                  href={`/api/kits-formateurs/${item.id}?download=1`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#377CF3] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#2A6BD9]"
                >
                  <Download size={15} strokeWidth={1.75} />
                  Télécharger
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
