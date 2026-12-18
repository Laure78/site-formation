'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Download, Eye, FileSpreadsheet, FileText, FolderArchive, Search } from 'lucide-react';
import {
  formatSupportSize,
  supportKindLabel,
  type LmsSupportItem,
  type LmsSupportPack,
} from '@/lib/lms-supports-display';

function iconFor(ext: string) {
  if (ext === 'xlsx' || ext === 'xls') return FileSpreadsheet;
  if (ext === 'zip' || ext === 'plugin') return FolderArchive;
  return FileText;
}

export function SupportsLibrary({
  packs,
  items,
}: {
  packs: LmsSupportPack[];
  items: LmsSupportItem[];
}) {
  const [pack, setPack] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (pack !== 'all' && !item.packs.includes(pack)) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.ext.includes(q);
    });
  }, [items, pack, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un support"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900"
          />
        </label>
        <select
          value={pack}
          onChange={(e) => setPack(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800"
        >
          <option value="all">Tous les parcours ({items.length})</option>
          {packs.map((p) => {
            const count = items.filter((i) => i.packs.includes(p.id)).length;
            return (
              <option key={p.id} value={p.id}>
                {p.label} ({count})
              </option>
            );
          })}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-500">
          Aucun support ne correspond à ce filtre.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {filtered.map((item) => {
            const Icon = iconFor(item.ext);
            const packLabels = item.packs
              .map((id) => packs.find((p) => p.id === id)?.label)
              .filter(Boolean)
              .join(' · ');
            return (
              <li key={item.id} className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#377CF3]">
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="truncate text-xs text-slate-500">
                    {supportKindLabel(item.ext)} · {formatSupportSize(item.size)}
                    {packLabels ? ` · ${packLabels}` : ''}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link
                    href={`/espace-apprenant/supports/${item.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Eye size={15} strokeWidth={1.75} />
                    Voir
                  </Link>
                  <a
                    href={`/api/lms-supports/${item.id}?download=1`}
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
      )}
    </div>
  );
}
